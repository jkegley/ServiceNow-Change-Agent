/**
 * Phase 2 approval routing (x_312586_chgimp.phase >= 2).
 *
 * Additive to the baseline. When a change enters Authorize, each impacted
 * service's support group is asked to approve. Each group gets one
 * sysapproval_approver row per active member, all pointing at the change's
 * latest assessment (source_table/document_id), so the evidence is what the
 * approver sees. Rows are never attached to the change itself: the OOB Normal
 * flows own the change's approval rollup and cancel other approvers on it.
 *
 * The first decision in a group settles it, and the rest of that group's rows
 * become "No longer required". The Authorize -> Scheduled transition condition
 * (ChgImpGates.canSchedule) waits on status(); when the last group approves
 * and CAB has too, the change is advanced here.
 */
var ChgImpApprovals = Class.create();

ChgImpApprovals.EVENT = 'x_312586_chgimp.impact_approval';

ChgImpApprovals.prototype = {
    initialize: function () {},

    /** Idempotent: requests approval from routed services' groups not yet asked. */
    ensureApprovals: function (chg) {
        if (!ChgImpConfig.isRoutingEnabled() || !ChgImpConfig.isInScope(chg)) return 0;
        if (chg.getValue('state') !== ChgImpConfig.CHG.AUTHORIZE) return 0;

        var changeId = chg.getUniqueValue();
        var assessment = new ChgImpEngine().latestFor(changeId);
        if (!assessment) return 0;

        var asked = {};
        // A group counts as asked while it has a live or decided row. Rows cleared
        // by cancelPending() do not count, so a returning change asks again.
        var ex = new GlideAggregate('sysapproval_approver');
        ex.addQuery('x_312586_chgimp_change', changeId);
        ex.addQuery('state', 'IN', 'requested,approved,rejected');
        ex.groupBy('x_312586_chgimp_group');
        ex.query();
        while (ex.next()) asked[ex.getValue('x_312586_chgimp_group')] = true;

        // group sys_id -> service names, in suggestion order
        var groups = {};
        var order = [];
        var missingGroup = [];
        var ownGroup = chg.getValue('assignment_group');
        var s = new GlideRecord(ChgImpConfig.T_SUGGESTION);
        s.addQuery('change', changeId);
        s.addQuery('state', 'IN', 'confirmed,auto_routed');
        s.query();
        while (s.next()) {
            var group = s.getValue('support_group');
            if (!group) {
                missingGroup.push(s.getDisplayValue('impacted_service'));
                continue;
            }
            // The implementing group already gave the technical approval.
            if (group === ownGroup || asked[group]) continue;
            if (!groups[group]) {
                groups[group] = [];
                order.push(group);
            }
            groups[group].push(s.getDisplayValue('impacted_service'));
        }

        var requested = [];
        var emptyGroup = [];
        for (var i = 0; i < order.length; i++) {
            var g = order[i];
            var services = groups[g].join(', ');
            var n = this._requestGroup(chg, assessment, g, services);
            var name = this._groupName(g);
            if (n) requested.push(name + ' (' + services + ')');
            else emptyGroup.push(name + ' (' + services + ')');
        }

        if (requested.length || missingGroup.length || emptyGroup.length) {
            var note = ['[Change Impact Agent]'];
            if (requested.length) note.push('Impact approval requested from: ' + requested.join('; ') + '.');
            if (missingGroup.length)
                note.push('No support group on: ' + missingGroup.join(', ') + ' - the change manager should route these manually.');
            if (emptyGroup.length)
                note.push('Support group has no active members: ' + emptyGroup.join('; ') +
                    ' - no approval requested; the change manager should route these manually.');
            chg.work_notes = note.join('\n');
            chg.update();
        }
        return requested.length;
    },

    /**
     * Per-group outcome for a change. A group counts once: approved or rejected
     * by whoever decided first, otherwise pending.
     * @returns {{pending: number, rejected: number, approved: number, total: number}}
     */
    status: function (changeId) {
        var byGroup = {};
        var a = new GlideRecord('sysapproval_approver');
        a.addQuery('x_312586_chgimp_change', changeId);
        a.addQuery('state', 'IN', 'requested,approved,rejected');
        a.query();
        while (a.next()) {
            var g = a.getValue('x_312586_chgimp_group');
            var st = a.getValue('state');
            var cur = byGroup[g];
            if (st === 'rejected' || (st === 'approved' && cur !== 'rejected') || !cur) byGroup[g] = st;
        }
        var out = { pending: 0, rejected: 0, approved: 0, total: 0 };
        for (var k in byGroup) {
            out.total++;
            if (byGroup[k] === 'rejected') out.rejected++;
            else if (byGroup[k] === 'approved') out.approved++;
            else out.pending++;
        }
        return out;
    },

    /** After rule on one of the app's approver rows: settle the group, then the change. */
    onApproverDecided: function (ap) {
        var changeId = ap.getValue('x_312586_chgimp_change');
        var group = ap.getValue('x_312586_chgimp_group');
        var decision = ap.getValue('state');

        var others = new GlideRecord('sysapproval_approver');
        others.addQuery('x_312586_chgimp_change', changeId);
        others.addQuery('x_312586_chgimp_group', group);
        others.addQuery('state', 'requested');
        others.addQuery('sys_id', '!=', ap.getUniqueValue());
        others.query();
        while (others.next()) {
            others.setValue('state', 'not_required');
            others.update();
        }

        var chg = new GlideRecord('change_request');
        if (!chg.get(changeId)) return;
        var who = ap.getDisplayValue('approver') + ' (' + ap.getDisplayValue('x_312586_chgimp_group') + ')';
        if (decision === 'rejected') {
            chg.work_notes = '[Change Impact Agent] ' + who + ' rejected the impact approval for ' +
                ap.getValue('x_312586_chgimp_services') + '. The change stays in Authorize for the change manager to decide.';
            chg.update();
            return;
        }

        var st = this.status(changeId);
        var note = '[Change Impact Agent] ' + who + ' approved impact for ' + ap.getValue('x_312586_chgimp_services') + '.';
        if (st.pending === 0 && st.rejected === 0 && chg.getValue('state') === ChgImpConfig.CHG.AUTHORIZE &&
            chg.getValue('approval') === 'approved') {
            chg.setValue('state', ChgImpConfig.CHG.SCHEDULED);
            note += ' All impact approvals are in. Moving to Scheduled.';
        } else if (st.pending > 0) {
            note += ' ' + st.pending + ' impact approval(s) still pending.';
        }
        chg.work_notes = note;
        chg.update();
    },

    /**
     * Clears the app's still-pending impact approvals for a change, so they leave
     * approvers' queues. Decided rows are kept as the record of who decided.
     * The OOB engine does this for approvals on the change; ours sit on the
     * assessment, so it never sees them. Runs in every phase.
     * @returns {number} rows cleared
     */
    cancelPending: function (chg, reason) {
        var n = 0;
        var a = new GlideRecord('sysapproval_approver');
        a.addQuery('x_312586_chgimp_change', chg.getUniqueValue());
        a.addQuery('state', 'requested');
        a.query();
        while (a.next()) {
            a.setValue('state', 'not_required');
            a.comments = '[Change Impact Agent] No longer required: ' + reason;
            a.update();
            n++;
        }
        if (n) {
            chg.work_notes = '[Change Impact Agent] Withdrew ' + n + ' pending impact approval request(s): ' + reason;
            chg.update();
        }
        return n;
    },

    // ---------------------------------------------------------------- internals

    /** One approver row per active member. @returns {number} rows created */
    _requestGroup: function (chg, assessment, groupId, services) {
        var n = 0;
        var m = new GlideRecord('sys_user_grmember');
        m.addQuery('group', groupId);
        m.addQuery('user.active', true);
        m.query();
        while (m.next()) {
            var ap = new GlideRecord('sysapproval_approver');
            ap.initialize();
            ap.setValue('source_table', ChgImpConfig.T_ASSESSMENT);
            ap.setValue('document_id', assessment.getUniqueValue());
            ap.setValue('approver', m.getValue('user'));
            ap.setValue('state', 'requested');
            ap.setValue('x_312586_chgimp_group', groupId);
            ap.setValue('x_312586_chgimp_change', chg.getUniqueValue());
            ap.setValue('x_312586_chgimp_services', ChgImpConfig.truncate(services, 1000));
            var id = ap.insert();
            if (id) {
                gs.eventQueue(ChgImpApprovals.EVENT, ap, m.getValue('user'), chg.getValue('number'));
                n++;
            }
        }
        return n;
    },

    _groupName: function (groupId) {
        var g = new GlideRecord('sys_user_group');
        return g.get(groupId) ? g.getValue('name') : groupId;
    },

    type: 'ChgImpApprovals',
};
