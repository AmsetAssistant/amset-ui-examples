import { type ReactNode } from 'react'
import { ArrowDownIcon, ArrowUpDownIcon, ArrowUpIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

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
const SORT_ICON = { asc: ArrowUpIcon, desc: ArrowDownIcon } as const
const COLUMN_COUNT = 5

/** The sortable header of the data table of the documentation: a ghost button inside the cell. */
function SortHeader({ title, sortKey, sort, numeric = false, onSort }: SortHeaderProps): ReactNode {
  const direction = sort?.key === sortKey ? sort.direction : null
  const Icon = direction === null ? ArrowUpDownIcon : SORT_ICON[direction]
  return (
    <TableHead aria-sort={direction === null ? 'none' : ARIA_SORT[direction]} className={numeric ? 'text-right' : undefined}>
      <Button variant="ghost" size="sm" onClick={() => { onSort(sortKey) }}>
        {title} <Icon aria-hidden="true" />
      </Button>
    </TableHead>
  )
}

function HeaderRow({ orders }: Props): ReactNode {
  const ids = orders.pageRows.map((order) => order.id)
  const chosen = ids.filter((id) => orders.selected.includes(id)).length
  return (
    <TableRow>
      <TableHead className="w-10">
        <Checkbox
          aria-label={SELECT_PAGE_LABEL}
          checked={ids.length > 0 && chosen === ids.length}
          indeterminate={chosen > 0 && chosen < ids.length}
          onCheckedChange={() => { orders.togglePage() }}
        />
      </TableHead>
      <SortHeader title={TEXT.customer} sortKey="customer" sort={orders.sort} onSort={orders.toggleSort} />
      <SortHeader title={TEXT.amount} sortKey="amount" sort={orders.sort} numeric onSort={orders.toggleSort} />
      <TableHead>{TEXT.date}</TableHead>
      <TableHead>{TEXT.status}</TableHead>
    </TableRow>
  )
}

function OrderRow({ order, orders }: Props & { readonly order: Order }): ReactNode {
  const selected = orders.selected.includes(order.id)
  return (
    <TableRow data-state={selected ? 'selected' : undefined}>
      <TableCell>
        <Checkbox
          aria-label={selectRowLabel(order.customer)}
          checked={selected}
          onCheckedChange={() => { orders.toggleSelected(order.id) }}
        />
      </TableCell>
      <TableCell className="font-medium">{order.customer}</TableCell>
      <TableCell className="text-right">{formatAmount(order.amount)}</TableCell>
      <TableCell>{order.date}</TableCell>
      <TableCell><StatusBadge status={order.status} /></TableCell>
    </TableRow>
  )
}

export function OrdersTable({ orders }: Props): ReactNode {
  return (
    <Table aria-label={TEXT.tableLabel}>
      <TableHeader>
        <HeaderRow orders={orders} />
      </TableHeader>
      <TableBody>
        {orders.pageRows.map((order) => <OrderRow key={order.id} order={order} orders={orders} />)}
        {orders.pageRows.length === 0 && (
          <TableRow>
            <TableCell colSpan={COLUMN_COUNT} className="h-24 text-center">{ADMIN_TEXT.noOrders}</TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  )
}
