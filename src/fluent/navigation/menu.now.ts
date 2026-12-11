import '@servicenow/sdk/global'
import { ApplicationMenu, Record } from '@servicenow/sdk/core'

const USER = 'x_312586_chgimp.user'
const ADMIN = 'x_312586_chgimp.admin'

export const menu = ApplicationMenu({
    $id: Now.ID['menu'],
    title: 'Change Impact',
    hint: 'Change Impact Agent',
    description: 'Impact assessments, suggestions to confirm and service dependencies to validate.',
    roles: [USER],
    active: true,
})

export const modMySuggestions = Record({
    $id: Now.ID['mod-my-suggestions'],
    table: 'sys_app_module',
    data: {
        title: 'Suggestions to confirm',
        application: menu,
        link_type: 'LIST',
        name: 'x_312586_chgimp_suggestion',
        filter: 'state=suggested^change.assigned_toDYNAMIC90d1921e5f510100a9ad2572f2b477fe^ORchange.requested_byDYNAMIC90d1921e5f510100a9ad2572f2b477fe',
        hint: 'Suggestions on changes you own or requested',
        roles: [USER],
        active: true,
        order: 100,
    },
})

export const modMyValidations = Record({
    $id: Now.ID['mod-my-validations'],
    table: 'sys_app_module',
    data: {
        title: 'Relationships to validate',
        application: menu,
        link_type: 'LIST',
        name: 'x_312586_chgimp_rel_candidate',
        filter: 'state=pending_validation^validatorDYNAMIC90d1921e5f510100a9ad2572f2b477fe',
        hint: 'Dependencies on services you own, waiting for your decision',
        roles: [USER],
        active: true,
        order: 200,
    },
})

export const modAssessments = Record({
    $id: Now.ID['mod-assessments'],
    table: 'sys_app_module',
    data: {
        title: 'All assessments',
        application: menu,
        link_type: 'LIST',
        name: 'x_312586_chgimp_assessment',
        filter: 'ORDERBYDESCsys_created_on',
        roles: [USER],
        active: true,
        order: 300,
    },
})

export const modAllSuggestions = Record({
    $id: Now.ID['mod-all-suggestions'],
    table: 'sys_app_module',
    data: {
        title: 'All suggestions',
        application: menu,
        link_type: 'LIST',
        name: 'x_312586_chgimp_suggestion',
        roles: [USER],
        active: true,
        order: 400,
    },
})

export const modAllCandidates = Record({
    $id: Now.ID['mod-all-candidates'],
    table: 'sys_app_module',
    data: {
        title: 'All relationship candidates',
        application: menu,
        link_type: 'LIST',
        name: 'x_312586_chgimp_rel_candidate',
        roles: [USER],
        active: true,
        order: 500,
    },
})

export const modAdminSep = Record({
    $id: Now.ID['mod-admin-sep'],
    table: 'sys_app_module',
    data: { title: 'Administration', application: menu, link_type: 'SEPARATOR', roles: [ADMIN], active: true, order: 900 },
})

export const modPrompts = Record({
    $id: Now.ID['mod-prompts'],
    table: 'sys_app_module',
    data: { title: 'Prompts', application: menu, link_type: 'LIST', name: 'x_312586_chgimp_prompt', roles: [ADMIN], active: true, order: 910 },
})

export const modCatalog = Record({
    $id: Now.ID['mod-catalog'],
    table: 'sys_app_module',
    data: { title: 'Candidate service catalog', application: menu, link_type: 'LIST', name: 'x_312586_chgimp_svc_catalog', roles: [ADMIN], active: true, order: 920 },
})

export const modProperties = Record({
    $id: Now.ID['mod-properties'],
    table: 'sys_app_module',
    data: {
        title: 'Properties',
        application: menu,
        link_type: 'LIST',
        name: 'sys_properties',
        filter: 'nameSTARTSWITHx_312586_chgimp.',
        roles: [ADMIN],
        active: true,
        order: 930,
    },
})
