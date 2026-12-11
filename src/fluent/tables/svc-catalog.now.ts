import { DateTimeColumn, IntegerColumn, MultiLineTextColumn, StringColumn, Table } from '@servicenow/sdk/core'

/**
 * Cached candidate service list (name, sys_id, one-line description, support
 * group), rebuilt nightly so assessments don't query the CMDB on every run.
 */
export const x_312586_chgimp_svc_catalog = Table({
    name: 'x_312586_chgimp_svc_catalog',
    label: 'Candidate Service Catalog',
    display: 'name',
    accessibleFrom: 'package_private',
    schema: {
        name: StringColumn({ label: 'Name', maxLength: 100, mandatory: true }),
        built_on: DateTimeColumn({ label: 'Built on' }),
        service_count: IntegerColumn({ label: 'Service count' }),
        truncated: StringColumn({ label: 'Truncated note', maxLength: 255 }),
        query_used: StringColumn({ label: 'Query used', maxLength: 1000 }),
        payload: MultiLineTextColumn({ label: 'Payload (JSON)', maxLength: 1000000 }),
    },
    index: [{ name: 'idx_chgimp_catalog_name', unique: true, element: 'name' }],
})
