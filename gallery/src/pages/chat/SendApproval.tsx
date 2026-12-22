import { AgentApprovalDialog, Button, ShieldCheckIcon, Stack, Suggestions, Text, ToolCall, useNotifications, type AgentDecision, type ToolCallStatus } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { PRICE_QUESTIONS } from '../../data/chat'

const RECIPIENTS = 48
const CAMPAIGN = {
  subject: 'New wholesale prices from 1 January',
  audience: 'Wholesale customers',
  recipients: RECIPIENTS,
  sendAt: '2026-12-16 09:00',
} as const

/**
 * The second sample answer: the assistant asks two quick questions, then wants to
 * send an email campaign. Sending is risky, so a person approves it first.
 */
export function SendApproval(): ReactNode {
  const notifications = useNotifications()
  const [status, setStatus] = useState<ToolCallStatus>('approval-requested')
  const [open, setOpen] = useState(false)
  const [answered, setAnswered] = useState(false)

  const decide = (decision: AgentDecision): void => {
    setStatus(decision.approved ? 'success' : 'denied')
    setOpen(false)
    notifications.show(decision.approved
      ? { title: 'Campaign scheduled', text: `${RECIPIENTS} emails go out tomorrow at 09:00.`, tone: 'success' }
      : { title: 'Campaign not sent', text: 'Atlas will not send anything.', tone: 'info' })
  }

  return (
    <Stack gap="md">
      <Text as="p">Before I send it, two quick questions:</Text>
      <Suggestions groups={PRICE_QUESTIONS} onSelect={() => setAnswered(true)} disabled={answered} />
      <ToolCall
        name="send_campaign"
        status={status}
        input={CAMPAIGN}
        output={status === 'success' ? { scheduled: true, recipients: RECIPIENTS } : undefined}
        deniedReason={status === 'denied' ? 'You declined to send it.' : undefined}
      />
      {status === 'approval-requested' && (
        <Stack direction="row">
          <Button startIcon={<ShieldCheckIcon />} onPress={() => setOpen(true)}>Review and approve</Button>
        </Stack>
      )}
      <AgentApprovalDialog
        open={open}
        onOpenChange={setOpen}
        tool="send_campaign"
        summary={`Send “${CAMPAIGN.subject}” to ${RECIPIENTS} wholesale customers.`}
        args={CAMPAIGN}
        editableArgs
        risk="high"
        allowRemember
        onDecide={decide}
      />
    </Stack>
  )
}
