import { type ReactNode } from 'react'
import { Table, type TableProps } from 'antd'

import { PAGE_SIZES, TEXT, formatAmount, type Order, type SortKey } from '../../apps/shared/orders.js'
import { type OrdersAdmin } from '../shared/state.js'
import { ADMIN_TEXT } from '../shared/text.js'
import { StatusTag } from './StatusTag.js'

interface Props {
  readonly orders: OrdersAdmin
}

type Columns = NonNullable<TableProps<Order>['columns']>
type Sorter = Parameters<NonNullable<TableProps<Order>['onChange']>>[2]
type SortOrder = 'ascend' | 'descend'

const SORT_ORDER = { asc: 'ascend', desc: 'descend' } as const
const SORT_DIRECTIONS: SortOrder[] = ['ascend', 'descend']
const SIZE_OPTIONS = PAGE_SIZES.map(String)

function sortKeyOf(sorter: Sorter): SortKey | null {
  if (Array.isArray(sorter)) return null
  const { columnKey } = sorter
  return columnKey === 'customer' || columnKey === 'amount' ? columnKey : null
}

/** The rows arrive already sorted and cut by page, so a sorter only says that the column sorts and in which order. */
function columnsOf(orders: OrdersAdmin): Columns {
  const orderOf = (key: SortKey): SortOrder | null => (orders.sort?.key === key ? SORT_ORDER[orders.sort.direction] : null)
  return [
    { key: 'customer', dataIndex: 'customer', title: TEXT.customer, rowScope: 'row', sorter: true,
      sortOrder: orderOf('customer'), sortDirections: SORT_DIRECTIONS },
    { key: 'amount', dataIndex: 'amount', title: TEXT.amount, align: 'right', sorter: true,
      sortOrder: orderOf('amount'), sortDirections: SORT_DIRECTIONS, render: (_, order) => formatAmount(order.amount) },
    { key: 'date', dataIndex: 'date', title: TEXT.date },
    { key: 'status', dataIndex: 'status', title: TEXT.status, render: (_, order) => <StatusTag status={order.status} /> },
  ]
}

/** The selection checkboxes keep the names the library gives them in Spanish («Seleccionar fila»). */
export function OrdersTable({ orders }: Props): ReactNode {
  return (
    <Table<Order> rowKey="id" columns={columnsOf(orders)} dataSource={[...orders.pageRows]} aria-label={TEXT.tableLabel}
      locale={{ emptyText: ADMIN_TEXT.noOrders }}
      rowSelection={{
        selectedRowKeys: [...orders.selected],
        preserveSelectedRowKeys: true,
        onChange: (keys) => { orders.setSelected(keys.map(String)) },
      }}
      onChange={(_, __, sorter, extra) => {
        const key = sortKeyOf(sorter)
        if (extra.action === 'sort' && key !== null) orders.toggleSort(key)
      }}
      pagination={{
        current: orders.page,
        pageSize: orders.pageSize,
        total: orders.filtered.length,
        pageSizeOptions: SIZE_OPTIONS,
        showSizeChanger: true,
        onChange: (page, size) => {
          if (size !== orders.pageSize) orders.setPageSize(size)
          else orders.setPage(page)
        },
      }} />
  )
}
