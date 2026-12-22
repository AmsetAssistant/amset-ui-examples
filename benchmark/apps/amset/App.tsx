import { type ReactNode } from 'react'
import {
  Button,
  DatePicker,
  Dialog,
  LocaleProvider,
  NumberField,
  Select,
  Table,
  Text,
  TextField,
  Title,
  type TableColumn,
} from '@amset-ui/react'

import {
  PAGE_SIZE,
  PAGE_SIZES,
  STATUS_OPTIONS,
  TEXT,
  formatAmount,
  isOrderStatus,
  removeLabel,
  removeTitle,
  statusLabel,
  type Order,
} from '../shared/orders.js'
import { useOrders } from '../shared/useOrders.js'

interface DayParts {
  readonly year: number
  readonly month: number
  readonly day: number
}

const STATUS_ITEMS = STATUS_OPTIONS.map((option) => ({ key: option.value, label: option.label }))

/** Since 0.46 the library speaks English by default; Spanish ships inside each component and is requested here. */
const LOCALE = 'es-ES'

function toDay(value: string | null): DayParts | null {
  if (value === null) return null
  const [year, month, day] = value.split('-').map(Number)
  return year === undefined || month === undefined || day === undefined ? null : { year, month, day }
}

function fromDay(day: DayParts): string {
  return `${String(day.year)}-${String(day.month).padStart(2, '0')}-${String(day.day).padStart(2, '0')}`
}

function Orders(): ReactNode {
  const screen = useOrders()
  const { draft, errors } = screen

  const columns: readonly TableColumn<Order>[] = [
    { key: 'customer', title: TEXT.customer, sortable: true, rowHeader: true },
    { key: 'amount', title: TEXT.amount, sortable: true, numeric: true, render: (order) => formatAmount(order.amount) },
    { key: 'date', title: TEXT.date },
    { key: 'status', title: TEXT.status, render: (order) => statusLabel(order.status) },
    {
      key: 'actions',
      title: TEXT.actions,
      render: (order) => (
        <Button size="sm" variant="ghost" tone="error" aria-label={removeLabel(order)}
          onPress={() => { screen.askRemoval(order) }}>
          {TEXT.remove}
        </Button>
      ),
    },
  ]

  return (
    <main className="page">
      <Title level={1}>{TEXT.title}</Title>
      <form className="order-form" noValidate onSubmit={screen.submit} aria-labelledby="form-title">
        <Title level={2} id="form-title">{TEXT.formTitle}</Title>
        <TextField label={TEXT.customer} required value={draft.customer} error={errors.customer}
          onChange={(value) => { screen.setField('customer', value) }} />
        <TextField label={TEXT.email} required value={draft.email} error={errors.email}
          onChange={(value) => { screen.setField('email', value) }} />
        <NumberField label={TEXT.amount} required value={draft.amount ?? Number.NaN} error={errors.amount}
          onChange={(value) => { screen.setField('amount', Number.isNaN(value) ? null : value) }} />
        <DatePicker label={TEXT.date} required value={toDay(draft.date)} error={errors.date}
          onChange={(value) => { screen.setField('date', fromDay(value)) }} />
        <Select label={TEXT.status} required options={STATUS_ITEMS} value={draft.status} error={errors.status}
          onChange={(key) => { screen.setField('status', isOrderStatus(key) ? key : null) }} />
        <Button type="submit" variant="solid" tone="accent">{TEXT.submit}</Button>
      </form>
      <div role="status" className="announcement"><Text>{screen.announcement}</Text></div>
      <Table label={TEXT.tableLabel} rows={screen.orders} rowKey={(order) => order.id} columns={columns}
        pagination={{ size: PAGE_SIZE, sizes: PAGE_SIZES, page: screen.page, onPageChange: screen.setPage }} />
      <Dialog kind="alert" title={TEXT.removeTitle} open={screen.pendingRemoval !== null}
        description={screen.pendingRemoval === null ? '' : removeTitle(screen.pendingRemoval)}
        onOpenChange={(open) => { if (!open) screen.cancelRemoval() }}
        actions={() => (
          <>
            <Button variant="outline" onPress={screen.cancelRemoval}>{TEXT.cancel}</Button>
            <Button tone="error" onPress={screen.confirmRemoval}>{TEXT.remove}</Button>
          </>
        )} />
    </main>
  )
}

export function App(): ReactNode {
  return (
    <LocaleProvider locale={LOCALE}>
      <Orders />
    </LocaleProvider>
  )
}
