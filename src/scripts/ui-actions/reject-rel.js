if (!String(current.getValue('decision_note') || '').trim()) {
    gs.addErrorMessage('Enter a Decision note explaining why this dependency is not real, then click Reject.');
} else {
    gs.addInfoMessage(new x_312586_chgimp.ChgImpRelationships().reject(current, current.getValue('decision_note')));
}
action.setRedirectURL(current);
