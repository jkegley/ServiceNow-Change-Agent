import { ReferenceColumn, StringColumn, Table } from '@servicenow/sdk/core'

/**
 * Impact approvals are sysapproval_approver rows whose document is the change's
 * latest assessment (source_table / document_id), not the change. That keeps
 * them out of the change's approval rollup and the OOB Normal change flows,
 * which own CAB and technical approval and cancel any other approver on the
 * change when they finish. These scoped columns carry what the app needs:
 * which group a row stands for (first decision in the group wins) and which
 * change it gates.
 */
export const sysapproval_approver = Table({
    augments: 'sysapproval_approver',
    schema: {
        x_312586_chgimp_group: ReferenceColumn({
            label: 'Impact group',
            referenceTable: 'sys_user_group',
            readOnly: true,
        }),
        x_312586_chgimp_change: ReferenceColumn({
            label: 'Impacted change',
            referenceTable: 'change_request',
            readOnly: true,
        }),
        x_312586_chgimp_services: StringColumn({
            label: 'Impacted services',
            maxLength: 1000,
            readOnly: true,
        }),
    },
})
