(function executeRule(current, previous) {
    var st = current.getValue('state');
    var chg = current.change.getRefRecord();
    if (!chg || !chg.isValidRecord()) return;

    if (st === 'confirmed') {
        var candId = new x_312586_chgimp.ChgImpRelationships().upsertFromSuggestion(current);
        if (candId) {
            // After rule: link back on a fresh record, without re-running decision rules.
            var s = new GlideRecord(current.getTableName());
            if (s.get(current.getUniqueValue())) {
                s.setValue('rel_candidate', candId);
                s.setWorkflow(false);
                s.update();
            }
        }
    }

    chg.work_notes = '[Change Impact Agent] ' + gs.getUserDisplayName() + ' ' + st + ' impact on ' +
        current.getDisplayValue('impacted_service') +
        (st === 'dismissed' ? ': ' + current.getValue('dismiss_reason') : '.');
    chg.update();

    var C = x_312586_chgimp.ChgImpConfig;
    if (!C.isRoutingEnabled()) return;
    // Late confirmation while already in Authorize: add the approval now.
    if (chg.getValue('state') === C.CHG.AUTHORIZE) new x_312586_chgimp.ChgImpApprovals().ensureApprovals(chg);
    // Last open suggestion decided while the change was held in Assess with its
    // technical approval done: release it to Authorize.
    if (chg.getValue('state') === C.CHG.ASSESS && chg.getValue('approval') === 'approved' &&
        new x_312586_chgimp.ChgImpEngine().countSuggestions(chg.getUniqueValue(), 'suggested') === 0) {
        chg.setValue('state', C.CHG.AUTHORIZE);
        chg.update();
    }
})(current, previous);
