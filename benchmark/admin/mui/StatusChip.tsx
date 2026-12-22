import { type ReactNode } from 'react'
import { Chip } from '@mui/material'

import { statusLabel, type OrderStatus } from '../../apps/shared/orders.js'

interface Props {
  readonly status: OrderStatus
}

const STATUS_COLORS: Readonly<Record<OrderStatus, 'warning' | 'info' | 'success'>> = {
  pending: 'warning',
  paid: 'info',
  shipped: 'success',
}

export function StatusChip({ status }: Props): ReactNode {
  return <Chip size="small" color={STATUS_COLORS[status]} label={statusLabel(status)} />
}
