import { type ReactNode } from 'react'
import { Button, Group, Modal, NumberInput, Select, TextInput } from '@mantine/core'
import { DatePickerInput } from '@mantine/dates'

import { STATUS_OPTIONS, TEXT, isOrderStatus } from '../../apps/shared/orders.js'
import { type OrdersAdmin } from '../shared/state.js'

interface Props {
  readonly orders: OrdersAdmin
}

const STATUS_DATA = STATUS_OPTIONS.map((option) => ({ value: option.value, label: option.label }))

function OrderFields({ orders }: Props): ReactNode {
  const { draft, errors, setField } = orders
  return (
    <>
      <TextInput label={TEXT.customer} required value={draft.customer} error={errors.customer}
        onChange={(event) => { setField('customer', event.currentTarget.value) }} />
      <TextInput label={TEXT.email} required type="email" value={draft.email} error={errors.email}
        onChange={(event) => { setField('email', event.currentTarget.value) }} />
      <NumberInput label={TEXT.amount} required min={0} decimalSeparator="," value={draft.amount ?? ''}
        error={errors.amount}
        onChange={(value) => { setField('amount', typeof value === 'number' ? value : null) }} />
      <DatePickerInput label={TEXT.date} required valueFormat="DD/MM/YYYY" value={draft.date} error={errors.date}
        onChange={(value) => { setField('date', value) }} />
      <Select label={TEXT.status} required data={STATUS_DATA} value={draft.status} error={errors.status}
        onChange={(value) => { setField('status', isOrderStatus(value) ? value : null) }} />
    </>
  )
}

/** Without the close button of the header: Mantine draws it with no accessible name, and Cancel already closes. */
export function OrderDialog({ orders }: Props): ReactNode {
  return (
    <Modal opened={orders.dialogOpen} onClose={orders.closeDialog} title={TEXT.formTitle} withCloseButton={false} centered>
      <form className="admin-form" noValidate onSubmit={orders.submit}>
        <OrderFields orders={orders} />
        <Group justify="flex-end" mt="md">
          <Button variant="default" onClick={orders.closeDialog}>{TEXT.cancel}</Button>
          <Button type="submit">{TEXT.submit}</Button>
        </Group>
      </form>
    </Modal>
  )
}
