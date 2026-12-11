import '@servicenow/sdk/global'
import { ScheduledScript } from '@servicenow/sdk/core'

export const jobBuildCatalog = ScheduledScript({
    $id: Now.ID['job-build-catalog'],
    name: 'Change Impact - Rebuild candidate service catalog',
    active: true,
    frequency: 'daily',
    executionTime: { hours: 2, minutes: 10, seconds: 0 },
    script: Now.include('../../scripts/jobs/build-catalog.js'),
})

export const jobRelDigest = ScheduledScript({
    $id: Now.ID['job-rel-digest'],
    name: 'Change Impact - Weekly relationship validation digest',
    active: true,
    frequency: 'weekly',
    dayOfWeek: 'monday',
    executionTime: { hours: 8, minutes: 0, seconds: 0 },
    script: Now.include('../../scripts/jobs/rel-digest.js'),
})

export const jobSweepQueue = ScheduledScript({
    $id: Now.ID['job-sweep-queue'],
    name: 'Change Impact - Sweep stalled assessments',
    active: true,
    frequency: 'periodically',
    executionInterval: { minutes: 10 },
    script: Now.include('../../scripts/jobs/sweep-queue.js'),
})
