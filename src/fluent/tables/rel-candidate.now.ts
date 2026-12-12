import {
    ChoiceColumn,
    DateTimeColumn,
    IntegerColumn,
    ListColumn,
    ReferenceColumn,
    StringColumn,
    Table,
} from '@servicenow/sdk/core'

/**
 * One record per service pair + relationship type, deduplicated.
 * parent_service depends on child_service ("Depends on::Used by"):
 * a confirmed impact of a change on child_service onto parent_service.
 * The validator is the owner of the parent (dependent) service.
 */
export const x_312586_chgimp_rel_candidate = Table({
    name: 'x_312586_chgimp_rel_candidate',
    label: 'Relationship Candidate',
    audit: true,
    allowWebServiceAccess: true,
    accessibleFrom: 'package_private',
    schema: {
        parent_service: ReferenceColumn({ readOnly: true,
            label: 'Parent service (depends on)',
            referenceTable: 'cmdb_ci_service',
            mandatory: true,
        }),
        child_service: ReferenceColumn({ readOnly: true,
            label: 'Child service (used by)',
            referenceTable: 'cmdb_ci_service',
            mandatory: true,
        }),
        rel_type: ReferenceColumn({ readOnly: true,
            label: 'Relationship type',
            referenceTable: 'cmdb_rel_type',
            mandatory: true,
        }),
        occurrences: IntegerColumn({ readOnly: true, label: 'Occurrences', default: '1' }),
        origin_changes: ListColumn({ readOnly: true, label: 'Origin changes', referenceTable: 'change_request' }),
        state: ChoiceColumn({ readOnly: true,
            label: 'State',
            default: 'pending_validation',
            dropdown: 'dropdown_without_none',
            choices: {
                pending_validation: { label: 'Pending validation', sequence: 0 },
                validated: { label: 'Validated', sequence: 1 },
                rejected: { label: 'Rejected', sequence: 2 },
                created: { label: 'Created in CMDB', sequence: 3 },
            },
        }),
        validator: ReferenceColumn({ readOnly: true, label: 'Validator', referenceTable: 'sys_user' }),
        validated_on: DateTimeColumn({ readOnly: true, label: 'Decided on' }),
        // Validation writes to the CMDB, so the decision must be attributable.
        decided_by: ReferenceColumn({ readOnly: true, label: 'Decided by', referenceTable: 'sys_user' }),
        decision_note: StringColumn({ label: 'Decision note', maxLength: 1000 }),
        last_confirmed: DateTimeColumn({ readOnly: true, label: 'Last confirmed' }),
        last_notified: DateTimeColumn({ readOnly: true, label: 'Last digest sent' }),
        cmdb_relationship: ReferenceColumn({ readOnly: true, label: 'CMDB relationship', referenceTable: 'cmdb_rel_ci' }),
        error_message: StringColumn({ readOnly: true, label: 'Error', maxLength: 1000 }),
    },
    index: [
        {
            name: 'idx_chgimp_relcand_pair',
            unique: true,
            element: ['parent_service', 'child_service', 'rel_type'],
        },
        { name: 'idx_chgimp_relcand_validator', unique: false, element: 'validator' },
    ],
})
