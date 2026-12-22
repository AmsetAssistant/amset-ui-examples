import { type ReactNode } from 'react'

import { Badge } from '@/components/ui/badge'

import { statusLabel, type OrderStatus } from '../../apps/shared/orders.js'

interface Props {
  readonly status: OrderStatus
}

/** The neutral theme has no status colours: each status takes one of the stock variants of the badge. */
const VARIANTS = { pending: 'outline', paid: 'secondary', shipped: 'default' } as const

export function StatusBadge({ status }: Props): ReactNode {
  return <Badge variant={VARIANTS[status]}>{statusLabel(status)}</Badge>
}
