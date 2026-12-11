import { BooleanColumn, MultiLineTextColumn, StringColumn, Table } from '@servicenow/sdk/core'

/**
 * Versioned prompt records. Exactly one should be active; its version is
 * stamped on every assessment for audit and regression comparison.
 */
export const x_312586_chgimp_prompt = Table({
    name: 'x_312586_chgimp_prompt',
    label: 'Impact Prompt',
    display: 'version',
    audit: true,
    accessibleFrom: 'package_private',
    schema: {
        version: StringColumn({ label: 'Version', maxLength: 40, mandatory: true }),
        active: BooleanColumn({ label: 'Active', default: false }),
        system_prompt: MultiLineTextColumn({ label: 'System prompt', maxLength: 16000, mandatory: true }),
        notes: MultiLineTextColumn({ label: 'Change notes', maxLength: 4000 }),
    },
    index: [{ name: 'idx_chgimp_prompt_version', unique: true, element: 'version' }],
})
