import '@servicenow/sdk/global'
import { Record, ScriptAction } from '@servicenow/sdk/core'

// One entry point: every queued assessment (entered Assess, plan edited,
// Re-assess) fires this event from ChgImpEngine.queue(). The Script Action
// runs Prepare -> LLM -> Apply off the event queue, so the person saving the
// change never waits on the model. The sweeper job is the safety net.
export const assessEvent = Record({
    $id: Now.ID['event-assess'],
    table: 'sysevent_register',
    data: {
        event_name: 'x_312586_chgimp.assess',
        suffix: 'assess',
        table: 'x_312586_chgimp_assessment',
        fired_by: 'ChgImpEngine.queue (business rules, Re-assess UI action)',
        description: 'A change impact assessment was queued. Instance = the assessment; parm1 = trigger reason.',
    },
})

export const runAssessment = ScriptAction({
    $id: Now.ID['sa-run-assessment'],
    name: 'ChgImp - Run impact assessment',
    eventName: 'x_312586_chgimp.assess',
    active: true,
    order: 100,
    description: 'Runs a queued impact assessment end to end (ChgImpEngine.processNow).',
    script: Now.include('../../scripts/script-actions/run-assessment.js'),
})
