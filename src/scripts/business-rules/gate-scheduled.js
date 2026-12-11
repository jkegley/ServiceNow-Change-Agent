(function executeRule(current, previous) {
    // Phase 2: the change waits in Authorize until every impacted-service group
    // approval is approved. ChgImpApprovals advances it when the last one lands.
    if (!x_312586_chgimp.ChgImpConfig.isRoutingEnabled()) return;
    if (x_312586_chgimp.ChgImpConfig.canBypassGates()) return;
    var st = new x_312586_chgimp.ChgImpApprovals().status(current.getUniqueValue());
    if (st.pending === 0 && st.rejected === 0) return;
    gs.addErrorMessage(st.rejected > 0
        ? 'An impacted service rejected this change. A change manager must decide before it can be scheduled.'
        : 'Waiting on ' + st.pending + ' impacted-service group approval(s) before scheduling.');
    current.setAbortAction(true);
})(current, previous);
