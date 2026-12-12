import '@servicenow/sdk/global'
import { EmailNotification, Record } from '@servicenow/sdk/core'

export const relDigestEvent = Record({
    $id: Now.ID['event-rel-digest'],
    table: 'sysevent_register',
    data: {
        event_name: 'x_312586_chgimp.rel_digest',
        suffix: 'rel_digest',
        table: 'x_312586_chgimp_rel_candidate',
        fired_by: 'ChgImpRelationships.sendDigest (weekly job)',
        description: 'Weekly digest of service relationships waiting for the parent service owner to validate. parm1 = validator, parm2 = HTML list.',
    },
})

export const relDigestEmail = EmailNotification({
    $id: Now.ID['notif-rel-digest'],
    table: 'x_312586_chgimp_rel_candidate',
    name: 'Change Impact Agent - relationships to validate',
    description: 'Weekly digest to service owners.',
    triggerConditions: { generationType: 'event', eventName: 'x_312586_chgimp.rel_digest' },
    recipientDetails: { eventParm1WithRecipient: true },
    emailContent: {
        subject: 'Service dependencies to validate',
        messageHtml: `<p>Changes your teams confirmed recently suggest these service dependencies. They are not in the CMDB yet.</p>
\${event.parm2}
<p>Please open <b>Change Impact &gt; Relationships to validate</b> and choose Validate or Reject for each. Validated dependencies are written to the CMDB and future changes to the upstream service will be routed to your team automatically.</p>`,
    },
})

export const impactApprovalEvent = Record({
    $id: Now.ID['event-impact-approval'],
    table: 'sysevent_register',
    data: {
        event_name: 'x_312586_chgimp.impact_approval',
        suffix: 'impact_approval',
        table: 'sysapproval_approver',
        fired_by: 'ChgImpApprovals._requestGroup',
        description: 'An impacted-service group member was asked to approve a change. parm1 = approver, parm2 = change number.',
    },
})

export const impactApprovalEmail = EmailNotification({
    $id: Now.ID['notif-impact-approval'],
    table: 'sysapproval_approver',
    name: 'Change Impact Agent - impact approval requested',
    description: 'Tells an impacted group member a change needs their approval. The OOB approval emails only cover approvals on the change itself.',
    triggerConditions: { generationType: 'event', eventName: 'x_312586_chgimp.impact_approval' },
    recipientDetails: { eventParm1WithRecipient: true },
    emailContent: {
        subject: 'Approval needed: \${x_312586_chgimp_change.number} may affect \${x_312586_chgimp_services}',
        messageHtml: `<p>A planned change may affect a service your team supports.</p>
<p><b>\${x_312586_chgimp_change.number}</b>: \${x_312586_chgimp_change.short_description}<br/>
Planned start: \${x_312586_chgimp_change.start_date}<br/>
Your services: \${x_312586_chgimp_services}</p>
<p>The Change Impact Agent found this from the change plan and the CMDB. Open the approval to see the evidence, then approve or reject it. One decision from your group is enough.</p>
<p>\${URI_REF}</p>`,
    },
})
