import '@servicenow/sdk/global'
import { Action, wfa, actionStep } from '@servicenow/sdk/automation'
import { BooleanColumn, IntegerColumn, ReferenceColumn, StringColumn } from '@servicenow/sdk/core'

// Actions stay public (the default): with access 'package_private' Flow Designer's
// snapshot validation refuses the action instances and the flow completes
// without running them ("User does not have access to Action instance").
const BIG = 200000

export const prepareAssessment = Action(
    {
        $id: Now.ID['action-prepare'],
        name: 'Prepare Change Impact Assessment',
        description:
            'Resolves the primary service, known dependencies and candidate services, builds the minimised input contract, and skips the model when the input is unchanged.',
        category: 'Change Impact Agent',
        inputs: {
            assessment: ReferenceColumn({ label: 'Assessment', referenceTable: 'x_312586_chgimp_assessment', mandatory: true }),
        },
        outputs: {
            needs_llm: BooleanColumn({ label: 'Needs LLM' }),
            payload: StringColumn({ label: 'Payload', maxLength: BIG }),
            system_prompt: StringColumn({ label: 'System prompt', maxLength: 16000 }),
            message: StringColumn({ label: 'Message', maxLength: 1000 }),
        },
    },
    (params) => {
        const step = wfa.actionStep(
            actionStep.script,
            { $id: Now.ID['action-prepare-script'], label: 'Prepare' },
            {
                required_run_time: 'instance',
                script: Now.include('../../scripts/actions/prepare.js'),
                inputVariables: {
                    assessment_id: { label: 'Assessment id', value: wfa.dataPill(params.inputs.assessment, 'reference') },
                },
                outputVariables: {
                    needs_llm: BooleanColumn({ label: 'Needs LLM' }),
                    payload: StringColumn({ label: 'Payload', maxLength: BIG }),
                    system_prompt: StringColumn({ label: 'System prompt', maxLength: 16000 }),
                    message: StringColumn({ label: 'Message', maxLength: 1000 }),
                },
            }
        )
        wfa.assignActionOutputs(params.outputs, {
            needs_llm: wfa.dataPill(step.needs_llm, 'boolean'),
            payload: wfa.dataPill(step.payload, 'string'),
            system_prompt: wfa.dataPill(step.system_prompt, 'string'),
            message: wfa.dataPill(step.message, 'string'),
        })
    }
)

/**
 * The provider swap point named in the design. In a later release this is the
 * action replaced by an AI Agent Studio agent or Now Assist skill.
 */
export const assessChangeImpact = Action(
    {
        $id: Now.ID['action-assess'],
        name: 'Assess Change Impact',
        description:
            'Sends the minimised change payload to the configured LLM (Connection & Credential alias) and returns the raw JSON answer. Never throws; ok=false on failure.',
        category: 'Change Impact Agent',
        inputs: {
            system_prompt: StringColumn({ label: 'System prompt', maxLength: 16000, mandatory: true }),
            payload: StringColumn({ label: 'Payload', maxLength: BIG, mandatory: true }),
        },
        outputs: {
            ok: BooleanColumn({ label: 'OK' }),
            response: StringColumn({ label: 'Response', maxLength: BIG }),
            raw: StringColumn({ label: 'Raw response', maxLength: BIG }),
            model: StringColumn({ label: 'Model', maxLength: 100 }),
            provider: StringColumn({ label: 'Provider', maxLength: 40 }),
            error: StringColumn({ label: 'Error', maxLength: 1000 }),
            duration_ms: IntegerColumn({ label: 'Duration (ms)' }),
        },
    },
    (params) => {
        const step = wfa.actionStep(
            actionStep.script,
            { $id: Now.ID['action-assess-script'], label: 'Call LLM' },
            {
                required_run_time: 'instance',
                script: Now.include('../../scripts/actions/assess.js'),
                inputVariables: {
                    system_prompt: { label: 'System prompt', value: wfa.dataPill(params.inputs.system_prompt, 'string') },
                    payload: { label: 'Payload', value: wfa.dataPill(params.inputs.payload, 'string') },
                },
                outputVariables: {
                    ok: BooleanColumn({ label: 'OK' }),
                    response: StringColumn({ label: 'Response', maxLength: BIG }),
                    raw: StringColumn({ label: 'Raw response', maxLength: BIG }),
                    model: StringColumn({ label: 'Model', maxLength: 100 }),
                    provider: StringColumn({ label: 'Provider', maxLength: 40 }),
                    error: StringColumn({ label: 'Error', maxLength: 1000 }),
                    duration_ms: IntegerColumn({ label: 'Duration (ms)' }),
                },
            }
        )
        wfa.assignActionOutputs(params.outputs, {
            ok: wfa.dataPill(step.ok, 'boolean'),
            response: wfa.dataPill(step.response, 'string'),
            raw: wfa.dataPill(step.raw, 'string'),
            model: wfa.dataPill(step.model, 'string'),
            provider: wfa.dataPill(step.provider, 'string'),
            error: wfa.dataPill(step.error, 'string'),
            duration_ms: wfa.dataPill(step.duration_ms, 'integer'),
        })
    }
)

export const applyAssessment = Action(
    {
        $id: Now.ID['action-apply'],
        name: 'Apply Change Impact Assessment',
        description:
            'Validates the model answer against the schema and candidate list, writes suggestions and routing, and posts a work note. The flow, not the model, decides what is written.',
        category: 'Change Impact Agent',
        inputs: {
            assessment: ReferenceColumn({ label: 'Assessment', referenceTable: 'x_312586_chgimp_assessment', mandatory: true }),
            ok: BooleanColumn({ label: 'OK' }),
            response: StringColumn({ label: 'Response', maxLength: BIG }),
            raw: StringColumn({ label: 'Raw response', maxLength: BIG }),
            model: StringColumn({ label: 'Model', maxLength: 100 }),
            provider: StringColumn({ label: 'Provider', maxLength: 40 }),
            error: StringColumn({ label: 'Error', maxLength: 1000 }),
            duration_ms: IntegerColumn({ label: 'Duration (ms)' }),
        },
        outputs: {
            message: StringColumn({ label: 'Message', maxLength: 1000 }),
        },
    },
    (params) => {
        const step = wfa.actionStep(
            actionStep.script,
            { $id: Now.ID['action-apply-script'], label: 'Validate and write' },
            {
                required_run_time: 'instance',
                script: Now.include('../../scripts/actions/apply.js'),
                inputVariables: {
                    assessment_id: { label: 'Assessment id', value: wfa.dataPill(params.inputs.assessment, 'reference') },
                    ok: { label: 'OK', value: wfa.dataPill(params.inputs.ok, 'boolean') },
                    response: { label: 'Response', value: wfa.dataPill(params.inputs.response, 'string') },
                    raw: { label: 'Raw', value: wfa.dataPill(params.inputs.raw, 'string') },
                    model: { label: 'Model', value: wfa.dataPill(params.inputs.model, 'string') },
                    provider: { label: 'Provider', value: wfa.dataPill(params.inputs.provider, 'string') },
                    error: { label: 'Error', value: wfa.dataPill(params.inputs.error, 'string') },
                    duration_ms: { label: 'Duration', value: wfa.dataPill(params.inputs.duration_ms, 'integer') },
                },
                outputVariables: {
                    message: StringColumn({ label: 'Message', maxLength: 1000 }),
                },
            }
        )
        wfa.assignActionOutputs(params.outputs, { message: wfa.dataPill(step.message, 'string') })
    }
)
