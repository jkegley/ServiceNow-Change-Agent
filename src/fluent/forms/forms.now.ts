import '@servicenow/sdk/global'
import { AnnotationType, Form, Record, default_view } from '@servicenow/sdk/core'

export const suggestionForm = Form({
    table: 'x_312586_chgimp_suggestion',
    view: default_view,
    sections: [
        {
            caption: 'Impact suggestion',
            content: [
                {
                    layout: 'one-column',
                    elements: [
                        {
                            type: 'annotation',
                            annotationId: Now.ID['ann-suggestion-help'],
                            text: 'The Change Impact Agent thinks this change may affect the service below. Confirm if it does: its support group will be asked to approve. If it does not, enter a reason and Dismiss.',
                            isPlainText: true,
                            annotationType: AnnotationType.Info_Box_Blue,
                        },
                    ],
                },
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'change', type: 'table_field' },
                        { field: 'impacted_service', type: 'table_field' },
                        { field: 'support_group', type: 'table_field' },
                        { field: 'dependency_type', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'state', type: 'table_field' },
                        { field: 'source', type: 'table_field' },
                        { field: 'decided_by', type: 'table_field' },
                        { field: 'decided_on', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'evidence', type: 'table_field' },
                        { field: 'dismiss_reason', type: 'table_field' },
                    ],
                },
            ],
        },
        {
            caption: 'Trace',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [{ field: 'assessment', type: 'table_field' }],
                    rightElements: [{ field: 'rel_candidate', type: 'table_field' }],
                },
            ],
        },
    ],
})

export const assessmentForm = Form({
    table: 'x_312586_chgimp_assessment',
    view: default_view,
    sections: [
        {
            caption: 'Assessment',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'number', type: 'table_field' },
                        { field: 'change', type: 'table_field' },
                        { field: 'state', type: 'table_field' },
                        { field: 'classification', type: 'table_field' },
                        { field: 'confidence', type: 'table_field' },
                        { field: 'routing', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'primary_service', type: 'table_field' },
                        { field: 'primary_service_source', type: 'table_field' },
                        { field: 'submitter_contradicted', type: 'table_field' },
                        { field: 'trigger_reason', type: 'table_field' },
                        { field: 'force', type: 'table_field' },
                        { field: 'reused_from', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'rationale', type: 'table_field' },
                        { field: 'plan_flags', type: 'table_field' },
                        { field: 'error_message', type: 'table_field' },
                    ],
                },
            ],
        },
        {
            caption: 'Audit',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'provider', type: 'table_field' },
                        { field: 'model', type: 'table_field' },
                        { field: 'prompt_version', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'duration_ms', type: 'table_field' },
                        { field: 'input_hash', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'request_payload', type: 'table_field' },
                        { field: 'raw_response', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})

export const candidateForm = Form({
    table: 'x_312586_chgimp_rel_candidate',
    view: default_view,
    sections: [
        {
            caption: 'Relationship to validate',
            content: [
                {
                    layout: 'one-column',
                    elements: [
                        {
                            type: 'annotation',
                            annotationId: Now.ID['ann-candidate-help'],
                            text: 'Owners confirmed on real changes that the parent service depends on the child service. If that is true, Validate and it is written to the CMDB; future changes to the child service will route to your team automatically.',
                            isPlainText: true,
                            annotationType: AnnotationType.Info_Box_Blue,
                        },
                    ],
                },
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'parent_service', type: 'table_field' },
                        { field: 'child_service', type: 'table_field' },
                        { field: 'rel_type', type: 'table_field' },
                        { field: 'occurrences', type: 'table_field' },
                        { field: 'last_confirmed', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'state', type: 'table_field' },
                        { field: 'validator', type: 'table_field' },
                        { field: 'decided_by', type: 'table_field' },
                        { field: 'validated_on', type: 'table_field' },
                        { field: 'last_notified', type: 'table_field' },
                        { field: 'cmdb_relationship', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'origin_changes', type: 'table_field' },
                        { field: 'decision_note', type: 'table_field' },
                        { field: 'error_message', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})

export const promptForm = Form({
    table: 'x_312586_chgimp_prompt',
    view: default_view,
    sections: [
        {
            caption: 'Prompt',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [{ field: 'version', type: 'table_field' }],
                    rightElements: [{ field: 'active', type: 'table_field' }],
                },
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'system_prompt', type: 'table_field' },
                        { field: 'notes', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})

export const catalogForm = Form({
    table: 'x_312586_chgimp_svc_catalog',
    view: default_view,
    sections: [
        {
            caption: 'Candidate service catalog',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'name', type: 'table_field' },
                        { field: 'built_on', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'service_count', type: 'table_field' },
                        { field: 'query_used', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'truncated', type: 'table_field' },
                        { field: 'payload', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})

// Related lists on the baseline change form: new entries in the existing OOB
// container (Change Request - Default view), not a modified layout.
const CHANGE_RL = '4caebd7cb7330010dff9fa13ee11a9e9'

export const changeRlSuggestions = Record({
    $id: Now.ID['rl-change-suggestions'],
    table: 'sys_ui_related_list_entry',
    data: { list_id: CHANGE_RL, related_list: 'x_312586_chgimp_suggestion.change', position: 11 },
})

export const changeRlAssessments = Record({
    $id: Now.ID['rl-change-assessments'],
    table: 'sys_ui_related_list_entry',
    data: { list_id: CHANGE_RL, related_list: 'x_312586_chgimp_assessment.change', position: 12 },
})

export const changeRlImpactApprovals = Record({
    $id: Now.ID['rl-change-impact-approvals'],
    table: 'sys_ui_related_list_entry',
    data: { list_id: CHANGE_RL, related_list: 'sysapproval_approver.x_312586_chgimp_change', position: 13 },
})

// Assessment -> its suggestions
export const assessmentRl = Record({
    $id: Now.ID['rl-assessment'],
    table: 'sys_ui_related_list',
    data: { name: 'x_312586_chgimp_assessment', view: default_view },
})
export const assessmentRlSuggestions = Record({
    $id: Now.ID['rl-assessment-suggestions'],
    table: 'sys_ui_related_list_entry',
    data: { list_id: assessmentRl, related_list: 'x_312586_chgimp_suggestion.assessment', position: 0 },
})
