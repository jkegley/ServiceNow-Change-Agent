(function executeRule(current, previous) {
    // Phase 2: hold the change in Assess while owners still have suggestions to
    // decide, or the agent says the plan is too thin. Never block on an AI error
    // or while an assessment is still running.
    var C = x_312586_chgimp.ChgImpConfig;
    if (!C.isRoutingEnabled()) return;
    if (x_312586_chgimp.ChgImpConfig.canBypassGates()) return;

    var engine = new x_312586_chgimp.ChgImpEngine();
    var changeId = current.getUniqueValue();
    var reasons = [];

    var pending = engine.countSuggestions(changeId, 'suggested');
    if (pending > 0)
        reasons.push(pending + ' impacted service suggestion(s) need confirming or dismissing (Impact Suggestions related list).');

    var latest = engine.latestFor(changeId);
    if (latest && latest.getValue('state') === 'complete' && latest.getValue('routing') === 'return_to_owner')
        reasons.push('The impact assessment found the plan too thin to judge (' + latest.getValue('rationale') +
            '). Add detail to the implementation plan; it will be re-assessed automatically.');

    if (!reasons.length) return;
    gs.addErrorMessage('Cannot move to Authorize yet: ' + reasons.join(' '));
    current.setAbortAction(true);
})(current, previous);
