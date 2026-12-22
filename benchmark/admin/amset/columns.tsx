import { Tag, type TableColumn, type Tone } from '@amset-ui/react'

import { TEXT, formatAmount, statusLabel, type Order, type OrderStatus } from '../../apps/shared/orders.js'

const STATUS_TONES: Readonly<Record<OrderStatus, Tone>> = {
  pending: 'warning',
  paid: 'info',
  shipped: 'success',
}

/** The columns of an order, for the orders page (sortable) and for the latest orders of the dashboard (not). */
export function orderColumns(sortable: boolean): readonly TableColumn<Order>[] {
  return [
    { key: 'customer', title: TEXT.customer, sortable, rowHeader: true },
    { key: 'amount', title: TEXT.amount, sortable, numeric: true, render: (order) => formatAmount(order.amount) },
    { key: 'date', title: TEXT.date },
    {
      key: 'status',
      title: TEXT.status,
      render: (order) => <Tag tone={STATUS_TONES[order.status]}>{statusLabel(order.status)}</Tag>,
    },
  ]
}
