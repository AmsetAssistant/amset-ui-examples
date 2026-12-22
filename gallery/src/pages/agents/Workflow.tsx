import { AgentWorkflowEditor, Card, useMediaQuery, useNotifications, type NodeRunState, type Workflow } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { AGENT_WORKFLOW, WORKFLOW_RUN } from '../../data/agents'
import type { RefundState } from './refund'

/** The approval node follows the refund decision; the rest of the run state is fixed for this run. */
function runStateFor(refund: RefundState): Readonly<Record<string, NodeRunState>> {
  if (refund === 'approval-requested') return WORKFLOW_RUN
  return { ...WORKFLOW_RUN, approve: refund === 'success' ? 'done' : 'error', write: 'running' }
}

/** How the agent is wired: where it plans, which tools it calls and where a person has to say yes. */
export function AgentWorkflow({ refund }: { readonly refund: RefundState }): ReactNode {
  const notifications = useNotifications()
  const wide = useMediaQuery('(min-width: 48rem)')
  const [flow, setFlow] = useState<Workflow>(AGENT_WORKFLOW)
  const change = (next: Workflow): void => {
    if (next.nodes.length !== flow.nodes.length) {
      notifications.show({ title: 'Workflow changed', text: 'Applies from the next run; this one keeps its flow.', tone: 'info' })
    }
    setFlow(next)
  }
  return (
    <Card title="How the agent works" subtitle={`${String(flow.nodes.length)} steps · live state of the current run`}>
      <AgentWorkflowEditor label="Northwind Ops workflow" value={flow} onChange={change} runState={runStateFor(refund)} height={wide ? '30rem' : '18rem'} fitViewOnMount />
    </Card>
  )
}
