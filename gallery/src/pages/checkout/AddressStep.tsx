import { AddressField, Grid, MaskInput, Stack, TextField, type AddressErrors, type PostalAddress } from '@amset-ui/react'
import type { ReactNode } from 'react'

export interface Contact {
  readonly name: string
  readonly phone: string
}

export type ContactErrors = Partial<Record<keyof Contact, string>>

/** Digits in a full US phone number. */
const PHONE_DIGITS = 10

/** What is wrong with the name and phone, or an empty object. */
export function contactErrors(contact: Contact): ContactErrors {
  const errors: { name?: string; phone?: string } = {}
  if (contact.name.trim() === '') errors.name = 'Enter the name on the parcel.'
  if (contact.phone.length !== PHONE_DIGITS) errors.phone = 'The carrier texts this number on delivery day.'
  return errors
}

interface AddressStepProps {
  readonly contact: Contact
  readonly onContact: (contact: Contact) => void
  readonly contactErrors: ContactErrors
  readonly address: PostalAddress
  readonly onAddress: (address: PostalAddress) => void
  readonly addressErrors: AddressErrors
}

/** Step 1: who receives the parcel and where. */
export function AddressStep(props: AddressStepProps): ReactNode {
  const { contact, onContact } = props
  return (
    <Stack gap="md">
      <Grid min="14rem" gap="md">
        <TextField
          label="Full name"
          autoComplete="shipping name"
          required
          value={contact.name}
          onChange={(name) => onContact({ ...contact, name })}
          error={props.contactErrors.name}
        />
        <MaskInput
          label="Phone"
          mask="(999) 999-9999"
          autoComplete="shipping tel-national"
          inputMode="tel"
          required
          value={contact.phone}
          onChange={(phone) => onContact({ ...contact, phone })}
          error={props.contactErrors.phone}
        />
      </Grid>
      <AddressField label="Shipping address" section="shipping" value={props.address} onChange={props.onAddress} errors={props.addressErrors} />
    </Stack>
  )
}
