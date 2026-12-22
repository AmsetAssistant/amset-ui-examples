import { type ReactNode } from 'react'
import { Tag } from 'antd'

import { statusLabel, type OrderStatus } from '../../apps/shared/orders.js'

interface Props {
  readonly status: OrderStatus
}

const STATUS_COLORS: Readonly<Record<OrderStatus, 'warning' | 'processing' | 'success'>> = {
  pending: 'warning',
  paid: 'processing',
  shipped: 'success',
}

export function StatusTag({ status }: Props): ReactNode {
  return <Tag color={STATUS_COLORS[status]}>{statusLabel(status)}</Tag>
}
