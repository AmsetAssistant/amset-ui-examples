import {
  Button,
  Card,
  DurationField,
  Fieldset,
  LicensePlateField,
  NumberField,
  Slider,
  SocialSecurityField,
  Stack,
  TimeField,
  TimeRangeField,
  useNotifications,
  validatePlate,
  validateSocialSecurity,
  type TimeRange,
} from '@amset-ui/react'
import { useState, type FormEvent, type ReactNode } from 'react'

import { FormWithResult } from './FormWithResult'

interface Payroll {
  readonly socialSecurity: string
  readonly plate: string
  readonly salary: number
  readonly carAllowance: number
  readonly weeklyMinutes: number | null
  readonly shift: TimeRange | null
  readonly lunch: { readonly hour: number; readonly minute: number; readonly second: number } | null
}

type PayrollErrors = Partial<Record<keyof Payroll, string>>

const MINUTES_PER_HOUR = 60
const FULL_TIME_HOURS = 40
const INITIAL_PAYROLL: Payroll = {
  socialSecurity: '',
  plate: '',
  salary: 42000,
  carAllowance: 250,
  weeklyMinutes: FULL_TIME_HOURS * MINUTES_PER_HOUR,
  shift: { start: { hour: 9, minute: 0, second: 0 }, end: { hour: 17, minute: 30, second: 0 } },
  lunch: { hour: 13, minute: 30, second: 0 },
}

function payrollErrors(payroll: Payroll): PayrollErrors {
  const errors: { -readonly [K in keyof Payroll]?: string } = {}
  if (!validateSocialSecurity(payroll.socialSecurity)) errors.socialSecurity = 'Enter a valid Social Security number.'
  if (payroll.plate !== '' && !validatePlate(payroll.plate)) errors.plate = 'That plate is not a Spanish plate.'
  if (payroll.weeklyMinutes === null || payroll.weeklyMinutes === 0) errors.weeklyMinutes = 'Enter the contracted hours.'
  if (payroll.shift === null) errors.shift = 'Enter the shift.'
  return errors
}

/** Payroll details for Steven Buchanan, plus the company car he has been given. */
export function PayrollForm(): ReactNode {
  const notifications = useNotifications()
  const [payroll, setPayroll] = useState<Payroll>(INITIAL_PAYROLL)
  const [errors, setErrors] = useState<PayrollErrors>({})
  const [sent, setSent] = useState<Payroll | null>(null)
  const set = <K extends keyof Payroll>(key: K) => (value: Payroll[K]): void => setPayroll((old) => ({ ...old, [key]: value }))
  const submit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault()
    const found = payrollErrors(payroll)
    setErrors(found)
    if (Object.keys(found).length > 0) return
    setSent(payroll)
    notifications.show({ title: 'Payroll updated', text: 'Steven Buchanan, from January 2027', tone: 'success' })
  }
  return (
    <FormWithResult resultTitle="Payroll" result={sent}>
      <form onSubmit={submit} noValidate>
        <Card title="Company car & payroll" subtitle="Steven Buchanan · Operations" footer={<Button type="submit">Update payroll</Button>}>
          <PayrollFields payroll={payroll} errors={errors} set={set} />
        </Card>
      </form>
    </FormWithResult>
  )
}

type Setter = <K extends keyof Payroll>(key: K) => (value: Payroll[K]) => void

interface PayrollFieldsProps {
  readonly payroll: Payroll
  readonly errors: PayrollErrors
  readonly set: Setter
}

function PayrollFields({ payroll, errors, set }: PayrollFieldsProps): ReactNode {
  return (
    <Stack gap="lg">
      <Fieldset legend="Pay" columns={2}>
        <SocialSecurityField label="Social Security number" required value={payroll.socialSecurity} onChange={set('socialSecurity')} error={errors.socialSecurity} />
        <NumberField label="Gross annual salary" minValue={0} step={500} formatOptions={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} value={payroll.salary} onChange={set('salary')} />
      </Fieldset>
      <Fieldset legend="Company car" columns={2}>
        <LicensePlateField label="License plate" hint="Leave empty if he has no car" value={payroll.plate} onChange={set('plate')} error={errors.plate} />
        <Slider label="Monthly fuel allowance" minValue={0} maxValue={600} step={25} currency="EUR" format="currency" value={payroll.carAllowance} onChange={set('carAllowance')} />
      </Fieldset>
      <Fieldset legend="Working time" columns={2}>
        <DurationField label="Contracted hours per week" required value={payroll.weeklyMinutes} onChange={set('weeklyMinutes')} error={errors.weeklyMinutes} />
        <TimeField label="Lunch break starts" minuteStep={15} value={payroll.lunch} onChange={set('lunch')} />
        <TimeRangeField label="Shift" required minuteStep={15} value={payroll.shift} onChange={set('shift')} error={errors.shift} />
      </Fieldset>
    </Stack>
  )
}
