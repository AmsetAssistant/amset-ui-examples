import { type ReactNode } from 'react'
import {
  Checkbox,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TableSortLabel,
} from '@mui/material'

import { PAGE_SIZES, TEXT, formatAmount, type Order, type SortKey } from '../../apps/shared/orders.js'
import { type OrdersAdmin } from '../shared/state.js'
import { ADMIN_TEXT, SELECT_PAGE_LABEL, selectRowLabel } from '../shared/text.js'
import { StatusChip } from './StatusChip.js'

interface Props {
  readonly orders: OrdersAdmin
}

interface SortHeaderProps extends Props {
  readonly sortKey: SortKey
  readonly title: string
  readonly numeric?: boolean
}

interface RowProps extends Props {
  readonly order: Order
}

const COLUMN_COUNT = 5

/** The library names the page buttons in its own words; the walkthrough looks for the shared ones. */
function pageLabel(type: 'first' | 'last' | 'next' | 'previous'): string {
  return type === 'next' ? TEXT.nextPage : type === 'previous' ? TEXT.previousPage : type
}

function SortHeader({ orders, sortKey, title, numeric = false }: SortHeaderProps): ReactNode {
  const direction = orders.sort !== null && orders.sort.key === sortKey ? orders.sort.direction : null
  return (
    <TableCell align={numeric ? 'right' : 'left'} sortDirection={direction ?? false}>
      <TableSortLabel active={direction !== null} direction={direction ?? 'asc'}
        onClick={() => { orders.toggleSort(sortKey) }}>
        {title}
      </TableSortLabel>
    </TableCell>
  )
}

function HeadRow({ orders }: Props): ReactNode {
  const pageIds = orders.pageRows.map((order) => order.id)
  const chosen = pageIds.filter((id) => orders.selected.includes(id)).length
  return (
    <TableRow>
      <TableCell padding="checkbox">
        <Checkbox indeterminate={chosen > 0 && chosen < pageIds.length} checked={chosen > 0 && chosen === pageIds.length}
          onChange={orders.togglePage} slotProps={{ input: { 'aria-label': SELECT_PAGE_LABEL } }} />
      </TableCell>
      <SortHeader orders={orders} sortKey="customer" title={TEXT.customer} />
      <SortHeader orders={orders} sortKey="amount" title={TEXT.amount} numeric />
      <TableCell>{TEXT.date}</TableCell>
      <TableCell>{TEXT.status}</TableCell>
    </TableRow>
  )
}

function OrderRow({ orders, order }: RowProps): ReactNode {
  const selected = orders.selected.includes(order.id)
  return (
    <TableRow hover selected={selected}>
      <TableCell padding="checkbox">
        <Checkbox checked={selected} onChange={() => { orders.toggleSelected(order.id) }}
          slotProps={{ input: { 'aria-label': selectRowLabel(order.customer) } }} />
      </TableCell>
      <TableCell component="th" scope="row">{order.customer}</TableCell>
      <TableCell align="right">{formatAmount(order.amount)}</TableCell>
      <TableCell>{order.date}</TableCell>
      <TableCell><StatusChip status={order.status} /></TableCell>
    </TableRow>
  )
}

function EmptyRow(): ReactNode {
  return (
    <TableRow>
      <TableCell colSpan={COLUMN_COUNT} align="center">{ADMIN_TEXT.noOrders}</TableCell>
    </TableRow>
  )
}

export function OrdersTable({ orders }: Props): ReactNode {
  return (
    <Paper>
      <TableContainer>
        <Table aria-label={TEXT.tableLabel}>
          <TableHead>
            <HeadRow orders={orders} />
          </TableHead>
          <TableBody>
            {orders.pageRows.map((order) => <OrderRow key={order.id} orders={orders} order={order} />)}
            {orders.pageRows.length === 0 ? <EmptyRow /> : null}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination component="div" count={orders.filtered.length} page={orders.page - 1}
        rowsPerPage={orders.pageSize} rowsPerPageOptions={[...PAGE_SIZES]} getItemAriaLabel={pageLabel}
        onPageChange={(_, page) => { orders.setPage(page + 1) }}
        onRowsPerPageChange={(event) => { orders.setPageSize(Number(event.target.value)) }} />
    </Paper>
  )
}
