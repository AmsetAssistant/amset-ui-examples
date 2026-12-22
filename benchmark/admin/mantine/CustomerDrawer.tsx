import { type ReactNode } from 'react'
import { Button, Checkbox, Drawer, Group, TextInput, Textarea } from '@mantine/core'

import { type CustomersAdmin } from '../shared/state.js'
import { ADMIN_TEXT } from '../shared/text.js'

interface Props {
  readonly customers: CustomersAdmin
}

function CustomerFields({ customers }: Props): ReactNode {
  const { draft, setField } = customers
  return (
    <>
      <TextInput label={ADMIN_TEXT.name} value={draft.name}
        onChange={(event) => { setField('name', event.currentTarget.value) }} />
      <TextInput label={ADMIN_TEXT.email} type="email" value={draft.email}
        onChange={(event) => { setField('email', event.currentTarget.value) }} />
      <TextInput label={ADMIN_TEXT.city} value={draft.city}
        onChange={(event) => { setField('city', event.currentTarget.value) }} />
      <Checkbox label={ADMIN_TEXT.vipCustomer} checked={draft.vip}
        onChange={(event) => { setField('vip', event.currentTarget.checked) }} />
      <Textarea label={ADMIN_TEXT.notes} autosize minRows={3} value={draft.notes}
        onChange={(event) => { setField('notes', event.currentTarget.value) }} />
    </>
  )
}

/** Without the close button of the header: Mantine draws it with no accessible name, and Cancel already closes. */
export function CustomerDrawer({ customers }: Props): ReactNode {
  return (
    <Drawer
      opened={customers.editing !== null}
      onClose={customers.close}
      title={ADMIN_TEXT.editCustomer}
      position="right"
      withCloseButton={false}
    >
      <form className="admin-form" noValidate onSubmit={customers.save}>
        <CustomerFields customers={customers} />
        <Group justify="flex-end" mt="md">
          <Button variant="default" onClick={customers.close}>{ADMIN_TEXT.cancel}</Button>
          <Button type="submit">{ADMIN_TEXT.save}</Button>
        </Group>
      </form>
    </Drawer>
  )
}
