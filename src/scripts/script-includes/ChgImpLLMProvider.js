/**
 * The single LLM swap point. Called only from the "Assess Change Impact"
 * Flow Designer action, so a provider change touches this file and the alias.
 *
 *   x_312586_chgimp.llm.provider = mock | anthropic
 *
 * anthropic: Messages API with structured output (JSON schema), endpoint and
 * key from the Connection & Credential alias - never from properties or code.
 * mock: deterministic heuristic over the same input contract, for demos and
 * for running the pipeline without an external dependency.
 *
 * invoke() never throws: it returns {ok, response, provider, model, error,
 * duration_ms, http_status} and the engine falls back to CAB when ok=false.
 */
var ChgImpLLMProvider = Class.create();

/** JSON schema for the agent's answer (enforced by the API and re-validated). */
ChgImpLLMProvider.RESPONSE_SCHEMA = {
    type: 'object',
    additionalProperties: false,
    required: [
        'classification',
        'confidence',
        'rationale',
        'plan_flags',
        'submitter_answer_contradicted',
        'primary_service_id',
        'impacted_services',
    ],
    properties: {
        classification: { type: 'string', enum: ['isolated', 'cross_impact', 'insufficient_detail'] },
        confidence: { type: 'string', enum: ['high', 'medium', 'low'] },
        rationale: { type: 'string' },
        plan_flags: { type: 'array', items: { type: 'string' } },
        submitter_answer_contradicted: { type: 'boolean' },
        primary_service_id: { type: 'string' },
        impacted_services: {
            type: 'array',
            items: {
                type: 'object',
                additionalProperties: false,
                required: ['id', 'dependency_type', 'evidence'],
                properties: {
                    id: { type: 'string' },
                    dependency_type: {
                        type: 'string',
                        enum: ['data', 'interface', 'shared_component', 'process'],
                    },
                    evidence: { type: 'string' },
                },
            },
        },
    },
};

