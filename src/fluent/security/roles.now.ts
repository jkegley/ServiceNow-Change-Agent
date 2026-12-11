import { Record, Role } from '@servicenow/sdk/core'

/**
 * Read access and owner confirmation. Contained by itil (below) so every
 * fulfiller can see the assessment on a change and confirm/dismiss suggestions
 * on changes they are allowed to edit.
 */
export const chgimpUser = Role({
    name: 'x_312586_chgimp.user',
    description:
        'Change Impact Agent: read assessments and suggestions; confirm or dismiss suggestions on changes the user can edit; validate relationship candidates they own.',
})

/** Maintains configuration, prompts, the service catalog cache and raw model responses. */
export const chgimpAdmin = Role({
    name: 'x_312586_chgimp.admin',
    description:
        'Change Impact Agent administrator: configuration, prompt versions, raw LLM responses and the candidate service catalog.',
    containsRoles: [chgimpUser],
})

/**
 * itil inherits x_312586_chgimp.user. This is the only record the app adds to a
 * baseline role; removing it (or the app) leaves itil untouched otherwise.
 */
Record({
    $id: Now.ID['itil-contains-chgimp-user'],
    table: 'sys_user_role_contains',
    data: {
        role: Now.ref('sys_user_role', { name: 'itil' }),
        contains: Now.ref('sys_user_role', { name: 'x_312586_chgimp.user' }),
    },
})
