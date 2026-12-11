import '@servicenow/sdk/global'
import { Property } from '@servicenow/sdk/core'

// All tunables. Admin-only read/write. Values here are install defaults.

export const prop_phase = Property({
    $id: Now.ID['prop-phase'],
    name: 'x_312586_chgimp.phase',
    type: 'choicelist',
    value: '1',
    choices: ['1', '2'],
    description: '1 = advisory: assess, suggest, confirm, build relationships. 2 = also route group approvals and enforce the Authorize gates.',
    roles: { read: ['x_312586_chgimp.admin'], write: ['x_312586_chgimp.admin'] },
})

export const prop_llm_provider = Property({
    $id: Now.ID['prop-llm.provider'],
    name: 'x_312586_chgimp.llm.provider',
    type: 'choicelist',
    value: 'mock',
    choices: ['mock', 'anthropic'],
    description: 'LLM provider used by the "Assess Change Impact" action. mock = deterministic heuristic, no external call.',
    roles: { read: ['x_312586_chgimp.admin'], write: ['x_312586_chgimp.admin'] },
})

export const prop_llm_alias_name = Property({
    $id: Now.ID['prop-llm.alias_name'],
    name: 'x_312586_chgimp.llm.alias_name',
    type: 'string',
    value: 'Change Impact Agent - LLM',
    description: 'Name of the Connection & Credential alias holding the endpoint and API key.',
    roles: { read: ['x_312586_chgimp.admin'], write: ['x_312586_chgimp.admin'] },
})

export const prop_llm_model = Property({
    $id: Now.ID['prop-llm.model'],
    name: 'x_312586_chgimp.llm.model',
    type: 'string',
    value: 'claude-opus-5-5',
    description: 'Model id sent to the provider.',
    roles: { read: ['x_312586_chgimp.admin'], write: ['x_312586_chgimp.admin'] },
})

export const prop_llm_effort = Property({
    $id: Now.ID['prop-llm.effort'],
    name: 'x_312586_chgimp.llm.effort',
    type: 'choicelist',
    value: 'low',
    choices: ['low', 'medium', 'high'],
    description: 'Reasoning effort. Classification is a low-effort task; raise only if evals show a gain.',
    roles: { read: ['x_312586_chgimp.admin'], write: ['x_312586_chgimp.admin'] },
})

export const prop_llm_max_tokens = Property({
    $id: Now.ID['prop-llm.max_tokens'],
    name: 'x_312586_chgimp.llm.max_tokens',
    type: 'integer',
    value: '4000',
    description: 'Maximum output tokens per call.',
    roles: { read: ['x_312586_chgimp.admin'], write: ['x_312586_chgimp.admin'] },
})

export const prop_llm_timeout_seconds = Property({
    $id: Now.ID['prop-llm.timeout_seconds'],
    name: 'x_312586_chgimp.llm.timeout_seconds',
    type: 'integer',
    value: '60',
    description: 'HTTP timeout per attempt.',
    roles: { read: ['x_312586_chgimp.admin'], write: ['x_312586_chgimp.admin'] },
})

export const prop_llm_retries = Property({
    $id: Now.ID['prop-llm.retries'],
    name: 'x_312586_chgimp.llm.retries',
    type: 'integer',
    value: '1',
    description: 'Retries on timeout, 429 or 5xx.',
    roles: { read: ['x_312586_chgimp.admin'], write: ['x_312586_chgimp.admin'] },
})

export const prop_llm_api_version = Property({
    $id: Now.ID['prop-llm.api_version'],
    name: 'x_312586_chgimp.llm.api_version',
    type: 'string',
    value: '2026-10-21',
    description: 'anthropic-version header.',
    roles: { read: ['x_312586_chgimp.admin'], write: ['x_312586_chgimp.admin'] },
})

export const prop_llm_refusal_fallback = Property({
    $id: Now.ID['prop-llm.refusal_fallback'],
    name: 'x_312586_chgimp.llm.refusal_fallback',
    type: 'boolean',
    value: 'true',
    description: 'Ask the API to retry a declined request on a fallback model (server-side fallbacks).',
    roles: { read: ['x_312586_chgimp.admin'], write: ['x_312586_chgimp.admin'] },
})

export const prop_catalog_service_query = Property({
    $id: Now.ID['prop-catalog.service_query'],
    name: 'x_312586_chgimp.catalog.service_query',
    type: 'string',
    value: 'operational_status=1',
    description: 'Encoded query on cmdb_ci_service selecting the candidate services the agent may name. Narrow to application services in production.',
    roles: { read: ['x_312586_chgimp.admin'], write: ['x_312586_chgimp.admin'] },
})

export const prop_catalog_max_services = Property({
    $id: Now.ID['prop-catalog.max_services'],
    name: 'x_312586_chgimp.catalog.max_services',
    type: 'integer',
    value: '300',
    description: 'Upper bound on candidate services sent to the model. A truncated catalog is flagged on the catalog record.',
    roles: { read: ['x_312586_chgimp.admin'], write: ['x_312586_chgimp.admin'] },
})

export const prop_catalog_max_age_hours = Property({
    $id: Now.ID['prop-catalog.max_age_hours'],
    name: 'x_312586_chgimp.catalog.max_age_hours',
    type: 'integer',
    value: '36',
    description: 'Rebuild the catalog on demand when older than this.',
    roles: { read: ['x_312586_chgimp.admin'], write: ['x_312586_chgimp.admin'] },
})

export const prop_dependency_rel_types = Property({
    $id: Now.ID['prop-dependency_rel_types'],
    name: 'x_312586_chgimp.dependency_rel_types',
    type: 'string',
    value: 'Depends on::Used by',
    description: 'Comma-separated cmdb_rel_type names treated as service dependencies (first one is used for new relationships).',
    roles: { read: ['x_312586_chgimp.admin'], write: ['x_312586_chgimp.admin'] },
})

export const prop_tag_service_classes = Property({
    $id: Now.ID['prop-tag_service_classes'],
    name: 'x_312586_chgimp.tag_service_classes',
    type: 'string',
    value: 'cmdb_ci_service_by_tags',
    description: 'Service classes whose membership comes from AWS tags; primary services resolved through them are labelled aws_tag.',
    roles: { read: ['x_312586_chgimp.admin'], write: ['x_312586_chgimp.admin'] },
})

export const prop_ire_source = Property({
    $id: Now.ID['prop-ire.source'],
    name: 'x_312586_chgimp.ire.source',
    type: 'string',
    value: 'ServiceNow',
    description: 'discovery_source used for IRE relationship writes.',
    roles: { read: ['x_312586_chgimp.admin'], write: ['x_312586_chgimp.admin'] },
})

export const prop_queue_sweep_minutes = Property({
    $id: Now.ID['prop-queue.sweep_minutes'],
    name: 'x_312586_chgimp.queue.sweep_minutes',
    type: 'integer',
    value: '10',
    description: 'Assessments queued longer than this are processed by the sweeper job (safety net if the flow is inactive or failed).',
    roles: { read: ['x_312586_chgimp.admin'], write: ['x_312586_chgimp.admin'] },
})
export const prop_gate_bypass_role = Property({
    $id: Now.ID['prop-gate.bypass_role'],
    name: 'x_312586_chgimp.gate.bypass_role',
    type: 'string',
    value: 'change_manager',
    description: 'Users explicitly granted this role can move a change past the Authorize and Scheduled gates (escalation path).',
    roles: { read: ['x_312586_chgimp.admin'], write: ['x_312586_chgimp.admin'] },
})
