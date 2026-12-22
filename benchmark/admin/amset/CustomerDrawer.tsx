import { type ReactNode } from 'react'
import { Button, Checkbox, Drawer, TextArea, TextField } from '@amset-ui/react'

import { type CustomersAdmin } from '../shared/state.js'
import { ADMIN_TEXT } from '../shared/text.js'

interface Props {
  readonly customers: CustomersAdmin
}

const FORM_ID = 'edit-customer'

function CustomerFields({ customers }: Props): ReactNode {
  const { draft, setField } = customers
  return (
    <form id={FORM_ID} className="admin-form" noValidate onSubmit={customers.save}>
      <TextField label={ADMIN_TEXT.name} value={draft.name}
        onChange={(value) => { setField('name', value) }} />
      <TextField label={ADMIN_TEXT.email} value={draft.email}
        onChange={(value) => { setField('email', value) }} />
      <TextField label={ADMIN_TEXT.city} value={draft.city}
        onChange={(value) => { setField('city', value) }} />
      <Checkbox selected={draft.vip} onChange={(selected) => { setField('vip', selected) }}>
        {ADMIN_TEXT.vipCustomer}
      </Checkbox>
      <TextArea label={ADMIN_TEXT.notes} value={draft.notes}
        onChange={(value) => { setField('notes', value) }} />
    </form>
  )
}

export function CustomerDrawer({ customers }: Props): ReactNode {
  return (
    <Drawer
      title={ADMIN_TEXT.editCustomer}
      open={customers.editing !== null}
      onOpenChange={(open) => {
        if (!open) customers.close()
      }}
      actions={() => (
        <>
          <Button variant="outline" onPress={customers.close}>{ADMIN_TEXT.cancel}</Button>
          <Button type="submit" form={FORM_ID} variant="solid" tone="accent">{ADMIN_TEXT.save}</Button>
        </>
      )}
    >
      <CustomerFields customers={customers} />
    </Drawer>
  )
}
