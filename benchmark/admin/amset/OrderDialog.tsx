import { type ReactNode } from 'react'
import { Button, DatePicker, Dialog, NumberField, Select, TextField } from '@amset-ui/react'

import { STATUS_OPTIONS, TEXT, isOrderStatus } from '../../apps/shared/orders.js'
import { type OrdersAdmin } from '../shared/state.js'

interface Props {
  readonly orders: OrdersAdmin
}

interface DayParts {
  readonly year: number
  readonly month: number
  readonly day: number
}

const FORM_ID = 'new-order'
const STATUS_ITEMS = STATUS_OPTIONS.map((option) => ({ key: option.value, label: option.label }))

function toDay(value: string | null): DayParts | null {
  if (value === null) return null
  const [year, month, day] = value.split('-').map(Number)
  return year === undefined || month === undefined || day === undefined ? null : { year, month, day }
}

function fromDay(day: DayParts): string {
  return `${String(day.year)}-${String(day.month).padStart(2, '0')}-${String(day.day).padStart(2, '0')}`
}

function OrderFields({ orders }: Props): ReactNode {
  const { draft, errors, setField } = orders
  return (
    <form id={FORM_ID} className="admin-form" noValidate onSubmit={orders.submit}>
      <TextField label={TEXT.customer} required value={draft.customer} error={errors.customer}
        onChange={(value) => { setField('customer', value) }} />
      <TextField label={TEXT.email} required value={draft.email} error={errors.email}
        onChange={(value) => { setField('email', value) }} />
      <NumberField label={TEXT.amount} required value={draft.amount ?? Number.NaN} error={errors.amount}
        onChange={(value) => { setField('amount', Number.isNaN(value) ? null : value) }} />
      <DatePicker label={TEXT.date} required value={toDay(draft.date)} error={errors.date}
        onChange={(value) => { setField('date', fromDay(value)) }} />
      <Select label={TEXT.status} required options={STATUS_ITEMS} value={draft.status} error={errors.status}
        onChange={(key) => { setField('status', isOrderStatus(key) ? key : null) }} />
    </form>
  )
}

export function OrderDialog({ orders }: Props): ReactNode {
  return (
    <Dialog
      title={TEXT.formTitle}
      open={orders.dialogOpen}
      onOpenChange={(open) => {
        if (!open) orders.closeDialog()
      }}
      actions={() => (
        <>
          <Button variant="outline" onPress={orders.closeDialog}>{TEXT.cancel}</Button>
          <Button type="submit" form={FORM_ID} variant="solid" tone="accent">{TEXT.submit}</Button>
        </>
      )}
    >
      <OrderFields orders={orders} />
    </Dialog>
  )
}
