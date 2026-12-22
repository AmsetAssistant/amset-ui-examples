import { useState, type ReactNode } from 'react'
import { format, parseISO } from 'date-fns'
import { CalendarIcon } from 'lucide-react'
import { es } from 'react-day-picker/locale'

import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'

interface Props {
  readonly id: string
  readonly label: string
  /** The day as `yyyy-MM-dd`, or `null` when there is none. */
  readonly value: string | null
  readonly error?: string
  readonly onChange: (value: string) => void
}

const STORED_DATE = 'yyyy-MM-dd'
const SHOWN_DATE = 'dd/MM/yyyy'

/**
 * The date picker of the documentation of shadcn: a `Popover` with a `Calendar` inside, opened by a button that shows
 * the chosen day. The calendar is `required`, so a day cannot be unchosen and the button never stays empty.
 */
export function DateField({ id, label, value, error, onChange }: Props): ReactNode {
  const [open, setOpen] = useState(false)
  const chosen = value === null ? undefined : parseISO(value)

  function handleSelect(day: Date): void {
    onChange(format(day, STORED_DATE))
    setOpen(false)
  }

  return (
    <Field data-invalid={error !== undefined}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <Button id={id} variant="outline" className="justify-start font-normal" aria-invalid={error !== undefined} />
          }
        >
          <CalendarIcon aria-hidden="true" />
          {chosen === undefined ? label : format(chosen, SHOWN_DATE)}
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar mode="single" required locale={es} selected={chosen} defaultMonth={chosen} onSelect={handleSelect} />
        </PopoverContent>
      </Popover>
      <FieldError>{error}</FieldError>
    </Field>
  )
}
