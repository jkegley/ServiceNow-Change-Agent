import '@servicenow/sdk/global'
import { UiAction } from '@servicenow/sdk/core'

export const uaReassess = UiAction({
    $id: Now.ID['ua-reassess'],
    table: 'change_request',
    name: 'Re-assess impact',
    actionName: 'x_312586_chgimp_reassess',
    hint: 'Run the Change Impact Agent again on the current plan',
    showUpdate: true,
    condition: "current.getValue('type') == 'normal' && ['-5','-4','-3'].indexOf(current.getValue('state')) > -1",
    form: { showButton: false, showLink: true },
    roles: ['x_312586_chgimp.user'],
    script: Now.include('../../scripts/ui-actions/reassess.js'),
    order: 500,
})

export const uaConfirm = UiAction({
    $id: Now.ID['ua-confirm'],
    table: 'x_312586_chgimp_suggestion',
    name: 'Confirm impact',
    actionName: 'x_312586_chgimp_confirm',
    hint: 'Yes, this change affects this service',
    showUpdate: true,
    condition: "(current.getValue('state') == 'suggested' || current.getValue('state') == 'dismissed') && current.canWrite()",
    form: { showButton: true, style: 'primary' },
    roles: ['x_312586_chgimp.user'],
    script: Now.include('../../scripts/ui-actions/confirm.js'),
    order: 100,
})

export const uaDismiss = UiAction({
    $id: Now.ID['ua-dismiss'],
    table: 'x_312586_chgimp_suggestion',
    name: 'Dismiss',
    actionName: 'x_312586_chgimp_dismiss',
    hint: 'No impact on this service. Enter a reason first.',
    showUpdate: true,
    condition: "current.getValue('state') == 'suggested' && current.canWrite()",
    form: { showButton: true },
    roles: ['x_312586_chgimp.user'],
    script: Now.include('../../scripts/ui-actions/dismiss.js'),
    order: 110,
})

export const uaValidateRel = UiAction({
    $id: Now.ID['ua-validate-rel'],
    table: 'x_312586_chgimp_rel_candidate',
    name: 'Validate',
    actionName: 'x_312586_chgimp_validate',
    hint: 'This dependency is real: write it to the CMDB',
    showUpdate: true,
    condition: "current.getValue('state') == 'pending_validation' && current.canWrite()",
    form: { showButton: true, style: 'primary' },
    script: Now.include('../../scripts/ui-actions/validate-rel.js'),
    order: 100,
})

export const uaRejectRel = UiAction({
    $id: Now.ID['ua-reject-rel'],
    table: 'x_312586_chgimp_rel_candidate',
    name: 'Reject',
    actionName: 'x_312586_chgimp_reject',
    hint: 'Not a real dependency. Enter a decision note first.',
    showUpdate: true,
    condition: "current.getValue('state') == 'pending_validation' && current.canWrite()",
    form: { showButton: true },
    script: Now.include('../../scripts/ui-actions/reject-rel.js'),
    order: 110,
})
