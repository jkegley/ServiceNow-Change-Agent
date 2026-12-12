import { ChoiceColumn, Table } from '@servicenow/sdk/core'

/**
 * The only customization on change_request: one scoped field asking the
 * submitter whether the change touches interfaces, shared data or another
 * team's process. Required on normal changes before Assess (change model transition condition);
 * the agent challenges the answer when the plan contradicts it.
 */
export const change_request = Table({
    augments: 'change_request',
    schema: {
        x_312586_chgimp_cross_team: ChoiceColumn({
            label: 'Touches another team?',
            dropdown: 'dropdown_with_none',
            choices: {
                yes: { label: 'Yes', sequence: 0 },
                no: { label: 'No', sequence: 1 },
                unsure: { label: 'Unsure', sequence: 2 },
            },
        }),
    },
})
