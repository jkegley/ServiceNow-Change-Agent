(function executeRule(current, previous) {
    // Normal changes must answer "Touches another team?" before Assess.
    // The answer is a signal the agent checks, not a gate on its own.
    if (current.getValue('x_312586_chgimp_cross_team')) return;
    gs.addErrorMessage(gs.getMessage('Answer "Touches another team?" before requesting assessment.'));
    current.setAbortAction(true);
})(current, previous);
