import { type ReactNode } from 'react'
import { Checkbox, Paper, Table, UnstyledButton } from '@mantine/core'

import { TEXT, formatAmount, type Order, type Sort, type SortKey } from '../../apps/shared/orders.js'
import { type OrdersAdmin } from '../shared/state.js'
import { ADMIN_TEXT, SELECT_PAGE_LABEL, selectRowLabel } from '../shared/text.js'
import { StatusBadge } from './StatusBadge.js'

interface Props {
  readonly orders: OrdersAdmin
}

interface SortHeaderProps {
  readonly title: string
  readonly sortKey: SortKey
  readonly sort: Sort | null
  readonly numeric?: boolean
  readonly onSort: (key: SortKey) => void
}

const ARIA_SORT = { asc: 'ascending', desc: 'descending' } as const
const ARROWS = { asc: '▲', desc: '▼' } as const
const COLUMN_COUNT = 5
const CHECKBOX_WIDTH = 40

/** Mantine has no sortable header: its documentation builds it like this, a button inside the cell. */
function SortHeader({ title, sortKey, sort, numeric = false, onSort }: SortHeaderProps): ReactNode {
  const direction = sort?.key === sortKey ? sort.direction : null
  return (
    <Table.Th aria-sort={direction === null ? 'none' : ARIA_SORT[direction]} ta={numeric ? 'right' : undefined}>
      <UnstyledButton fw={700} fz="sm" onClick={() => { onSort(sortKey) }}>
        {title} <span aria-hidden="true">{direction === null ? '↕' : ARROWS[direction]}</span>
      </UnstyledButton>
    </Table.Th>
  )
}

function HeaderRow({ orders }: Props): ReactNode {
  const ids = orders.pageRows.map((order) => order.id)
  const chosen = ids.filter((id) => orders.selected.includes(id)).length
  return (
    <Table.Tr>
      <Table.Th w={CHECKBOX_WIDTH}>
        <Checkbox
          aria-label={SELECT_PAGE_LABEL}
          checked={ids.length > 0 && chosen === ids.length}
          indeterminate={chosen > 0 && chosen < ids.length}
          onChange={orders.togglePage}
        />
      </Table.Th>
      <SortHeader title={TEXT.customer} sortKey="customer" sort={orders.sort} onSort={orders.toggleSort} />
      <SortHeader title={TEXT.amount} sortKey="amount" sort={orders.sort} numeric onSort={orders.toggleSort} />
      <Table.Th>{TEXT.date}</Table.Th>
      <Table.Th>{TEXT.status}</Table.Th>
    </Table.Tr>
  )
}

function OrderRow({ order, orders }: Props & { readonly order: Order }): ReactNode {
  return (
    <Table.Tr>
      <Table.Td>
        <Checkbox
          aria-label={selectRowLabel(order.customer)}
          checked={orders.selected.includes(order.id)}
          onChange={() => { orders.toggleSelected(order.id) }}
        />
      </Table.Td>
      <Table.Th scope="row" fw={400}>{order.customer}</Table.Th>
      <Table.Td ta="right">{formatAmount(order.amount)}</Table.Td>
      <Table.Td>{order.date}</Table.Td>
      <Table.Td><StatusBadge status={order.status} /></Table.Td>
    </Table.Tr>
  )
}

export function OrdersTable({ orders }: Props): ReactNode {
  return (
    <Paper withBorder radius="md">
      <Table.ScrollContainer minWidth={600}>
        <Table aria-label={TEXT.tableLabel} highlightOnHover verticalSpacing="sm">
          <Table.Thead>
            <HeaderRow orders={orders} />
          </Table.Thead>
          <Table.Tbody>
            {orders.pageRows.map((order) => <OrderRow key={order.id} order={order} orders={orders} />)}
            {orders.pageRows.length === 0 && (
              <Table.Tr>
                <Table.Td colSpan={COLUMN_COUNT}>{ADMIN_TEXT.noOrders}</Table.Td>
              </Table.Tr>
            )}
          </Table.Tbody>
        </Table>
      </Table.ScrollContainer>
    </Paper>
  )
}
