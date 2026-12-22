import { Grid, GridItem, PageHeader, Stack } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { Access } from './agents/Access'
import { CurrentRun } from './agents/CurrentRun'
import { Instructions } from './agents/Instructions'
import { OpsAssistant } from './agents/OpsAssistant'
import { OrderMapping } from './agents/OrderMapping'
import type { RefundState } from './agents/refund'
import { Report } from './agents/Report'
import { Runs } from './agents/Runs'
import { AgentWorkflow } from './agents/Workflow'

/** Northwind's operations agent halfway through a job: what it did, what it waits for and how it is set up. */
export default function AgentsPage(): ReactNode {
  const [run, setRun] = useState('t1')
  const [refund, setRefund] = useState<RefundState>('approval-requested')
  return (
    <Stack gap="lg">
      <PageHeader
        title="Agents"
        description="Northwind Ops halfway through this week's campaign report: its plan, the tools it called, the refund waiting for you, and how it is set up."
      />
      <Grid fixed columns={{ base: 1, xl: 3 }} gap="lg" align="start" equalHeight={false}>
        <Runs selected={run} onSelect={setRun} />
        <GridItem span={{ base: 1, xl: 2 }}>
          <CurrentRun refund={refund} onRefundChange={setRefund} />
        </GridItem>
      </Grid>
      <Report />
      <AgentWorkflow refund={refund} />
      <Grid fixed columns={{ base: 1, xl: 2 }} gap="lg">
        <Instructions />
        <Access />
      </Grid>
      <OrderMapping />
      <OpsAssistant refund={refund} />
    </Stack>
  )
}
