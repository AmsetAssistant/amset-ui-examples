import { Plan, Stack, Subagent, useNotifications, type PlanStep } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { AGENT_MODEL, ANALYST_RESULT, ANALYST_TOOLS, PLAN_STEPS } from '../../data/agents'
import type { RefundState } from './refund'

const REFUND_STEP = 'p4'
const REPORT_STEP = 'p5'

/** The plan follows the refund: approved moves on to the report, declined skips it. */
function stepsFor(refund: RefundState): readonly PlanStep[] {
  if (refund === 'approval-requested') return PLAN_STEPS
  return PLAN_STEPS.map((step) => {
    if (step.key === REFUND_STEP) return { ...step, status: refund === 'success' ? 'done' : 'skipped', detail: refund === 'success' ? 'Approved by you' : 'Declined by you' }
    if (step.key === REPORT_STEP) return { ...step, status: 'active' }
    return step
  })
}

/** What the agent said it would do, and the two helpers it handed work to. */
export function RunPlan({ refund }: { readonly refund: RefundState }): ReactNode {
  const notifications = useNotifications()
  const [accepted, setAccepted] = useState(false)
  const accept = (): void => {
    setAccepted(true)
    notifications.show({ title: 'Plan approved', text: 'The agent carries on with the refunds.', tone: 'success' })
  }
  return (
    <Stack gap="md">
      <Plan
        title="Plan"
        description={accepted ? 'Revised at 09:10 and accepted' : 'Revised at 09:10 after finding late orders: accept it to keep going'}
        steps={stepsFor(refund)}
        streaming={refund !== 'denied'}
        onAccept={accepted ? undefined : accept}
        defaultExpanded
      />
      <Subagent name="Data analyst" task="Compare last week with the campaign targets" model={AGENT_MODEL} status="done" durationMs={9800} tools={ANALYST_TOOLS} result={ANALYST_RESULT} />
      <Subagent
        name="Copywriter"
        task="Draft the report email for the marketing team"
        model={AGENT_MODEL}
        status={refund === 'approval-requested' ? 'pending' : 'active'}
        instructions="Friendly, under 300 words, lead with revenue against target."
      />
    </Stack>
  )
}
