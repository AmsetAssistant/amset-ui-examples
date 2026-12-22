import { type ReactNode } from 'react'

import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Sheet, SheetContent, SheetFooter, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Textarea } from '@/components/ui/textarea'

import { type CustomersAdmin } from '../shared/state.js'
import { ADMIN_TEXT } from '../shared/text.js'
import { TextField } from './TextField.js'

interface Props {
  readonly customers: CustomersAdmin
}

function CustomerFields({ customers }: Props): ReactNode {
  const { draft, setField } = customers
  return (
    <FieldGroup className="px-4">
      <TextField id="customer-name" label={ADMIN_TEXT.name} value={draft.name}
        onChange={(value) => { setField('name', value) }} />
      <TextField id="customer-email" label={ADMIN_TEXT.email} type="email" value={draft.email}
        onChange={(value) => { setField('email', value) }} />
      <TextField id="customer-city" label={ADMIN_TEXT.city} value={draft.city}
        onChange={(value) => { setField('city', value) }} />
      <Field orientation="horizontal">
        <Checkbox id="customer-vip" checked={draft.vip} onCheckedChange={(checked) => { setField('vip', checked) }} />
        <FieldLabel htmlFor="customer-vip" className="font-normal">{ADMIN_TEXT.vipCustomer}</FieldLabel>
      </Field>
      <Field>
        <FieldLabel htmlFor="customer-notes">{ADMIN_TEXT.notes}</FieldLabel>
        <Textarea id="customer-notes" value={draft.notes}
          onChange={(event) => { setField('notes', event.currentTarget.value) }} />
      </Field>
    </FieldGroup>
  )
}

/**
 * Without the cross of the corner: the generated sheet names it in English («Close») and offers no way to say it
 * otherwise, and Cancel already closes.
 */
export function CustomerDrawer({ customers }: Props): ReactNode {
  return (
    <Sheet open={customers.editing !== null} onOpenChange={(open) => { if (!open) customers.close() }}>
      <SheetContent showCloseButton={false}>
        <SheetHeader>
          <SheetTitle>{ADMIN_TEXT.editCustomer}</SheetTitle>
        </SheetHeader>
        <form className="flex flex-1 flex-col gap-4" noValidate onSubmit={customers.save}>
          <CustomerFields customers={customers} />
          <SheetFooter>
            <Button type="submit">{ADMIN_TEXT.save}</Button>
            <Button type="button" variant="outline" onClick={customers.close}>{ADMIN_TEXT.cancel}</Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  )
}
