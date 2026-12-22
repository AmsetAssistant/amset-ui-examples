import { type ReactNode } from 'react'

import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'

interface Props {
  readonly id: string
  readonly label: string
  readonly value: string
  readonly type?: 'text' | 'email' | 'search'
  readonly required?: boolean
  readonly error?: string
  readonly onChange: (value: string) => void
}

/** A text field as the documentation of shadcn builds it: `Field`, its label, the input and the error under it. */
export function TextField({ id, label, value, type = 'text', required = false, error, onChange }: Props): ReactNode {
  return (
    <Field data-invalid={error !== undefined}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Input
        id={id}
        type={type}
        required={required}
        value={value}
        aria-invalid={error !== undefined}
        onChange={(event) => { onChange(event.currentTarget.value) }}
      />
      <FieldError>{error}</FieldError>
    </Field>
  )
}
