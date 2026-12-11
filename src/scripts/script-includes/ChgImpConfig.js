/**
 * Change Impact Agent - configuration and shared constants.
 * All tunables are system properties under x_312586_chgimp.* so admins can
 * change behaviour without code changes.
 */
var ChgImpConfig = Class.create();

ChgImpConfig.SCOPE = 'x_312586_chgimp';
ChgImpConfig.T_ASSESSMENT = 'x_312586_chgimp_assessment';
ChgImpConfig.T_SUGGESTION = 'x_312586_chgimp_suggestion';
ChgImpConfig.T_CANDIDATE = 'x_312586_chgimp_rel_candidate';
ChgImpConfig.T_PROMPT = 'x_312586_chgimp_prompt';
ChgImpConfig.T_CATALOG = 'x_312586_chgimp_svc_catalog';
ChgImpConfig.F_CROSS_TEAM = 'x_312586_chgimp_cross_team';

/** change_request state values (OOB change models). */
ChgImpConfig.CHG = {
    NEW: '-5',
    ASSESS: '-4',
    AUTHORIZE: '-3',
    SCHEDULED: '-2',
    IMPLEMENT: '-1',
    REVIEW: '0',
    CLOSED: '3',
    CANCELED: '4',
};

/** Change fields whose edits while in Assess make the current assessment stale. */
ChgImpConfig.WATCHED_FIELDS = [
    'short_description',
    'description',
    'implementation_plan',
    'backout_plan',
    'test_plan',
    'cmdb_ci',
    'business_service',
    'x_312586_chgimp_cross_team',
];

ChgImpConfig.get = function (name, dflt) {
    var v = gs.getProperty(ChgImpConfig.SCOPE + '.' + name, dflt);
    return v === null || v === undefined ? dflt : String(v);
};

ChgImpConfig.getInt = function (name, dflt) {
    var n = parseInt(ChgImpConfig.get(name, String(dflt)), 10);
    return isNaN(n) ? dflt : n;
};

ChgImpConfig.getBool = function (name, dflt) {
    return ChgImpConfig.get(name, dflt ? 'true' : 'false') === 'true';
};

ChgImpConfig.getList = function (name, dflt) {
    return ChgImpConfig.get(name, dflt)
        .split(',')
        .map(function (s) {
            return s.trim();
        })
        .filter(function (s) {
            return s.length > 0;
        });
};

/** 1 = advisory (no routing), 2 = routing (approvals + gates). */
ChgImpConfig.phase = function () {
    return ChgImpConfig.getInt('phase', 1);
};

ChgImpConfig.isRoutingEnabled = function () {
    return ChgImpConfig.phase() >= 2;
};

/** Normal changes are the only ones in scope. */
ChgImpConfig.isInScope = function (changeGr) {
    return changeGr && String(changeGr.getValue('type')) === 'normal';
};

/**
 * Change managers can move a change past the app's gates (escalation path).
 * Checked against an explicit role grant so admin's implicit roles do not
 * silently bypass the control.
 */
ChgImpConfig.canBypassGates = function () {
    var role = ChgImpConfig.get('gate.bypass_role', 'change_manager');
    var r = new GlideRecord('sys_user_has_role');
    r.addQuery('user', gs.getUserID());
    r.addQuery('role.name', role);
    r.addQuery('state', 'active');
    r.setLimit(1);
    r.query();
    return r.hasNext();
};

ChgImpConfig.nowUtc = function () {
    return new GlideDateTime();
};

ChgImpConfig.truncate = function (s, max) {
    s = s === null || s === undefined ? '' : String(s);
    return s.length > max ? s.substring(0, max - 3) + '...' : s;
};

ChgImpConfig.prototype = {
    initialize: function () {},
    type: 'ChgImpConfig',
};
