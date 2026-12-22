import { Card, Text, VirtualGrid, useNotifications, type GridCell } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { LATENCY_ENDPOINTS, LATENCY_HOURS, latencyAt, SLOW_MS } from '../../data/developer'

const ENDPOINT_COLUMN = 0
const COLUMN_WIDTH = 160
const PAD = 2

function hourLabel(column: number): string {
  return `${String(column - 1).padStart(PAD, '0')}:00`
}

function cellContent(row: number, column: number): ReactNode {
  if (column === ENDPOINT_COLUMN) return <Text size="sm" weight="medium">{LATENCY_ENDPOINTS[row]}</Text>
  const ms = latencyAt(row, column - 1)
  return <Text size="sm" tone={ms > SLOW_MS ? 'error' : undefined} ink="secondary" weight={ms > SLOW_MS ? 'bold' : undefined}>{ms} ms</Text>
}

/** p95 latency of every endpoint at every hour of the day. Slow cells are red; pressing one says what to look at. */
export function LatencyGrid(): ReactNode {
  const notifications = useNotifications()
  const inspect = ({ row, column }: GridCell): void => {
    if (column === ENDPOINT_COLUMN) return
    const ms = latencyAt(row, column - 1)
    notifications.show({
      title: `${LATENCY_ENDPOINTS[row] ?? 'Endpoint'} at ${hourLabel(column)}`,
      text: ms > SLOW_MS ? `p95 of ${String(ms)} ms is over the ${String(SLOW_MS)} ms budget.` : `p95 of ${String(ms)} ms is within budget.`,
      tone: ms > SLOW_MS ? 'warning' : 'info',
    })
  }
  return (
    <Card title="Latency by hour" subtitle={`p95 per endpoint today · over ${String(SLOW_MS)} ms is shown in red`}>
      <VirtualGrid
        label="p95 latency by endpoint and hour"
        rowCount={LATENCY_ENDPOINTS.length}
        columnCount={LATENCY_HOURS + 1}
        columnWidth={COLUMN_WIDTH}
        height="22rem"
        renderColumnHeader={(column) => (column === ENDPOINT_COLUMN ? 'Endpoint' : hourLabel(column))}
        renderCell={cellContent}
        onCellAction={inspect}
      />
    </Card>
  )
}
