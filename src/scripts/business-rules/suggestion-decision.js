(function executeRule(current, previous) {
    // Stamp who decided, and require a reason for a dismissal (training signal).
    var st = current.getValue('state');
    if (st === 'dismissed' && !String(current.getValue('dismiss_reason') || '').trim()) {
        gs.addErrorMessage('Give a reason when dismissing a suggestion.');
        current.setAbortAction(true);
        return;
    }
    if (st === 'confirmed' || st === 'dismissed') {
        current.setValue('decided_by', gs.getUserID());
        current.setValue('decided_on', new GlideDateTime());
    }
})(current, previous);
