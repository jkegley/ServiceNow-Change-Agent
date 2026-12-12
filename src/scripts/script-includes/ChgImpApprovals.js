/**
 * Phase 2 approval routing (x_312586_chgimp.phase >= 2).
 *
 * Additive to the baseline: the OOB Normal Change Policy, change models and
 * flows are untouched. When a change enters Authorize, one group approval
 * (sysapproval_group) is added per confirmed or auto-routed impacted service,
 * assigned to that service's support group. The change cannot move to
 * Scheduled until those approvals are approved; when the last one is approved
 * and the baseline approval is too, the change is advanced.
 */
var ChgImpApprovals = Class.create();

ChgImpApprovals.prototype = {
    initialize: function () {},

    /** Idempotent: adds missing group approvals for routed services. */
    ensureApprovals: function (chg) {
        if (!ChgImpConfig.isRoutingEnabled() || !ChgImpConfig.isInScope(chg)) return 0;
        if (chg.getValue('state') !== ChgImpConfig.CHG.AUTHORIZE) return 0;

        var added = 0;
        var groupsDone = {};
        var existing = new GlideRecord('sysapproval_group');
        existing.addQuery('parent', chg.getUniqueValue());
        existing.addQuery('approval', 'IN', 'requested,approved,not requested');
        existing.query();
        while (existing.next()) groupsDone[existing.getValue('assignment_group')] = existing.getUniqueValue();

        var s = new GlideRecord(ChgImpConfig.T_SUGGESTION);
        s.addQuery('change', chg.getUniqueValue());
        s.addQuery('state', 'IN', 'confirmed,auto_routed');
        s.query();
        var missingGroup = [];
        var emptyGroup = [];
        var ownGroup = chg.getValue('assignment_group');
        var memberCache = {};
        while (s.next()) {
            var group = s.getValue('support_group');
            if (!group) {
                missingGroup.push(s.getDisplayValue('impacted_service'));
                continue;
            }
            // The implementing group already gave the technical approval.
            if (group === ownGroup) continue;
            // An approval nobody can action would hold the change in Authorize forever.
            if (!(group in memberCache)) memberCache[group] = this._hasActiveMembers(group);
            if (!memberCache[group]) {
                emptyGroup.push(s.getDisplayValue('impacted_service') + ' (' + s.getDisplayValue('support_group') + ')');
                continue;
            }
            if (!groupsDone[group]) {
                var ga = new GlideRecord('sysapproval_group');
                ga.initialize();
                ga.setValue('parent', chg.getUniqueValue());
                ga.setValue('assignment_group', group);
                ga.setValue('wait_for', 'any');
                ga.setValue('approval', 'requested');
                ga.setValue(
                    'short_description',
                    'Impact approval: ' + s.getDisplayValue('impacted_service') + ' (' + chg.getValue('number') + ')'
                );
                ga.setValue(
                    'description',
                    'The Change Impact Agent routed ' + chg.getValue('number') + ' to the owners of ' +
                        s.getDisplayValue('impacted_service') + '.\nDependency: ' + s.getDisplayValue('dependency_type') +
                        '\nEvidence: ' + s.getValue('evidence')
                );
                groupsDone[group] = ga.insert();
                added++;
            }
            if (s.getValue('approval') !== groupsDone[group]) {
                s.setValue('approval', groupsDone[group]);
                s.update();
            }
        }
        if (added || missingGroup.length || emptyGroup.length) {
            var note = ['[Change Impact Agent]'];
            if (added) note.push('Requested ' + added + ' impacted-service group approval(s).');
            if (missingGroup.length)
                note.push(
                    'No support group on: ' + missingGroup.join(', ') +
                        ' - the change manager should route these manually.'
                );
            if (emptyGroup.length)
                note.push(
                    'Support group has no active members: ' + emptyGroup.join(', ') +
                        ' - no approval requested; the change manager should route these manually.'
                );
            chg.work_notes = note.join('\n');
            chg.update();
        }
        return added;
    },

    /** @returns {{pending: number, rejected: number}} for the app's own group approvals */
    status: function (changeId) {
        var out = { pending: 0, rejected: 0, total: 0 };
        var s = new GlideRecord(ChgImpConfig.T_SUGGESTION);
        s.addQuery('change', changeId);
        s.addQuery('state', 'IN', 'confirmed,auto_routed');
        s.addNotNullQuery('approval');
        s.query();
        var seen = {};
        while (s.next()) {
            var id = s.getValue('approval');
            if (seen[id]) continue;
            seen[id] = true;
            out.total++;
            var a = s.approval.getRefRecord();
            var st = a.getValue('approval');
            if (st === 'rejected') out.rejected++;
            else if (st !== 'approved') out.pending++;
        }
        return out;
    },

    /** Called after one of our group approvals changes. */
    onGroupApprovalDecided: function (groupApproval) {
        var chg = groupApproval.parent.getRefRecord();
        if (!chg || !chg.isValidRecord() || chg.getTableName() !== 'change_request') return;
        if (!this._isOurs(groupApproval.getUniqueValue())) return;

        var st = this.status(chg.getUniqueValue());
        if (groupApproval.getValue('approval') === 'rejected') {
            chg.work_notes =
                '[Change Impact Agent] ' + groupApproval.getDisplayValue('assignment_group') +
                ' rejected the impact approval. The change stays in Authorize for the change manager to decide.';
            chg.update();
            return;
        }
        if (st.pending === 0 && st.rejected === 0 && chg.getValue('state') === ChgImpConfig.CHG.AUTHORIZE &&
            chg.getValue('approval') === 'approved') {
            chg.setValue('state', ChgImpConfig.CHG.SCHEDULED);
            chg.work_notes = '[Change Impact Agent] All impacted-service approvals are in. Moving to Scheduled.';
            chg.update();
        }
    },

    _hasActiveMembers: function (groupId) {
        var m = new GlideAggregate('sys_user_grmember');
        m.addQuery('group', groupId);
        m.addQuery('user.active', true);
        m.addAggregate('COUNT');
        m.query();
        return m.next() && parseInt(m.getAggregate('COUNT'), 10) > 0;
    },

    _isOurs: function (groupApprovalId) {
        var s = new GlideRecord(ChgImpConfig.T_SUGGESTION);
        s.addQuery('approval', groupApprovalId);
        s.setLimit(1);
        s.query();
        return s.hasNext();
    },

    type: 'ChgImpApprovals',
};
