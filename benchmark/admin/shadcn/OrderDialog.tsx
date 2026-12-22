import { type ReactNode } from 'react'

import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'

import { STATUS_OPTIONS, TEXT, isOrderStatus } from '../../apps/shared/orders.js'
import { type OrdersAdmin } from '../shared/state.js'
import { DateField } from './DateField.js'
import { SelectField } from './SelectField.js'
import { TextField } from './TextField.js'

interface Props {
  readonly orders: OrdersAdmin
}

const STATUS_ITEMS = STATUS_OPTIONS.map((option) => ({ value: option.value, label: option.label }))

function amountOf(text: string): number | null {
  return text === '' ? null : Number(text)
}

function AmountField({ orders }: Props): ReactNode {
  const { draft, errors, setField } = orders
  return (
    <Field data-invalid={errors.amount !== undefined}>
      <FieldLabel htmlFor="order-amount">{TEXT.amount}</FieldLabel>
      <Input
        id="order-amount"
        type="number"
        inputMode="decimal"
        step="0.01"
        required
        value={draft.amount ?? ''}
        aria-invalid={errors.amount !== undefined}
        onChange={(event) => { setField('amount', amountOf(event.currentTarget.value)) }}
      />
      <FieldError>{errors.amount}</FieldError>
    </Field>
  )
}

function OrderFields({ orders }: Props): ReactNode {
  const { draft, errors, setField } = orders
  return (
    <FieldGroup>
      <TextField id="order-customer" label={TEXT.customer} required value={draft.customer} error={errors.customer}
        onChange={(value) => { setField('customer', value) }} />
      <TextField id="order-email" label={TEXT.email} type="email" required value={draft.email} error={errors.email}
        onChange={(value) => { setField('email', value) }} />
      <AmountField orders={orders} />
      <DateField id="order-date" label={TEXT.date} value={draft.date} error={errors.date}
        onChange={(value) => { setField('date', value) }} />
      <SelectField id="order-status" label={TEXT.status} items={STATUS_ITEMS} value={draft.status}
        error={errors.status}
        onChange={(value) => { setField('status', isOrderStatus(value) ? value : null) }} />
    </FieldGroup>
  )
}

/**
 * Without the cross of the corner: the generated dialog names it in English («Close») and offers no way to say it
 * otherwise, and Cancel already closes.
 */
export function OrderDialog({ orders }: Props): ReactNode {
  return (
    <Dialog open={orders.dialogOpen} onOpenChange={(open) => { if (!open) orders.closeDialog() }}>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>{TEXT.formTitle}</DialogTitle>
        </DialogHeader>
        <form className="grid gap-4" noValidate onSubmit={orders.submit}>
          <OrderFields orders={orders} />
          <DialogFooter>
            <Button type="button" variant="outline" onClick={orders.closeDialog}>{TEXT.cancel}</Button>
            <Button type="submit">{TEXT.submit}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
