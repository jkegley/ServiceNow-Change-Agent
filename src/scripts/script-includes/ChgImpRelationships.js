/**
 * Turns owner-confirmed detections into service-to-service CMDB relationships.
 *
 *   confirmed suggestion -> rel candidate (pending_validation, validator =
 *   owner of the parent service) -> weekly digest -> owner validates ->
 *   cmdb_rel_ci written through IRE (never a direct insert).
 *
 * Direction: the impacted service depends on the changed (primary) service,
 * i.e. parent = impacted, child = primary, type "Depends on::Used by".
 */
var ChgImpRelationships = Class.create();
ChgImpRelationships.DIGEST_EVENT = 'x_312586_chgimp.rel_digest';

ChgImpRelationships.prototype = {
    initialize: function () {
        this.T = ChgImpConfig.T_CANDIDATE;
    },

    /** Called by BR when an agent suggestion is confirmed by an owner. */
    upsertFromSuggestion: function (sug) {
        if (sug.getValue('state') !== 'confirmed' || sug.getValue('source') !== 'agent') return '';
        var assessment = sug.assessment.getRefRecord();
        var childId = assessment && assessment.isValidRecord() ? assessment.getValue('primary_service') : '';
        var parentId = sug.getValue('impacted_service');
        if (!childId || !parentId || childId === parentId) return '';

        var relType = this._relType();
        if (!relType) return '';

        var existing = this._existingRel(parentId, childId, relType);

        var c = new GlideRecord(this.T);
        c.addQuery('parent_service', parentId);
        c.addQuery('child_service', childId);
        c.addQuery('rel_type', relType);
        c.setLimit(1);
        c.query();
        if (c.next()) {
            c.setValue('occurrences', (parseInt(c.getValue('occurrences'), 10) || 0) + 1);
            c.setValue('origin_changes', this._appendList(c.getValue('origin_changes'), sug.getValue('change')));
            c.setValue('last_confirmed', new GlideDateTime());
            if (existing && c.getValue('state') !== 'created') {
                c.setValue('state', 'created');
                c.setValue('cmdb_relationship', existing);
            }
            c.update();
        } else {
            var parent = new GlideRecord('cmdb_ci_service');
            parent.get(parentId);
            c.initialize();
            c.setValue('parent_service', parentId);
            c.setValue('child_service', childId);
            c.setValue('rel_type', relType);
            c.setValue('occurrences', 1);
            c.setValue('origin_changes', sug.getValue('change'));
            c.setValue('last_confirmed', new GlideDateTime());
            c.setValue('validator', parent.getValue('owned_by'));
            c.setValue('state', existing ? 'created' : 'pending_validation');
            if (existing) c.setValue('cmdb_relationship', existing);
            c.insert();
        }
        return c.getUniqueValue();
    },

    /** Owner says the dependency is real: write it to the CMDB through IRE. */
    validate: function (cand, note) {
        if (['pending_validation', 'validated'].indexOf(cand.getValue('state')) === -1)
            return 'Candidate is ' + cand.getValue('state');
        cand.setValue('validated_on', new GlideDateTime());
        cand.setValue('decided_by', gs.getUserID());
        if (note) cand.setValue('decision_note', note);
        cand.setValue('state', 'validated');

        var result = this._writeViaIre(cand);
        if (result.ok) {
            cand.setValue('state', 'created');
            cand.setValue('cmdb_relationship', result.relId);
            cand.setValue('error_message', '');
        } else {
            cand.setValue('error_message', ChgImpConfig.truncate(result.error, 1000));
        }
        cand.update();
        return result.ok ? 'Relationship created' : 'Validated, but IRE write failed: ' + result.error;
    },

    reject: function (cand, note) {
        cand.setValue('state', 'rejected');
        cand.setValue('validated_on', new GlideDateTime());
        cand.setValue('decided_by', gs.getUserID());
        cand.setValue('decision_note', note || '');
        cand.update();
        return 'Rejected';
    },

    /** Weekly digest: one email per validator listing their pending candidates. */
    sendDigest: function () {
        var byValidator = {};
        var c = new GlideRecord(this.T);
        c.addQuery('state', 'pending_validation');
        c.addNotNullQuery('validator');
        c.orderBy('validator');
        c.orderByDesc('occurrences');
        c.query();
        while (c.next()) {
            var v = c.getValue('validator');
            if (!byValidator[v]) byValidator[v] = { first: c.getUniqueValue(), rows: [] };
            byValidator[v].rows.push(
                '<li><b>' + c.getDisplayValue('parent_service') + '</b> depends on <b>' + c.getDisplayValue('child_service') +
                    '</b> - seen on ' + c.getValue('occurrences') + ' confirmed change(s)</li>'
            );
            c.setValue('last_notified', new GlideDateTime());
            c.setWorkflow(false);
            c.update();
        }
        var sent = 0;
        for (var validator in byValidator) {
            var rec = new GlideRecord(this.T);
            rec.get(byValidator[validator].first);
            gs.eventQueue(
                ChgImpRelationships.DIGEST_EVENT,
                rec,
                validator,
                '<ul>' + byValidator[validator].rows.join('') + '</ul>'
            );
            sent++;
        }
        return 'Relationship digest queued for ' + sent + ' validator(s)';
    },

    // ---------------------------------------------------------------- internals

    _writeViaIre: function (cand) {
        try {
            var parent = cand.parent_service.getRefRecord();
            var child = cand.child_service.getRefRecord();
            var payload = {
                items: [
                    { className: parent.getValue('sys_class_name'), values: { name: parent.getValue('name') } },
                    { className: child.getValue('sys_class_name'), values: { name: child.getValue('name') } },
                ],
                relations: [{ parent: 0, child: 1, type: cand.rel_type.name + '' }],
            };
            var source = ChgImpConfig.get('ire.source', 'ServiceNow');
            var out = JSON.parse(sn_cmdb.IdentificationEngine.createOrUpdateCI(source, JSON.stringify(payload)));

            var errs = [];
            (out.items || []).forEach(function (i) {
                (i.errors || []).forEach(function (e) {
                    errs.push(e.message || e.error || JSON.stringify(e));
                });
                if (i.sysId && i.sysId !== (i === out.items[0] ? parent.getUniqueValue() : child.getUniqueValue()))
                    errs.push('IRE matched ' + i.className + ' to a different CI (' + i.sysId + ')');
            });
            (out.relations || []).forEach(function (r) {
                (r.errors || []).forEach(function (e) {
                    errs.push(e.message || e.error || JSON.stringify(e));
                });
            });
            if (errs.length) return { ok: false, error: errs.join('; ') };

            var relId = this._existingRel(parent.getUniqueValue(), child.getUniqueValue(), cand.getValue('rel_type'));
            if (!relId) return { ok: false, error: 'IRE returned no error but the relationship was not found' };
            return { ok: true, relId: relId };
        } catch (e) {
            return { ok: false, error: 'IRE exception: ' + e };
        }
    },

    _relType: function () {
        var name = ChgImpConfig.getList('dependency_rel_types', 'Depends on::Used by')[0];
        var t = new GlideRecord('cmdb_rel_type');
        t.addQuery('name', name);
        t.setLimit(1);
        t.query();
        return t.next() ? t.getUniqueValue() : '';
    },

    _existingRel: function (parentId, childId, relTypeId) {
        var r = new GlideRecord('cmdb_rel_ci');
        r.addQuery('parent', parentId);
        r.addQuery('child', childId);
        r.addQuery('type', relTypeId);
        r.setLimit(1);
        r.query();
        return r.next() ? r.getUniqueValue() : '';
    },

    _appendList: function (list, id) {
        var arr = list ? String(list).split(',') : [];
        if (arr.indexOf(id) === -1) arr.push(id);
        return arr.join(',');
    },

    type: 'ChgImpRelationships',
};
