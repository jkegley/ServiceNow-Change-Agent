if (!String(current.getValue('dismiss_reason') || '').trim()) {
    gs.addErrorMessage('Enter a Dismiss reason, then click Dismiss. Reasons are used to tune the agent.');
} else {
    current.setValue('state', 'dismissed');
    current.update();
}
action.setRedirectURL(current);
