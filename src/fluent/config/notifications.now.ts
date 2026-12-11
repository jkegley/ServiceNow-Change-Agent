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
