import '@servicenow/sdk/global'
import { Acl } from '@servicenow/sdk/core'

// Server-side writes (flow runs as system, BRs, jobs) bypass ACLs; these govern people.
const USER = 'x_312586_chgimp.user'
const ADMIN = 'x_312586_chgimp.admin'

const followChangeRead = `answer = (function () {
    var c = current.change.getRefRecord();
    return c.isValidRecord() && c.canRead();
})();`

// ---------------------------------------------------------------- assessment
export const aclAssessmentRead = Acl({
    $id: Now.ID['acl-assessment-read'], type: 'record', table: 'x_312586_chgimp_assessment', operation: 'read',
    roles: [USER], script: followChangeRead,
    description: 'Readers of the change can read its assessments.',
})
export const aclAssessmentApproverRead = Acl({
    $id: Now.ID['acl-assessment-approver-read'], type: 'record', table: 'x_312586_chgimp_assessment', operation: 'read',
    script: `answer = (function () {
    var a = new GlideRecord('sysapproval_approver');
    a.addQuery('document_id', current.getUniqueValue());
    a.addQuery('approver', gs.getUserID());
    a.setLimit(1);
    a.query();
    return a.hasNext();
})();`,
    description: 'Impact approvers can read the assessment they are asked to approve, without the app role.',
})
export const aclAssessmentWrite = Acl({
    $id: Now.ID['acl-assessment-write'], type: 'record', table: 'x_312586_chgimp_assessment', operation: 'write', roles: [ADMIN],
})
export const aclAssessmentCreate = Acl({
    $id: Now.ID['acl-assessment-create'], type: 'record', table: 'x_312586_chgimp_assessment', operation: 'create', roles: [ADMIN],
})
export const aclAssessmentDelete = Acl({
    $id: Now.ID['acl-assessment-delete'], type: 'record', table: 'x_312586_chgimp_assessment', operation: 'delete', roles: [ADMIN],
})
export const aclAssessmentRawRead = Acl({
    $id: Now.ID['acl-assessment-raw-read'], type: 'record', table: 'x_312586_chgimp_assessment', field: 'raw_response',
    operation: 'read', roles: [ADMIN], description: 'Raw model output is admin-only.',
})
export const aclAssessmentPayloadRead = Acl({
    $id: Now.ID['acl-assessment-payload-read'], type: 'record', table: 'x_312586_chgimp_assessment', field: 'request_payload',
    operation: 'read', roles: [ADMIN], description: 'Request payload is admin-only.',
})

// ---------------------------------------------------------------- suggestion
export const aclSuggestionRead = Acl({
    $id: Now.ID['acl-suggestion-read'], type: 'record', table: 'x_312586_chgimp_suggestion', operation: 'read',
    roles: [USER], script: followChangeRead,
    description: 'Readers of the change can read its suggestions.',
})
export const aclSuggestionWrite = Acl({
    $id: Now.ID['acl-suggestion-write'], type: 'record', table: 'x_312586_chgimp_suggestion', operation: 'write',
    roles: [USER],
    script: `answer = (function () {
    var c = current.change.getRefRecord();
    return c.isValidRecord() && c.canWrite();
})();`,
    description: 'People who can edit the change confirm or dismiss its suggestions. All other columns are read-only in the dictionary.',
})
export const aclSuggestionCreate = Acl({
    $id: Now.ID['acl-suggestion-create'], type: 'record', table: 'x_312586_chgimp_suggestion', operation: 'create', roles: [ADMIN],
})
export const aclSuggestionDelete = Acl({
    $id: Now.ID['acl-suggestion-delete'], type: 'record', table: 'x_312586_chgimp_suggestion', operation: 'delete', roles: [ADMIN],
})

// ---------------------------------------------------------------- relationship candidate
export const aclCandidateRead = Acl({
    $id: Now.ID['acl-candidate-read'], type: 'record', table: 'x_312586_chgimp_rel_candidate', operation: 'read', roles: [USER],
})
export const aclCandidateWrite = Acl({
    $id: Now.ID['acl-candidate-write'], type: 'record', table: 'x_312586_chgimp_rel_candidate', operation: 'write',
    roles: [USER],
    script: `answer = gs.hasRole('${ADMIN}') || current.getValue('validator') == gs.getUserID();`,
    description: 'Only the validator (owner of the parent service) or an app admin decides.',
})
export const aclCandidateCreate = Acl({
    $id: Now.ID['acl-candidate-create'], type: 'record', table: 'x_312586_chgimp_rel_candidate', operation: 'create', roles: [ADMIN],
})
export const aclCandidateDelete = Acl({
    $id: Now.ID['acl-candidate-delete'], type: 'record', table: 'x_312586_chgimp_rel_candidate', operation: 'delete', roles: [ADMIN],
})

// ---------------------------------------------------------------- prompt + catalog: admin only
export const aclPromptRead = Acl({ $id: Now.ID['acl-prompt-read'], type: 'record', table: 'x_312586_chgimp_prompt', operation: 'read', roles: [ADMIN] })
export const aclPromptWrite = Acl({ $id: Now.ID['acl-prompt-write'], type: 'record', table: 'x_312586_chgimp_prompt', operation: 'write', roles: [ADMIN] })
export const aclPromptCreate = Acl({ $id: Now.ID['acl-prompt-create'], type: 'record', table: 'x_312586_chgimp_prompt', operation: 'create', roles: [ADMIN] })
export const aclPromptDelete = Acl({ $id: Now.ID['acl-prompt-delete'], type: 'record', table: 'x_312586_chgimp_prompt', operation: 'delete', roles: [ADMIN] })
export const aclCatalogRead = Acl({ $id: Now.ID['acl-catalog-read'], type: 'record', table: 'x_312586_chgimp_svc_catalog', operation: 'read', roles: [ADMIN] })
export const aclCatalogWrite = Acl({ $id: Now.ID['acl-catalog-write'], type: 'record', table: 'x_312586_chgimp_svc_catalog', operation: 'write', roles: [ADMIN] })
export const aclCatalogCreate = Acl({ $id: Now.ID['acl-catalog-create'], type: 'record', table: 'x_312586_chgimp_svc_catalog', operation: 'create', roles: [ADMIN] })
export const aclCatalogDelete = Acl({ $id: Now.ID['acl-catalog-delete'], type: 'record', table: 'x_312586_chgimp_svc_catalog', operation: 'delete', roles: [ADMIN] })
