import { type ReactNode } from 'react'
import { Button, Checkbox, Drawer, Form, Input } from 'antd'

import { type CustomersAdmin } from '../shared/state.js'
import { ADMIN_TEXT } from '../shared/text.js'
import { Field } from './fields.js'

interface Props {
  readonly customers: CustomersAdmin
}

const NOTES_ROWS = 3
const IDS = {
  name: 'customer-name',
  email: 'customer-email',
  city: 'customer-city',
  notes: 'customer-notes',
} as const

function CustomerFields({ customers }: Props): ReactNode {
  const { draft, setField } = customers
  return (
    <Form layout="vertical" noValidate onFinish={() => { customers.save() }}>
      <Field id={IDS.name} label={ADMIN_TEXT.name}>
        <Input id={IDS.name} value={draft.name} onChange={(event) => { setField('name', event.target.value) }} />
      </Field>
      <Field id={IDS.email} label={ADMIN_TEXT.email}>
        <Input id={IDS.email} type="email" value={draft.email}
          onChange={(event) => { setField('email', event.target.value) }} />
      </Field>
      <Field id={IDS.city} label={ADMIN_TEXT.city}>
        <Input id={IDS.city} value={draft.city} onChange={(event) => { setField('city', event.target.value) }} />
      </Field>
      <Form.Item>
        <Checkbox checked={draft.vip} onChange={(event) => { setField('vip', event.target.checked) }}>
          {ADMIN_TEXT.vipCustomer}
        </Checkbox>
      </Form.Item>
      <Field id={IDS.notes} label={ADMIN_TEXT.notes}>
        <Input.TextArea id={IDS.notes} rows={NOTES_ROWS} value={draft.notes}
          onChange={(event) => { setField('notes', event.target.value) }} />
      </Field>
      <div className="admin-actions">
        <Button onClick={customers.close}>{ADMIN_TEXT.cancel}</Button>
        <Button type="primary" htmlType="submit">{ADMIN_TEXT.save}</Button>
      </div>
    </Form>
  )
}

/** The drawer is already a dialog for the library, named after its title. */
export function CustomerDrawer({ customers }: Props): ReactNode {
  return (
    <Drawer title={ADMIN_TEXT.editCustomer} open={customers.editing !== null} onClose={customers.close}>
      <CustomerFields customers={customers} />
    </Drawer>
  )
}
