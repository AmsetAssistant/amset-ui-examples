import { AssistantPopup, Button, Stack, Text, useNotifications } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { AGENT_NAME } from '../../data/agents'
import type { RefundState } from './refund'

/** The agent within reach from anywhere on the page: what it is waiting for, and quick ways to steer it. */
export function OpsAssistant({ refund }: { readonly refund: RefundState }): ReactNode {
  const notifications = useNotifications()
  const [paused, setPaused] = useState(false)
  const togglePause = (): void => {
    setPaused((now) => !now)
    notifications.show({ title: paused ? 'Agent resumed' : 'Agent paused', text: paused ? 'Runs carry on where they stopped.' : 'No new tool calls until you resume it.', tone: paused ? 'success' : 'warning' })
  }
  return (
    <AssistantPopup title={AGENT_NAME} launcherLabel={`Open ${AGENT_NAME}`} corner="end-bottom">
      <Stack gap="md">
        <Text size="sm">{refund === 'approval-requested' ? 'I am waiting for you to approve 3 shipping refunds.' : 'Nothing waiting for you. I am writing the report.'}</Text>
        <Text size="sm" ink="secondary">{paused ? 'Paused: I will not call any tool until you resume me.' : 'Running 1 job, 2 more queued for today.'}</Text>
        <Stack direction="row" gap="sm" wrap>
          <Button size="sm" variant={paused ? 'solid' : 'outline'} onClick={togglePause}>{paused ? 'Resume' : 'Pause the agent'}</Button>
          <Button size="sm" variant="ghost" onClick={() => notifications.show({ title: 'Summary sent', text: 'Today’s summary is in your inbox.', tone: 'success' })}>
            Email me a summary
          </Button>
        </Stack>
      </Stack>
    </AssistantPopup>
  )
}
