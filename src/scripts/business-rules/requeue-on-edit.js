(function executeRule(current, previous) {
    // An edit to what the agent read makes the current assessment stale.
    var fields = x_312586_chgimp.ChgImpConfig.WATCHED_FIELDS;
    for (var i = 0; i < fields.length; i++) {
        if (current[fields[i]].changes()) {
            new x_312586_chgimp.ChgImpEngine().queue(current, 'plan_changed', false);
            return;
        }
    }
})(current, previous);
