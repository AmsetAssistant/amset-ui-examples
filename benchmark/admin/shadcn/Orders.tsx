import { type ReactNode } from 'react'

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'

import { STATUS_OPTIONS, TEXT, isOrderStatus, pageCount } from '../../apps/shared/orders.js'
import { type OrdersAdmin } from '../shared/state.js'
import { ADMIN_TEXT, removeQuestion } from '../shared/text.js'
import { OrderDialog } from './OrderDialog.js'
import { OrdersTable } from './OrdersTable.js'
import { SelectField } from './SelectField.js'
import { TextField } from './TextField.js'

interface Props {
  readonly orders: OrdersAdmin
}

const ALL = 'all'
const FILTER_ITEMS = [
  { value: ALL, label: ADMIN_TEXT.allStatuses },
  ...STATUS_OPTIONS.map((option) => ({ value: option.value, label: option.label })),
]

function RemovalDialog({ orders }: Props): ReactNode {
  return (
    <AlertDialog open={orders.confirmingRemoval} onOpenChange={(open) => { if (!open) orders.cancelRemoval() }}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{ADMIN_TEXT.removeManyTitle}</AlertDialogTitle>
          <AlertDialogDescription>{removeQuestion(orders.selected.length)}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{TEXT.cancel}</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={orders.confirmRemoval}>{TEXT.remove}</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

function Toolbar({ orders }: Props): ReactNode {
  return (
    <div className="admin-toolbar">
      <TextField id="order-search" label={ADMIN_TEXT.searchOrder} type="search" value={orders.search}
        onChange={orders.setSearch} />
      <SelectField id="order-filter" label={ADMIN_TEXT.filterByStatus} items={FILTER_ITEMS} value={orders.statusFilter}
        onChange={(value) => { orders.setStatusFilter(isOrderStatus(value) ? value : ALL) }} />
      <div className="admin-toolbar-end">
        <Button variant="destructive" disabled={orders.selected.length === 0} onClick={orders.askRemoval}>
          {ADMIN_TEXT.removeSelected}
        </Button>
      </div>
    </div>
  )
}

/** The generator was not asked for `pagination`: the two buttons are the ones of the data table of the documentation. */
function Pages({ orders }: Props): ReactNode {
  const pages = pageCount(orders.sorted.length, orders.pageSize)
  return (
    <nav className="flex items-center justify-end gap-2 border-t p-2" aria-label={TEXT.pagination}>
      <span className="mr-2 text-sm tabular-nums">{`${String(orders.page)} / ${String(pages)}`}</span>
      <Button variant="outline" size="sm" disabled={orders.page <= 1}
        onClick={() => { orders.setPage(orders.page - 1) }}>
        {TEXT.previousPage}
      </Button>
      <Button variant="outline" size="sm" disabled={orders.page >= pages}
        onClick={() => { orders.setPage(orders.page + 1) }}>
        {TEXT.nextPage}
      </Button>
    </nav>
  )
}

export function Orders({ orders }: Props): ReactNode {
  return (
    <div className="admin-page">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">{ADMIN_TEXT.orders}</h1>
        <Button onClick={orders.openDialog}>{ADMIN_TEXT.newOrder}</Button>
      </div>
      <Toolbar orders={orders} />
      <div className="rounded-lg border">
        <OrdersTable orders={orders} />
        <Pages orders={orders} />
      </div>
      <OrderDialog orders={orders} />
      <RemovalDialog orders={orders} />
    </div>
  )
}
