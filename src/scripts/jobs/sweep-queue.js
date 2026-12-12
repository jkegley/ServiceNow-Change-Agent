// Safety net: if an assess event was lost or a run died, nothing waits forever.
(function () {
    var C = x_312586_chgimp.ChgImpConfig;
    var engine = new x_312586_chgimp.ChgImpEngine();
    var cutoff = new GlideDateTime();
    cutoff.addSeconds(-60 * C.getInt('queue.sweep_minutes', 10));

    // Stuck mid-run for 3x the window: mark error so the change falls back to CAB.
    var stuckCutoff = new GlideDateTime();
    stuckCutoff.addSeconds(-180 * C.getInt('queue.sweep_minutes', 10));
    var stuck = new GlideRecord(C.T_ASSESSMENT);
    stuck.addQuery('state', 'processing');
    stuck.addQuery('sys_updated_on', '<', stuckCutoff);
    stuck.query();
    while (stuck.next()) {
        stuck.setValue('state', 'error');
        stuck.setValue('routing', 'fallback_cab');
        stuck.setValue('error_message', 'Run did not finish; marked failed by the sweeper.');
        stuck.update();
    }

    var q = new GlideRecord(C.T_ASSESSMENT);
    q.addQuery('state', 'queued');
    q.addQuery('sys_created_on', '<', cutoff);
    q.orderBy('sys_created_on');
    q.setLimit(10);
    q.query();
    var n = 0;
    while (q.next()) {
        engine.processNow(q.getUniqueValue());
        n++;
    }
    if (n) gs.warn('[ChgImp] Sweeper processed ' + n + ' queued assessment(s). Check the event queue and the "ChgImp - Run impact assessment" script action.');
})();
