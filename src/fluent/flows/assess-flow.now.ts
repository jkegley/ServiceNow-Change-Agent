import '@servicenow/sdk/global'
import { Flow, wfa, trigger } from '@servicenow/sdk/automation'
import { applyAssessment, assessChangeImpact, prepareAssessment } from '../actions/actions.now'

/**
 * One entry point: every assessment (entered Assess, plan edited, Re-assess)
 * is a queued x_312586_chgimp_assessment insert. Runs in the background so the
 * person saving the change never waits on the model.
 */
export const assessFlow = Flow(
    {
        $id: Now.ID['flow-assess'],
        name: 'Change Impact - Assess',
        description: 'Prepare -> Assess Change Impact (LLM) -> Apply, for each queued impact assessment.',
        runAs: 'system',
        flowPriority: 'MEDIUM',
    },
    wfa.trigger(
        trigger.record.created,
        { $id: Now.ID['flow-assess-trigger'] },
        { table: 'x_312586_chgimp_assessment', condition: 'state=queued', run_flow_in: 'background' }
    ),
    (params) => {
        const prep = wfa.action(
            prepareAssessment,
            { $id: Now.ID['flow-assess-prepare'], annotation: 'Resolve services, build payload, skip if unchanged' },
            { assessment: wfa.dataPill(params.trigger.current, 'reference') }
        )
        wfa.flowLogic.if(
            { $id: Now.ID['flow-assess-if-llm'], condition: `${wfa.dataPill(prep.needs_llm, 'boolean')}=true` },
            () => {
                const llm = wfa.action(
                    assessChangeImpact,
                    { $id: Now.ID['flow-assess-llm'], annotation: 'Provider swap point' },
                    {
                        system_prompt: wfa.dataPill(prep.system_prompt, 'string'),
                        payload: wfa.dataPill(prep.payload, 'string'),
                    }
                )
                wfa.action(
                    applyAssessment,
                    { $id: Now.ID['flow-assess-apply'], annotation: 'Validate, write suggestions and routing' },
                    {
                        assessment: wfa.dataPill(params.trigger.current, 'reference'),
                        ok: wfa.dataPill(llm.ok, 'boolean'),
                        response: wfa.dataPill(llm.response, 'string'),
                        raw: wfa.dataPill(llm.raw, 'string'),
                        model: wfa.dataPill(llm.model, 'string'),
                        provider: wfa.dataPill(llm.provider, 'string'),
                        error: wfa.dataPill(llm.error, 'string'),
                        duration_ms: wfa.dataPill(llm.duration_ms, 'integer'),
                    }
                )
            }
        )
    }
)
