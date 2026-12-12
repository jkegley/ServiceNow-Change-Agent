import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'

// ---------------------------------------------------------------- change_request

export const brRequireCrossTeam = BusinessRule({
    $id: Now.ID['br-require-cross-team'],
    name: 'ChgImp - Require cross-team answer',
    table: 'change_request',
    when: 'before',
    action: ['update'],
    order: 50,
    filterCondition: 'type=normal^stateCHANGESTO-4',
    active: false, // superseded by change-model transition conditions (src/fluent/change-model)
    script: Now.include('../../scripts/business-rules/require-cross-team.js'),
    description: 'Normal changes must answer "Touches another team?" before entering Assess.',
})

export const brQueueOnAssess = BusinessRule({
    $id: Now.ID['br-queue-on-assess'],
    name: 'ChgImp - Queue on Assess',
    table: 'change_request',
    when: 'after',
    action: ['update'],
    order: 200,
    filterCondition: 'type=normal^stateCHANGESTO-4',
    script: Now.include('../../scripts/business-rules/queue-on-assess.js'),
    description: 'Queues an impact assessment when a normal change enters Assess. The assess flow picks it up in the background.',
})

export const brRequeueOnEdit = BusinessRule({
    $id: Now.ID['br-requeue-on-edit'],
    name: 'ChgImp - Requeue on plan edit',
    table: 'change_request',
    when: 'after',
    action: ['update'],
    order: 210,
    filterCondition: 'type=normal^state=-4',
    condition: '!current.state.changes()',
    script: Now.include('../../scripts/business-rules/requeue-on-edit.js'),
    description: 'Edits to description, plans, CI, service or the cross-team answer while in Assess mark the assessment stale and queue a new one.',
})

export const brGateAuthorize = BusinessRule({
    $id: Now.ID['br-gate-authorize'],
    name: 'ChgImp - Gate Authorize',
    table: 'change_request',
    when: 'before',
    action: ['update'],
    order: 60,
    filterCondition: 'type=normal^stateCHANGESTO-3',
    active: false, // superseded by change-model transition conditions (src/fluent/change-model)
    script: Now.include('../../scripts/business-rules/gate-authorize.js'),
    description: 'Phase 2: blocks Authorize while suggestions await owner decision or the plan was judged insufficient. Never blocks on AI errors.',
})

export const brRequestApprovals = BusinessRule({
    $id: Now.ID['br-request-approvals'],
    name: 'ChgImp - Request impact approvals',
    table: 'change_request',
    when: 'after',
    action: ['update'],
    order: 220,
    filterCondition: 'type=normal^stateCHANGESTO-3',
    script: Now.include('../../scripts/business-rules/request-approvals.js'),
    description: 'Phase 2: adds one group approval per confirmed or auto-routed impacted service.',
})

export const brGateScheduled = BusinessRule({
    $id: Now.ID['br-gate-scheduled'],
    name: 'ChgImp - Gate Scheduled',
    table: 'change_request',
    when: 'before',
    action: ['update'],
    order: 60,
    filterCondition: 'type=normal^stateCHANGESFROM-3^stateCHANGESTO-2',
    active: false, // superseded by change-model transition conditions (src/fluent/change-model)
    script: Now.include('../../scripts/business-rules/gate-scheduled.js'),
    description: 'Phase 2: holds the change in Authorize until impacted-service group approvals are approved.',
})

export const brWithdrawImpactApprovals = BusinessRule({
    $id: Now.ID['br-withdraw-impact-approvals'],
    name: 'ChgImp - Withdraw impact approvals',
    table: 'change_request',
    when: 'after',
    action: ['update'],
    order: 230,
    filterCondition: 'activeCHANGESTOfalse^NQstateCHANGESFROM-3^stateIN-5,-4',
    script: Now.include('../../scripts/business-rules/withdraw-impact-approvals.js'),
    description: 'Cancelled or closed change, or back from Authorize to New/Assess: pending impact approvals become No longer required.',
})

// ---------------------------------------------------------------- task_ci

export const brRequeueOnCi = BusinessRule({
    $id: Now.ID['br-requeue-on-ci'],
    name: 'ChgImp - Requeue on CI change',
    table: 'task_ci',
    when: 'after',
    action: ['insert', 'delete'],
    order: 200,
    script: Now.include('../../scripts/business-rules/requeue-on-ci.js'),
    description: 'Affected CI added or removed on a normal change in Assess: re-assess.',
})

// ---------------------------------------------------------------- suggestions

export const brSuggestionDecision = BusinessRule({
    $id: Now.ID['br-suggestion-decision'],
    name: 'ChgImp - Stamp suggestion decision',
    table: 'x_312586_chgimp_suggestion',
    when: 'before',
    action: ['update'],
    order: 100,
    filterCondition: 'stateVALCHANGES',
    script: Now.include('../../scripts/business-rules/suggestion-decision.js'),
    description: 'Records who decided and when; a dismissal needs a reason.',
})

export const brSuggestionAfterDecision = BusinessRule({
    $id: Now.ID['br-suggestion-after-decision'],
    name: 'ChgImp - Act on suggestion decision',
    table: 'x_312586_chgimp_suggestion',
    when: 'after',
    action: ['update'],
    order: 200,
    filterCondition: 'stateVALCHANGES^stateINconfirmed,dismissed',
    script: Now.include('../../scripts/business-rules/suggestion-after-decision.js'),
    description: 'Confirmed: relationship candidate and (phase 2) approval. Posts a work note on the change.',
})

// ---------------------------------------------------------------- approvals

export const brGroupApprovalDecided = BusinessRule({
    $id: Now.ID['br-group-approval-decided'],
    name: 'ChgImp - Impact approval decided',
    table: 'sysapproval_group',
    when: 'after',
    action: ['update'],
    order: 200,
    filterCondition: 'approvalVALCHANGES^approvalINapproved,rejected',
    active: false, // superseded by brImpactApproverDecided (approvals moved off the change)
    script: Now.include('../../scripts/business-rules/group-approval-decided.js'),
    description: 'Phase 2: advances the change to Scheduled when all of the app\'s group approvals are approved; notes rejections.',
})

export const brImpactApproverDecided = BusinessRule({
    $id: Now.ID['br-impact-approver-decided'],
    name: 'ChgImp - Impact approver decided',
    table: 'sysapproval_approver',
    when: 'after',
    action: ['update'],
    order: 200,
    filterCondition: 'x_312586_chgimp_changeISNOTEMPTY^stateVALCHANGES^stateINapproved,rejected',
    script: Now.include('../../scripts/business-rules/impact-approver-decided.js'),
    description: 'Phase 2: first decision in an impacted group settles it; advances the change to Scheduled when every group has approved.',
})
