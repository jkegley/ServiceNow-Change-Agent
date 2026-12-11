(function executeRule(current, previous) {
    // Normal changes must answer "Touches another team?" before Assess.
    // The answer is a signal the agent checks, not a gate on its own.
    var answer = current.getValue('x_312586_chgimp_cross_team');
    gs.info('[ChgImp] cross-team gate: ' + current.getValue('number') + ' answer="' + answer + '" ' +
        previous.getValue('state') + '->' + current.getValue('state'));
    if (answer) return;
    gs.addErrorMessage('Answer "Touches another team?" before requesting assessment.');
    current.setAbortAction(true);
})(current, previous);
