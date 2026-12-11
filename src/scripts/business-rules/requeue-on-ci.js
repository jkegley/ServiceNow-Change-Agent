(function executeRule(current, previous) {
    var chg = new GlideRecord('change_request');
    if (!chg.get(current.getValue('task'))) return;
    if (chg.getValue('type') !== 'normal' || chg.getValue('state') !== x_312586_chgimp.ChgImpConfig.CHG.ASSESS) return;
    new x_312586_chgimp.ChgImpEngine().queue(chg, 'plan_changed', false);
})(current, previous);
