(function executeRule(current, previous) {
    var C = x_312586_chgimp.ChgImpConfig;
    var reason;
    if (current.getValue('active') === '0' || current.getValue('active') === 'false')
        reason = 'the change is ' + current.getDisplayValue('state') + '.';
    else if (previous.getValue('state') === C.CHG.AUTHORIZE &&
        [C.CHG.NEW, C.CHG.ASSESS].indexOf(current.getValue('state')) > -1)
        reason = 'the change went back to ' + current.getDisplayValue('state') + '; groups will be asked again when it returns to Authorize.';
    if (reason) new x_312586_chgimp.ChgImpApprovals().cancelPending(current, reason);
})(current, previous);
