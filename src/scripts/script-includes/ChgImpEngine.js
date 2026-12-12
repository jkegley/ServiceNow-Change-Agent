/**
 * Change Impact Agent - assessment pipeline.
 *
 *   queue()   creates a queued assessment (BRs + Re-assess UI action) and
 *             fires x_312586_chgimp.assess; a Script Action runs the rest.
 *   prepare() resolves the primary service, known dependants and candidates,
 *             builds the minimised input contract, and short-circuits when the
 *             input hash is unchanged.                     (step 1)
 *   [LLM]     ChgImpLLMProvider.invoke()                   (step 2)
 *   apply()   validates, writes suggestions, routing and a work note.
 *                                                          (step 3)
 *
 * The AI never writes a decision: it only produces "suggested" rows and a
 * routing recommendation. Failures never block the change - they route to
 * CAB (fallback_cab) and say so in a work note.
 */
var ChgImpEngine = Class.create();

ChgImpEngine.prototype = {
    initialize: function () {
        this.T = ChgImpConfig.T_ASSESSMENT;
    },

    // ================================================================ queue

    /**
     * @param {GlideRecord} changeGr
     * @param {string} reason entered_assess | plan_changed | reassess
     * @param {boolean} force skip the unchanged-input shortcut
     * @returns {string} new assessment sys_id or ''
     */
    queue: function (changeGr, reason, force) {
        if (!ChgImpConfig.isInScope(changeGr)) return '';
        var changeId = changeGr.getUniqueValue();

        // Anything in flight for this change is now out of date.
        var open = new GlideRecord(this.T);
        open.addQuery('change', changeId);
        open.addQuery('state', 'IN', 'queued,processing');
        open.query();
        while (open.next()) {
            open.setValue('state', 'stale');
            open.setValue('error_message', 'Superseded: change was edited or re-assessed before this run finished.');
            open.update();
        }

        var a = new GlideRecord(this.T);
        a.initialize();
        a.setValue('change', changeId);
        a.setValue('state', 'queued');
        a.setValue('trigger_reason', reason || 'reassess');
        a.setValue('force', !!force);
        var id = a.insert();
        if (id) gs.eventQueue(ChgImpConfig.SCOPE + '.assess', a, reason || 'reassess', '');
        return id || '';
    },

    // ================================================================ prepare

    /**
     * @returns {{needs_llm: boolean, payload: string, system_prompt: string, message: string}}
     */
    prepare: function (assessmentId) {
        var out = { needs_llm: false, payload: '', system_prompt: '', message: '' };
        var a = new GlideRecord(this.T);
        if (!a.get(assessmentId)) {
            out.message = 'Assessment not found';
            return out;
        }
        if (a.getValue('state') !== 'queued') {
            out.message = 'Assessment is ' + a.getValue('state') + '; nothing to do';
            return out;
        }
        var chg = a.change.getRefRecord();
        if (!chg || !chg.isValidRecord() || !ChgImpConfig.isInScope(chg)) {
            this._finish(a, 'stale', 'Change is missing or not a normal change.');
            out.message = 'Out of scope';
            return out;
        }
        if (['entered_assess', 'plan_changed'].indexOf(a.getValue('trigger_reason')) > -1 &&
            chg.getValue('state') !== ChgImpConfig.CHG.ASSESS) {
            this._finish(a, 'stale', 'Change left Assess before the run started.');
            out.message = 'Change no longer in Assess';
            return out;
        }

        a.setValue('state', 'processing');
        a.update();

        try {
            var resolver = new ChgImpServiceResolver();
            var primary = resolver.resolvePrimary(chg);
            var known = resolver.getKnownDependants(primary.serviceId);
            var prompt = this._activePrompt();
            if (!prompt) throw 'No active prompt record (x_312586_chgimp_prompt).';

            var provider = ChgImpConfig.get('llm.provider', 'mock');
            var model = provider === 'anthropic' ? ChgImpConfig.get('llm.model', 'claude-opus-5-5') : 'mock-heuristic-v1';
            var catalog = new ChgImpCatalog().getCandidates();

            var payloadObj = this._buildPayload(chg, primary, known, catalog);
            var payload = JSON.stringify(payloadObj);
            var hash = this._hash(payloadObj, prompt.version, provider, model);

            a.setValue('primary_service', primary.serviceId);
            a.setValue('primary_service_source', primary.serviceId ? primary.source : '');
            a.setValue('prompt_version', prompt.version);
            a.setValue('provider', provider);
            a.setValue('model', model);
            a.setValue('input_hash', hash);
            a.setValue('request_payload', payload);

            // Unchanged input -> reuse the last good result instead of paying for a call.
            if (a.getValue('force') !== '1') {
                var prev = this._previousWithHash(chg.getUniqueValue(), hash, a.getUniqueValue());
                if (prev) {
                    this._copyResult(prev, a);
                    a.update();
                    this._refreshRouting(a);
                    this._finish(a, 'complete', '');
                    out.message = 'Unchanged input; reused ' + prev.getDisplayValue();
                    return out;
                }
            }
            a.update();

            out.needs_llm = true;
            out.payload = payload;
            out.system_prompt = prompt.text;
            return out;
        } catch (e) {
            this._fail(a, 'Preparation failed: ' + e, '');
            out.message = String(e);
            return out;
        }
    },

    // ================================================================ apply

    /**
     * @param {string} assessmentId
     * @param {{ok: boolean, response: string, raw: string, error: string, provider: string, model: string, duration_ms: number}} llm
     */
    apply: function (assessmentId, llm) {
        var a = new GlideRecord(this.T);
        if (!a.get(assessmentId)) return 'Assessment not found';

        a.setValue('raw_response', llm.raw || llm.response || '');
        a.setValue('duration_ms', parseInt(llm.duration_ms, 10) || 0);
        if (llm.model) a.setValue('model', llm.model);

        if (a.getValue('state') !== 'processing') {
            // Went stale while the model was thinking: keep the evidence, write nothing else.
            a.update();
            return 'Discarded: assessment is ' + a.getValue('state');
        }
        if (String(llm.ok) !== 'true') {
            this._fail(a, llm.error || 'LLM call failed', '');
            return 'LLM failed';
        }

        var payload = JSON.parse(a.getValue('request_payload'));
        var candidateIds = {};
        (payload.candidate_services || []).forEach(function (s) {
            candidateIds[s.id] = true;
        });
        var primaryId = a.getValue('primary_service') || '';

        var v = new ChgImpResponseValidator().validate(llm.response, candidateIds, primaryId);
        if (!v.ok) {
            this._fail(a, 'Response failed validation: ' + v.error, '');
            return 'Invalid response';
        }
        var r = v.value;

        if (!primaryId && r.primary_service_id) {
            primaryId = r.primary_service_id;
            a.setValue('primary_service', primaryId);
            a.setValue('primary_service_source', 'change_text');
        }

        a.setValue('classification', r.classification);
        a.setValue('confidence', r.confidence);
        a.setValue('rationale', r.rationale);
        a.setValue('plan_flags', r.plan_flags.join(', '));
        a.setValue('submitter_contradicted', r.submitter_answer_contradicted);
        if (v.dropped.length)
            a.setValue(
                'error_message',
                'Dropped ' + v.dropped.length + ' service id(s) not in the candidate list: ' + v.dropped.join(', ')
            );
        a.update();

        var known = (payload.known_dependencies || []).filter(function (k) {
            return k.id !== primaryId;
        });
        this._writeSuggestions(a, known, r.impacted_services);
        this._refreshRouting(a);
        this._finish(a, 'complete', '');
        return 'Complete';
    },

    /** End-to-end run: the assess Script Action and the stuck-queue sweeper. */
    processNow: function (assessmentId) {
        var prep = this.prepare(assessmentId);
        if (!prep.needs_llm) return prep.message;
        var llm = new ChgImpLLMProvider().invoke(prep.system_prompt, prep.payload);
        return this.apply(assessmentId, llm);
    },

    // ================================================================ routing

    /**
     * Policy from the design:
     *   insufficient_detail          -> return to owner
     *   low confidence               -> owner confirmation (treated as cross-impact)
     *   cross_impact or auto-routed  -> impacted groups + technical
     *   isolated + high, none routed -> technical only
     *   error                        -> fallback CAB
     */
    computeRouting: function (state, classification, confidence, autoRoutedCount) {
        if (state === 'error') return 'fallback_cab';
        if (classification === 'insufficient_detail') return 'return_to_owner';
        if (confidence === 'low') return 'owner_confirmation';
        if (classification === 'cross_impact' || autoRoutedCount > 0) return 'impacted_groups';
        if (classification === 'isolated' && confidence === 'high') return 'technical_only';
        return 'owner_confirmation';
    },

    /** Latest finished assessment for a change (complete or error). */
    latestFor: function (changeId) {
        var a = new GlideRecord(this.T);
        a.addQuery('change', changeId);
        a.addQuery('state', 'IN', 'complete,error');
        a.orderByDesc('sys_created_on');
        a.setLimit(1);
        a.query();
        return a.next() ? a : null;
    },

    /** True while an assessment is queued or processing. */
    isRunning: function (changeId) {
        var a = new GlideAggregate(this.T);
        a.addQuery('change', changeId);
        a.addQuery('state', 'IN', 'queued,processing');
        a.addAggregate('COUNT');
        a.query();
        return a.next() && parseInt(a.getAggregate('COUNT'), 10) > 0;
    },

    countSuggestions: function (changeId, states) {
        var s = new GlideAggregate(ChgImpConfig.T_SUGGESTION);
        s.addQuery('change', changeId);
        s.addQuery('state', 'IN', states);
        s.addAggregate('COUNT');
        s.query();
        return s.next() ? parseInt(s.getAggregate('COUNT'), 10) : 0;
    },

    // ================================================================ internals

    _buildPayload: function (chg, primary, known, catalog) {
        var svcName = function (id) {
            if (!id) return '';
            var s = new GlideRecord('cmdb_ci_service');
            return s.get(id) ? s.getValue('name') : '';
        };
        // Data minimisation: change text, risk/category, CI names/classes, service
        // ids/names. No people, no groups, no comments, no attachments.
        return {
            contract_version: 1,
            change: {
                number: chg.getValue('number'),
                short_description: chg.getValue('short_description') || '',
                description: chg.getValue('description') || '',
                implementation_plan: chg.getValue('implementation_plan') || '',
                test_plan: chg.getValue('test_plan') || '',
                backout_plan: chg.getValue('backout_plan') || '',
                risk: chg.getDisplayValue('risk') || '',
                category: chg.getValue('category') || '',
                submitter_cross_team_answer: chg.getDisplayValue(ChgImpConfig.F_CROSS_TEAM) || '',
            },
            primary_service: primary.serviceId
                ? { id: primary.serviceId, name: svcName(primary.serviceId), source: primary.source }
                : null,
            affected_cis: primary.affectedCis.map(function (c) {
                return { name: c.name, class: c.className };
            }),
            known_dependencies: known.map(function (k) {
                return { id: k.id, name: k.name };
            }),
            candidate_services: catalog.map(function (s) {
                return { id: s.id, name: s.name, description: s.description };
            }),
        };
    },

    /** Hash excludes the candidate catalog so a nightly rebuild does not invalidate every change. */
    _hash: function (payloadObj, promptVersion, provider, model) {
        var basis = JSON.stringify({
            c: payloadObj.change,
            p: payloadObj.primary_service,
            ci: payloadObj.affected_cis,
            k: payloadObj.known_dependencies,
            pv: promptVersion,
            pr: provider,
            m: model,
        });
        return new GlideDigest().getSHA256Hex(basis);
    },

    _activePrompt: function () {
        var p = new GlideRecord(ChgImpConfig.T_PROMPT);
        p.addActiveQuery();
        p.orderByDesc('version');
        p.setLimit(1);
        p.query();
        if (!p.next()) return null;
        var text = String(p.getValue('system_prompt'));
        text +=
            '\n\nRespond with a single JSON object matching this schema exactly:\n' +
            JSON.stringify(ChgImpLLMProvider.RESPONSE_SCHEMA);
        return { version: p.getValue('version'), text: text };
    },

    _previousWithHash: function (changeId, hash, excludeId) {
        var p = new GlideRecord(this.T);
        p.addQuery('change', changeId);
        p.addQuery('input_hash', hash);
        p.addQuery('state', 'complete');
        p.addQuery('sys_id', '!=', excludeId);
        p.orderByDesc('sys_created_on');
        p.setLimit(1);
        p.query();
        return p.next() ? p : null;
    },

    _copyResult: function (from, to) {
        ['classification', 'confidence', 'rationale', 'plan_flags', 'submitter_contradicted', 'raw_response', 'model',
            'primary_service', 'primary_service_source'].forEach(function (f) {
            if (from.getValue(f) !== null) to.setValue(f, from.getValue(f));
        });
        to.setValue('reused_from', from.getUniqueValue());
        to.setValue('duration_ms', 0);
    },

    /**
     * One suggestion row per change + service. Owner decisions (confirmed /
     * dismissed) survive re-assessment; rows the new run no longer supports
     * are marked superseded rather than deleted (audit trail).
     */
    _writeSuggestions: function (a, known, impacted) {
        var changeId = a.getValue('change');
        var assessmentId = a.getUniqueValue();
        var keep = {};
        var self = this;

        known.forEach(function (k) {
            keep[k.id] = true;
            self._upsertSuggestion(changeId, assessmentId, k.id, {
                source: 'cmdb_relationship',
                dependency_type: 'interface',
                evidence: 'Recorded in the CMDB: ' + k.name + ' depends on the primary service.',
                autoRoute: true,
            });
        });
        impacted.forEach(function (s) {
            if (keep[s.id]) return;
            keep[s.id] = true;
            self._upsertSuggestion(changeId, assessmentId, s.id, {
                source: 'agent',
                dependency_type: s.dependency_type,
                evidence: s.evidence,
                autoRoute: false,
            });
        });

        var stale = new GlideRecord(ChgImpConfig.T_SUGGESTION);
        stale.addQuery('change', changeId);
        stale.addQuery('state', 'IN', 'suggested,auto_routed');
        stale.query();
        while (stale.next()) {
            if (keep[stale.getValue('impacted_service')]) continue;
            stale.setValue('state', 'superseded');
            stale.update();
        }
    },

    _upsertSuggestion: function (changeId, assessmentId, serviceId, opts) {
        var svc = new GlideRecord('cmdb_ci_service');
        if (!svc.get(serviceId)) return;

        var s = new GlideRecord(ChgImpConfig.T_SUGGESTION);
        s.addQuery('change', changeId);
        s.addQuery('impacted_service', serviceId);
        s.orderByDesc('sys_updated_on');
        s.setLimit(1);
        s.query();
        var exists = s.next();
        if (!exists) {
            s.initialize();
            s.setValue('change', changeId);
            s.setValue('impacted_service', serviceId);
        }
        var prior = exists ? s.getValue('state') : '';
        s.setValue('assessment', assessmentId);
        s.setValue('support_group', svc.getValue('support_group'));
        s.setValue('dependency_type', opts.dependency_type);
        s.setValue('evidence', opts.evidence);
        // Owner decisions stand; a recorded CMDB dependency outranks a past "suggested".
        if (prior !== 'confirmed' && prior !== 'dismissed') {
            s.setValue('source', opts.source);
            s.setValue('state', opts.autoRoute ? 'auto_routed' : 'suggested');
        }
        if (exists) s.update();
        else s.insert();
    },

    _refreshRouting: function (a) {
        var autoRouted = this.countSuggestions(a.getValue('change'), 'auto_routed,confirmed');
        a.setValue(
            'routing',
            this.computeRouting(a.getValue('state'), a.getValue('classification'), a.getValue('confidence'), autoRouted)
        );
        a.update();
    },

    _fail: function (a, message, raw) {
        a.setValue('error_message', ChgImpConfig.truncate(message, 1000));
        if (raw) a.setValue('raw_response', raw);
        a.setValue('routing', 'fallback_cab');
        a.update();
        // Deterministic dependants still get routed even when the model is down.
        try {
            var payload = JSON.parse(a.getValue('request_payload') || '{}');
            if (payload.known_dependencies && payload.known_dependencies.length)
                this._writeSuggestions(a, payload.known_dependencies, []);
        } catch (e) {
            /* payload not built yet */
        }
        this._finish(a, 'error', message);
    },

    _finish: function (a, state, message) {
        a.setValue('state', state);
        if (message && !a.getValue('error_message')) a.setValue('error_message', ChgImpConfig.truncate(message, 1000));
        a.update();
        if (state === 'complete' || state === 'error') this._workNote(a);
    },

    _workNote: function (a) {
        var chg = new GlideRecord('change_request');
        if (!chg.get(a.getValue('change'))) return;
        var lines = [];
        lines.push('[Change Impact Agent] ' + a.getDisplayValue('number'));
        if (a.getValue('state') === 'error') {
            lines.push('AI assessment unavailable - this change falls back to CAB review. It is not blocked.');
            lines.push('Reason: ' + a.getValue('error_message'));
        } else {
            lines.push(
                'Classification: ' + a.getDisplayValue('classification') + ' (' + a.getDisplayValue('confidence') +
                    ' confidence)' + (a.getValue('reused_from') ? ' - unchanged since last run, result reused' : '')
            );
            lines.push(
                'Primary service: ' + (a.getDisplayValue('primary_service') || 'not resolved') +
                    (a.getValue('primary_service_source') ? ' (' + a.getDisplayValue('primary_service_source') + ')' : '')
            );
            lines.push('Routing: ' + a.getDisplayValue('routing'));
            if (a.getValue('rationale')) lines.push('Why: ' + a.getValue('rationale'));
            if (a.getValue('plan_flags')) lines.push('Plan flags: ' + a.getValue('plan_flags'));
            if (a.getValue('submitter_contradicted') === '1')
                lines.push('Note: the "Touches another team?" answer looks inconsistent with the plan.');
        }
        var s = new GlideRecord(ChgImpConfig.T_SUGGESTION);
        s.addQuery('change', chg.getUniqueValue());
        s.addQuery('state', 'IN', 'suggested,auto_routed,confirmed');
        s.query();
        var items = [];
        while (s.next())
            items.push(
                '- ' + s.getDisplayValue('impacted_service') + ' (' + s.getDisplayValue('dependency_type') + '): ' +
                    s.getDisplayValue('state')
            );
        if (items.length) {
            lines.push('Impacted services:');
            lines = lines.concat(items);
            if (this.countSuggestions(chg.getUniqueValue(), 'suggested') > 0)
                lines.push('Please confirm or dismiss each suggested service in the Impact Suggestions list.');
        }
        chg.work_notes = lines.join('\n');
        chg.update();
    },

    type: 'ChgImpEngine',
};
