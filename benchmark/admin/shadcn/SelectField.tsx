import { type ReactNode } from 'react'

import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

interface Item {
  readonly value: string
  readonly label: string
}

interface Props {
  readonly id: string
  readonly label: string
  readonly items: readonly Item[]
  readonly value: string | null
  readonly error?: string
  readonly onChange: (value: string | null) => void
}

/** A select as the documentation of shadcn builds it: `Field`, its label and the trigger the label points to. */
export function SelectField({ id, label, items, value, error, onChange }: Props): ReactNode {
  return (
    <Field data-invalid={error !== undefined}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Select items={items} value={value} onValueChange={onChange}>
        <SelectTrigger id={id} className="w-full" aria-invalid={error !== undefined}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {items.map((item) => <SelectItem key={item.value} value={item.value}>{item.label}</SelectItem>)}
          </SelectGroup>
        </SelectContent>
      </Select>
      <FieldError>{error}</FieldError>
    </Field>
  )
}
