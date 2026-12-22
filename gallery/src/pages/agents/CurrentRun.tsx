import { Card, ConversationDownload, FeedbackBar, Stack, useNotifications, type FeedbackValue } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { RUN_TITLE, TRANSCRIPT } from '../../data/agents'
import type { RefundState } from './refund'
import { RunPlan } from './RunPlan'
import { RunTools } from './RunTools'

interface CurrentRunProps {
  readonly refund: RefundState
  readonly onRefundChange: (refund: RefundState) => void
}

const DECISION_TEXT: Readonly<Record<RefundState, string>> = {
  'approval-requested': 'Back to before the refunds: the agent will ask again.',
  success: 'Three shipping charges refunded. The agent moves on to the report.',
  denied: 'No refunds. The agent writes the report without them.',
}

/** The run that is open: its plan, helpers and tool calls, plus rating it and taking the transcript away. */
export function CurrentRun({ refund, onRefundChange }: CurrentRunProps): ReactNode {
  const notifications = useNotifications()
  const [rated, setRated] = useState(false)
  const decide = (next: RefundState): void => {
    onRefundChange(next)
    notifications.show({ title: next === 'success' ? 'Refunds approved' : next === 'denied' ? 'Refunds declined' : 'Restored', text: DECISION_TEXT[next], tone: next === 'denied' ? 'warning' : 'success' })
  }
  const rate = (value: FeedbackValue): void => {
    notifications.show({ title: 'Thanks for rating this run', text: value === 'up' ? 'Runs like this one will be used as examples.' : 'The run is flagged for review.', tone: 'info' })
  }
  return (
    <Card title={RUN_TITLE} subtitle="Started at 09:01 by Priya Raman · running for 11 minutes">
      <Stack gap="lg">
        <RunPlan refund={refund} />
        <RunTools refund={refund} onDecide={decide} onRestore={() => decide('approval-requested')} />
        <Stack direction="row" gap="md" align="center" justify="between" wrap>
          {rated ? null : (
            <FeedbackBar
              question="How is the agent doing on this run?"
              thanks="Thanks, noted."
              onRate={rate}
              onDetails={() => notifications.show({ title: 'Tell us more', text: 'A note to the agent owner opens here.', tone: 'info' })}
              onClose={() => setRated(true)}
            />
          )}
          <ConversationDownload messages={TRANSCRIPT} title={RUN_TITLE} fileName="northwind-ops-run" />
        </Stack>
      </Stack>
    </Card>
  )
}
