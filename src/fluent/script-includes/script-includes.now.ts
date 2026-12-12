import '@servicenow/sdk/global'
import { ScriptInclude } from '@servicenow/sdk/core'

// Server logic lives in plain Class.create() files under src/scripts so it
// reads like any other script include on the instance. All are scope-private
// except ChgImpGates.

export const ChgImpConfig = ScriptInclude({
    $id: Now.ID['si-ChgImpConfig'],
    name: 'ChgImpConfig',
    description: 'Change Impact Agent: properties, constants and helpers.',
    script: Now.include('../../scripts/script-includes/ChgImpConfig.js'),
    accessibleFrom: 'package_private',
})

export const ChgImpServiceResolver = ScriptInclude({
    $id: Now.ID['si-ChgImpServiceResolver'],
    name: 'ChgImpServiceResolver',
    description: 'Resolves the primary application service and its CMDB-recorded dependants.',
    script: Now.include('../../scripts/script-includes/ChgImpServiceResolver.js'),
    accessibleFrom: 'package_private',
})

export const ChgImpCatalog = ScriptInclude({
    $id: Now.ID['si-ChgImpCatalog'],
    name: 'ChgImpCatalog',
    description: 'Builds and serves the cached candidate service catalog.',
    script: Now.include('../../scripts/script-includes/ChgImpCatalog.js'),
    accessibleFrom: 'package_private',
})

export const ChgImpLLMProvider = ScriptInclude({
    $id: Now.ID['si-ChgImpLLMProvider'],
    name: 'ChgImpLLMProvider',
    description: 'Single LLM swap point (anthropic | mock). Called only from the Assess Change Impact action.',
    script: Now.include('../../scripts/script-includes/ChgImpLLMProvider.js'),
    accessibleFrom: 'package_private',
})

export const ChgImpResponseValidator = ScriptInclude({
    $id: Now.ID['si-ChgImpResponseValidator'],
    name: 'ChgImpResponseValidator',
    description: 'Schema and candidate-list validation of the agent response.',
    script: Now.include('../../scripts/script-includes/ChgImpResponseValidator.js'),
    accessibleFrom: 'package_private',
})

export const ChgImpEngine = ScriptInclude({
    $id: Now.ID['si-ChgImpEngine'],
    name: 'ChgImpEngine',
    description: 'Assessment pipeline: queue, prepare, apply, routing.',
    script: Now.include('../../scripts/script-includes/ChgImpEngine.js'),
    accessibleFrom: 'package_private',
})

export const ChgImpRelationships = ScriptInclude({
    $id: Now.ID['si-ChgImpRelationships'],
    name: 'ChgImpRelationships',
    description: 'Relationship candidates, owner validation, IRE writes and the weekly digest.',
    script: Now.include('../../scripts/script-includes/ChgImpRelationships.js'),
    accessibleFrom: 'package_private',
})

export const ChgImpApprovals = ScriptInclude({
    $id: Now.ID['si-ChgImpApprovals'],
    name: 'ChgImpApprovals',
    description: 'Phase 2: impacted-service group approvals and the Authorize gates.',
    script: Now.include('../../scripts/script-includes/ChgImpApprovals.js'),
    accessibleFrom: 'package_private',
})

// Public: called from Change Model transition conditions, which run in global.
export const ChgImpGates = ScriptInclude({
    $id: Now.ID['si-ChgImpGates'],
    name: 'ChgImpGates',
    description: 'State-gate checks used by Normal change model transition conditions.',
    script: Now.include('../../scripts/script-includes/ChgImpGates.js'),
    accessibleFrom: 'public',
})
