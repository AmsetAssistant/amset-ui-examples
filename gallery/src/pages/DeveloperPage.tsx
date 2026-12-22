import { ConnectionStatus, Grid, PageHeader, Stack } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { ApiResponse } from './developer/ApiResponse'
import { AuditTrail } from './developer/AuditTrail'
import { FailingRun } from './developer/FailingRun'
import { JobQueue } from './developer/JobQueue'
import { LastDeploy } from './developer/LastDeploy'
import { LatencyGrid } from './developer/LatencyGrid'
import { ProductionStatus } from './developer/ProductionStatus'
import { RequestLog } from './developer/RequestLog'

/** The storefront's engineering console on the morning a release broke checkout. */
export default function DeveloperPage(): ReactNode {
  return (
    <Stack gap="lg">
      <PageHeader
        title="Developer"
        description="The storefront this morning: what the last deploy changed, the test and the error it broke, the order support asked about, who changed what and today's logs."
      />
      <ConnectionStatus offlineText="You are offline: logs and the job queue stop updating until you are back." returnText="Back online: the console is live again." warnReturn />
      <ProductionStatus />
      <LastDeploy />
      <FailingRun />
      <Grid fixed columns={{ base: 1, xl: 2 }} gap="lg">
        <ApiResponse />
        <JobQueue />
      </Grid>
      <AuditTrail />
      <Grid fixed columns={{ base: 1, xl: 2 }} gap="lg">
        <RequestLog />
        <LatencyGrid />
      </Grid>
    </Stack>
  )
}
