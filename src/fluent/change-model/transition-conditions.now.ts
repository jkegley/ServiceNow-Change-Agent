import '@servicenow/sdk/global'
import { Record } from '@servicenow/sdk/core'

// Gates are additive conditions on the OOB Normal change model's transitions,
// not before-business-rules: the model's "Check State Transition" rule enforces
// them on every channel, the state progression shows them, and its error names
// the condition that failed, so the names below are written for requesters.
//
// Normal model transitions (OOB, stable sys_ids):
const NEW_TO_ASSESS = 'c05d0c01c343101035ae3f52c1d3ae93'
const ASSESS_TO_AUTHORIZE = '0cae0441c343101035ae3f52c1d3ae8d'
const AUTHORIZE_TO_SCHEDULED = 'cc1f4841c343101035ae3f52c1d3ae4f'

// sttrm_condition_type
const TYPE_CONDITION = '325636985303101034d1ddeeff7b12ed' // Transition Condition
const TYPE_SCRIPT = 'eb8676985303101034d1ddeeff7b1291' // Transition Script

export const condCrossTeamAnswered = Record({
    $id: Now.ID['tc-cross-team-answered'],
    table: 'sttrm_transition_condition',
    data: {
        name: '"Touches another team?" is answered',
        sttrm_state_transition: NEW_TO_ASSESS,
        condition_type: TYPE_CONDITION,
        condition: 'x_312586_chgimp_cross_teamISNOTEMPTY^EQ',
        order: 200,
        active: true,
    },
})

export const condImpactDecided = Record({
    $id: Now.ID['tc-impact-decided'],
    table: 'sttrm_transition_condition',
    data: {
        name: 'Impacted service suggestions decided and plan detailed enough (Change Impact)',
        sttrm_state_transition: ASSESS_TO_AUTHORIZE,
        condition_type: TYPE_SCRIPT,
        condition_script: `(function (current) {
    return new x_312586_chgimp.ChgImpGates().canAuthorize(current);
})(current);`,
        order: 200,
        active: true,
    },
})

export const condImpactApproved = Record({
    $id: Now.ID['tc-impact-approved'],
    table: 'sttrm_transition_condition',
    data: {
        name: 'Impacted service groups approved (Change Impact)',
        sttrm_state_transition: AUTHORIZE_TO_SCHEDULED,
        condition_type: TYPE_SCRIPT,
        condition_script: `(function (current) {
    return new x_312586_chgimp.ChgImpGates().canSchedule(current);
})(current);`,
        order: 200,
        active: true,
    },
})