ChgImpLLMProvider.prototype = {
    initialize: function () {
        this.provider = ChgImpConfig.get('llm.provider', 'mock');
    },

    invoke: function (systemPrompt, payloadJson) {
        var start = new Date().getTime();
        var result;
        try {
            if (this.provider === 'anthropic') result = this._anthropic(systemPrompt, payloadJson);
            else if (this.provider === 'mock') result = this._mock(payloadJson);
            else result = { ok: false, error: 'Unknown llm.provider "' + this.provider + '"' };
        } catch (e) {
            result = { ok: false, error: 'Provider exception: ' + e };
        }
        result.provider = this.provider;
        result.duration_ms = new Date().getTime() - start;
        if (!result.model) result.model = '';
        if (!result.response) result.response = '';
        return result;
    },

    // ------------------------------------------------------------------ Anthropic

    _anthropic: function (systemPrompt, payloadJson) {
        var conn = this._connection();
        if (!conn.ok) return conn;

        var model = ChgImpConfig.get('llm.model', 'claude-opus-5-5');
        var body = {
            model: model,
            max_tokens: ChgImpConfig.getInt('llm.max_tokens', 4000),
            system: systemPrompt,
            messages: [{ role: 'user', content: payloadJson }],
            output_config: {
                effort: ChgImpConfig.get('llm.effort', 'low'),
                format: { type: 'json_schema', schema: ChgImpLLMProvider.RESPONSE_SCHEMA },
            },
        };
        var betas = [];
        if (ChgImpConfig.getBool('llm.refusal_fallback', true)) {
            body.fallbacks = 'default';
            betas.push('server-side-fallback-2026-07-01');
        }

        var timeoutMs = ChgImpConfig.getInt('llm.timeout_seconds', 60) * 1000;
        var attempts = 1 + ChgImpConfig.getInt('llm.retries', 1);
        var last = { ok: false, error: 'No attempt made' };

        for (var i = 0; i < attempts; i++) {
            var rm = new sn_ws.RESTMessageV2();
            rm.setHttpMethod('post');
            rm.setEndpoint(conn.url.replace(/\/+$/, '') + '/v1/messages');
            rm.setRequestHeader('content-type', 'application/json');
            rm.setRequestHeader('x-api-key', conn.apiKey);
            rm.setRequestHeader('anthropic-version', ChgImpConfig.get('llm.api_version', '2026-10-21'));
            if (betas.length) rm.setRequestHeader('anthropic-beta', betas.join(','));
            rm.setHttpTimeout(timeoutMs);
            rm.setRequestBody(JSON.stringify(body));

            var resp = rm.execute();
            var status = resp.getStatusCode();
            var text = resp.getBody() || '';
            last = this._parseAnthropic(status, text, resp);
            last.http_status = status;
            if (last.ok) return last;

            // Retry only transient failures (timeout, rate limit, overload, 5xx).
            var transient = status === 0 || status === 408 || status === 429 || status >= 500;
            if (!transient) break;
        }
        return last;
    },

    _parseAnthropic: function (status, text, resp) {
        if (status !== 200) {
            var msg = 'HTTP ' + status;
            try {
                var err = JSON.parse(text);
                if (err && err.error) msg += ' ' + err.error.type + ': ' + err.error.message;
            } catch (e) {
                msg += ' ' + (resp.getErrorMessage ? resp.getErrorMessage() : '');
            }
            return { ok: false, error: ChgImpConfig.truncate(msg, 1000), raw: text };
        }
        var json;
        try {
            json = JSON.parse(text);
        } catch (e) {
            return { ok: false, error: 'Response body is not JSON', raw: text };
        }
        if (json.stop_reason === 'refusal') {
            var cat = json.stop_details && json.stop_details.category ? json.stop_details.category : 'unspecified';
            return { ok: false, error: 'Model declined the request (refusal: ' + cat + ')', raw: text, model: json.model };
        }
        if (json.stop_reason === 'max_tokens') {
            return { ok: false, error: 'Response truncated at max_tokens; raise llm.max_tokens', raw: text, model: json.model };
        }
        var out = '';
        var blocks = json.content || [];
        for (var i = 0; i < blocks.length; i++) {
            if (blocks[i].type === 'text') out += blocks[i].text;
        }
        if (!out) return { ok: false, error: 'No text content in response', raw: text, model: json.model };
        return { ok: true, response: out, raw: text, model: json.model || '' };
    },

    /** Endpoint + key from the C&C alias (sys_alias), looked up by name. */
    _connection: function () {
        var aliasName = ChgImpConfig.get('llm.alias_name', 'Change Impact Agent - LLM');
        var alias = new GlideRecord('sys_alias');
        alias.addQuery('name', aliasName);
        alias.setLimit(1);
        alias.query();
        if (!alias.next()) return { ok: false, error: 'Connection alias "' + aliasName + '" not found' };

        var info = new sn_cc.ConnectionInfoProvider().getConnectionInfo(alias.getUniqueValue());
        if (!info)
            return {
                ok: false,
                error: 'Alias "' + aliasName + '" has no active connection; configure it under Connections & Credentials',
            };
        var url = info.getAttribute('connection_url') || 'https://api.anthropic.com';
        // Trimmed: a pasted key often carries a trailing newline, which the API rejects as invalid.
        var key = String(info.getCredentialAttribute('api_key') || '').trim();
        if (!key)
            return {
                ok: false,
                error: 'Alias "' + aliasName + '" has no API key: set API Key on its credential record (Connections & Credentials > Credentials)',
            };
        return { ok: true, url: String(url).trim(), apiKey: key };
    },

    // ------------------------------------------------------------------ Mock

    /**
     * Deterministic stand-in that reads the same input contract. Good enough
     * to exercise routing, confirmation and relationship building end to end.
     */
    _mock: function (payloadJson) {
        var p = JSON.parse(payloadJson);
        var c = p.change || {};
        var text = [c.short_description, c.description, c.implementation_plan, c.test_plan, c.backout_plan]
            .join('\n')
            .toLowerCase();
        var plan = String(c.implementation_plan || '');
        var primaryId = p.primary_service ? p.primary_service.id : '';
        var known = {};
        (p.known_dependencies || []).forEach(function (k) {
            known[k.id] = true;
        });

        var flags = [];
        if (!String(c.backout_plan || '').trim()) flags.push('empty_backout');
        if (String(c.test_plan || '').trim().length < 30) flags.push('vague_test_plan');
        if (plan.trim().length < 80) flags.push('thin_implementation_plan');

        var sentences = [c.short_description, c.description, c.implementation_plan]
            .join('. ')
            .split(/[.!?\n]+\s*/);
        var impacted = [];
        var inferredPrimary = '';
        (p.candidate_services || []).forEach(function (s) {
            var name = String(s.name || '').toLowerCase();
            if (name.length < 3 || text.indexOf(name) === -1) return;
            if (!primaryId && !inferredPrimary) {
                inferredPrimary = s.id;
                return;
            }
            if (s.id === primaryId || s.id === inferredPrimary || known[s.id]) return;
            var ev = '';
            for (var i = 0; i < sentences.length; i++) {
                if (String(sentences[i]).toLowerCase().indexOf(name) > -1) {
                    ev = sentences[i];
                    break;
                }
            }
            impacted.push({
                id: s.id,
                dependency_type: ChgImpLLMProvider._mockDepType(text),
                evidence: ChgImpConfig.truncate(ev || 'Change text names ' + s.name, 300),
            });
        });

        var crossWords = /(schema|api|contract|interface|endpoint|shared|integration|downstream|consumer|feed|queue)/;
        var answer = String(c.submitter_cross_team_answer || '').toLowerCase();
        var classification, confidence, rationale;
        if (plan.trim().length < 40) {
            classification = 'insufficient_detail';
            confidence = 'low';
            rationale = 'Implementation plan is too thin to judge impact (mock heuristic).';
        } else if (impacted.length || (p.known_dependencies || []).length) {
            classification = 'cross_impact';
            confidence = impacted.length ? 'high' : 'medium';
            rationale = 'Change text names other services or the primary service has recorded dependants (mock heuristic).';
        } else if (crossWords.test(text)) {
            classification = 'cross_impact';
            confidence = 'low';
            rationale = 'Change touches interface-like components but no specific consumer is named (mock heuristic).';
        } else {
            classification = 'isolated';
            confidence = answer === 'no' ? 'high' : 'medium';
            rationale = 'No other service is named and no shared-interface wording was found (mock heuristic).';
        }

        var contradicted = answer === 'no' && (impacted.length > 0 || crossWords.test(text));
        return {
            ok: true,
            model: 'mock-heuristic-v1',
            response: JSON.stringify({
                classification: classification,
                confidence: confidence,
                rationale: rationale,
                plan_flags: flags,
                submitter_answer_contradicted: contradicted,
                primary_service_id: primaryId ? '' : inferredPrimary,
                impacted_services: impacted,
            }),
        };
    },

    type: 'ChgImpLLMProvider',
};

ChgImpLLMProvider._mockDepType = function (text) {
    if (/(schema|table|column|data|etl|feed|database)/.test(text)) return 'data';
    if (/(api|endpoint|contract|interface|integration)/.test(text)) return 'interface';
    if (/(shared|library|cluster|platform|queue|cache)/.test(text)) return 'shared_component';
    return 'process';
};
