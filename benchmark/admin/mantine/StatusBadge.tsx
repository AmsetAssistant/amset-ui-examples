import { type ReactNode } from 'react'
import { Badge } from '@mantine/core'

import { statusLabel, type OrderStatus } from '../../apps/shared/orders.js'

interface Props {
  readonly status: OrderStatus
}

const STATUS_COLORS: Readonly<Record<OrderStatus, string>> = {
  pending: 'yellow',
  paid: 'blue',
  shipped: 'green',
}

/**
 * The `dot` variant, one of the stock ones: the colour goes in the dot and the text keeps the colour of the page. With
 * `light`, the usual one for a status, yellow on its tint stays at 2.68:1 (measured with axe; AA asks for 4.5:1), and
 * this needs no change to the theme.
 */
export function StatusBadge({ status }: Props): ReactNode {
  return (
    <Badge variant="dot" color={STATUS_COLORS[status]}>
      {statusLabel(status)}
    </Badge>
  )
}
