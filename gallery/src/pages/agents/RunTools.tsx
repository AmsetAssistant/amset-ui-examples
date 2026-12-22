import { Checkpoint, Stack, Text, ToolCall, ToolCallGroup, ToolCallRenderers, type ToolCallRenderer } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { DOCS_QUERY, DOCS_RESULT, LATE_ORDERS, ORDERS_QUERY, ORDERS_RESULT, REFUND_TOTAL } from '../../data/agents'
import { dateFromToday, euros, eurosExact } from '../../data/today'
import type { RefundState } from './refund'

const PERCENT = 100

function OrdersSummary(): ReactNode {
  return (
    <Text size="sm">
      {ORDERS_RESULT.orders.toLocaleString('en-US')} orders · {euros(ORDERS_RESULT.revenue)} revenue · {eurosExact(ORDERS_RESULT.averageOrder)} average ·{' '}
      {Math.round(ORDERS_RESULT.returning * PERCENT)}% returning customers
    </Text>
  )
}

function RefundList(): ReactNode {
  return (
    <Stack gap="xs">
      {LATE_ORDERS.map((order) => (
        <Text key={order.id} size="sm">
          {order.id} · {order.customer} · {order.days} days late · {eurosExact(order.shipping)}
        </Text>
      ))}
      <Text size="sm" weight="bold">Total to refund: {eurosExact(REFUND_TOTAL)}</Text>
    </Stack>
  )
}

/** Orders and refunds read better as sentences than as raw JSON; any other tool keeps the default view. */
const RENDERERS: Readonly<Record<string, ToolCallRenderer>> = {
  query_orders: (call) => (call.status === 'success' ? <OrdersSummary /> : undefined),
  issue_refund: () => <RefundList />,
}

interface RunToolsProps {
  readonly refund: RefundState
  readonly onDecide: (decision: RefundState) => void
  readonly onRestore: () => void
}

/** The calls the agent made in this run, with the refund waiting for a person, and the checkpoint before it. */
export function RunTools({ refund, onDecide, onRestore }: RunToolsProps): ReactNode {
  const waiting = refund === 'approval-requested'
  return (
    <ToolCallRenderers renderers={RENDERERS}>
      <Stack gap="md">
        <ToolCallGroup label="Gathered the data" status="done" durationMs={7900}>
          <ToolCall name="query_orders" status="success" input={ORDERS_QUERY} durationMs={1400} />
          <ToolCall name="search_docs" status="success" input={DOCS_QUERY} output={DOCS_RESULT} durationMs={620} />
        </ToolCallGroup>
        <Checkpoint label="Before refunds" summary="Data gathered, nothing changed in the store yet" timestamp={dateFromToday(0, '09:11')} onRestore={onRestore} restoreLabel="Go back here" />
        <ToolCallGroup label="Refunds" status={waiting ? 'active' : refund === 'denied' ? 'error' : 'done'}>
          <ToolCall
            name="issue_refund"
            status={refund}
            input={{ orders: LATE_ORDERS.map((order) => order.id), reason: 'late shipment' }}
            onApprove={waiting ? () => onDecide('success') : undefined}
            onDeny={waiting ? () => onDecide('denied') : undefined}
            deniedReason="You declined: the customers keep the shipping charge."
          />
        </ToolCallGroup>
      </Stack>
    </ToolCallRenderers>
  )
}
