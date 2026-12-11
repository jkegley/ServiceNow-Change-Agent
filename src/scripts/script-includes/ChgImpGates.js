/**
 * Change Impact Agent: state-gate checks for the Normal change model.
 *
 * Called from sttrm_transition_condition scripts (Assess -> Authorize,
 * Authorize -> Scheduled). The change model's own "Check State Transition"
 * rule enforces them on every channel (form, REST, flows) and names the failed
 * condition in its error, so these methods only return true/false: no UI
 * messages, no writes. The platform evaluates them often (state progression
 * bar, UI action visibility), so each is one or two aggregate queries.
 *
 * Public so the change model can call it from global scope.
 */
var ChgImpGates = Class.create();

ChgImpGates.prototype = {
    initialize: function () {},

    /** Phase 2: no undecided suggestions, and the plan was not judged too thin. */
    canAuthorize: function (chg) {
        if (!this._gated(chg)) return true;
        var engine = new ChgImpEngine();
        var id = chg.getUniqueValue();
        if (engine.countSuggestions(id, 'suggested') > 0) return false;
        var latest = engine.latestFor(id);
        return !(latest && latest.getValue('state') === 'complete' &&
            latest.getValue('routing') === 'return_to_owner');
    },

    /** Phase 2: every impacted-service group approval is approved. */
    canSchedule: function (chg) {
        if (!this._gated(chg)) return true;
        var st = new ChgImpApprovals().status(chg.getUniqueValue());
        return st.pending === 0 && st.rejected === 0;
    },

    _gated: function (chg) {
        return ChgImpConfig.isRoutingEnabled() &&
            ChgImpConfig.isInScope(chg) &&
            !ChgImpConfig.canBypassGates();
    },

    type: 'ChgImpGates',
};
