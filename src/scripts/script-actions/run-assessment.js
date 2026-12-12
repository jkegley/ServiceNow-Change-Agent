(function executeScript() {
    // event.instance = the queued x_312586_chgimp_assessment (fired by ChgImpEngine.queue).
    // processNow() is idempotent: anything no longer queued (superseded, already
    // picked up by the sweeper) returns without work.
    var id = event.instance + '';
    var result = new x_312586_chgimp.ChgImpEngine().processNow(id);
    gs.debug('[ChgImp] assessment ' + id + ': ' + result);
})();
