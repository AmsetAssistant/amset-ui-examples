import { type ReactNode } from 'react'
import { DatePicker, Form, Input, InputNumber, Modal, Select } from 'antd'
import dayjs from 'dayjs'

import { STATUS_OPTIONS, TEXT, isOrderStatus } from '../../apps/shared/orders.js'
import { type OrdersAdmin } from '../shared/state.js'
import { Field, fieldProps, requiredMark } from './fields.js'

interface Props {
  readonly orders: OrdersAdmin
}

const STATUS_DATA = STATUS_OPTIONS.map((option) => ({ value: option.value, label: option.label }))
const FULL_WIDTH = { width: '100%' }
const DATE_FORMAT = 'DD/MM/YYYY'
const DAY_FORMAT = 'YYYY-MM-DD'
const IDS = {
  customer: 'order-customer',
  email: 'order-email',
  amount: 'order-amount',
  date: 'order-date',
  status: 'order-status',
} as const

function OrderFields({ orders }: Props): ReactNode {
  const { draft, errors, setField } = orders
  return (
    <>
      <Field id={IDS.customer} label={TEXT.customer} required error={errors.customer}>
        <Input {...fieldProps(IDS.customer, errors.customer)} value={draft.customer}
          onChange={(event) => { setField('customer', event.target.value) }} />
      </Field>
      <Field id={IDS.email} label={TEXT.email} required error={errors.email}>
        <Input {...fieldProps(IDS.email, errors.email)} type="email" value={draft.email}
          onChange={(event) => { setField('email', event.target.value) }} />
      </Field>
      <Field id={IDS.amount} label={TEXT.amount} required error={errors.amount}>
        <InputNumber {...fieldProps(IDS.amount, errors.amount)} style={FULL_WIDTH} decimalSeparator=","
          value={draft.amount} onChange={(value) => { setField('amount', value) }} />
      </Field>
      <Field id={IDS.date} label={TEXT.date} required error={errors.date}>
        <DatePicker {...fieldProps(IDS.date, errors.date)} style={FULL_WIDTH} format={DATE_FORMAT}
          value={draft.date === null ? null : dayjs(draft.date)}
          onChange={(value) => { setField('date', value === null ? null : value.format(DAY_FORMAT)) }} />
      </Field>
      <Field id={IDS.status} label={TEXT.status} required error={errors.status}>
        <Select {...fieldProps(IDS.status, errors.status)} options={STATUS_DATA} value={draft.status}
          onChange={(value: string) => { setField('status', isOrderStatus(value) ? value : null) }} />
      </Field>
    </>
  )
}

/** The form in a modal of the documentation: the form wraps the whole dialog and its OK button is the submit one. */
export function OrderDialog({ orders }: Props): ReactNode {
  return (
    <Modal open={orders.dialogOpen} title={TEXT.formTitle} okText={TEXT.submit} cancelText={TEXT.cancel}
      okButtonProps={{ htmlType: 'submit' }} onCancel={orders.closeDialog}
      modalRender={(dialog) => (
        <Form layout="vertical" noValidate requiredMark={requiredMark} onFinish={() => { orders.submit() }}>{dialog}</Form>
      )}>
      <OrderFields orders={orders} />
    </Modal>
  )
}
