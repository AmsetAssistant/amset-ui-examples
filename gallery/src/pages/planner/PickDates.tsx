import {
  Card,
  DatePicker,
  DateRangePicker,
  DateTimePicker,
  DateTimeRangePicker,
  Grid,
  GridItem,
  JsonViewer,
  MonthPicker,
  MultiDatePicker,
  MultiMonthPicker,
  QuarterPicker,
  Stack,
  WeekPicker,
  YearPicker,
  type DateTimeRange,
  type DateRangePickerProps,
} from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

type PlainDate = NonNullable<DateRangePickerProps['minValue']>
interface DateRange { readonly start: PlainDate; readonly end: PlainDate }

const TODAY_DATE: PlainDate = { year: 2026, month: 12, day: 15 }
const SATURDAY = 6
const SUNDAY = 0

function isWeekendDay(date: PlainDate): boolean {
  const weekday = new Date(Date.UTC(date.year, date.month - 1, date.day)).getUTCDay()
  return weekday === SATURDAY || weekday === SUNDAY
}

function isoOf(date: PlainDate | null): string | null {
  return date === null ? null : `${date.year}-${String(date.month).padStart(2, '0')}-${String(date.day).padStart(2, '0')}`
}

interface Picked {
  readonly delivery: PlainDate | null
  readonly campaign: DateRange | null
  readonly meeting: string | null
  readonly maintenance: DateTimeRange | null
  readonly reportMonth: string | null
  readonly holidays: readonly PlainDate[]
  readonly audits: readonly string[]
  readonly quarter: string | null
  readonly sprint: string | null
  readonly fiscalYear: string | null
}

const START: Picked = {
  delivery: { year: 2026, month: 12, day: 22 },
  campaign: { start: { year: 2027, month: 1, day: 7 }, end: { year: 2027, month: 1, day: 31 } },
  meeting: '2026-12-17T10:30',
  maintenance: { start: '2026-12-19T22:00', end: '2026-12-20T02:00' },
  reportMonth: '2026-11',
  holidays: [{ year: 2026, month: 12, day: 24 }, { year: 2026, month: 12, day: 31 }],
  audits: ['2027-03', '2027-09'],
  quarter: '2026-Q4',
  sprint: '2026-W51',
  fiscalYear: '2027',
}

type Setter = <K extends keyof Picked>(key: K) => (value: Picked[K]) => void

/** The picks as the server stores them: plain ISO strings. */
function saved(picked: Picked): unknown {
  const { campaign } = picked
  return {
    ...picked,
    delivery: isoOf(picked.delivery),
    campaign: campaign === null ? null : { from: isoOf(campaign.start), to: isoOf(campaign.end) },
    holidays: picked.holidays.map(isoOf),
  }
}

/** One picker per kind of date the team asks for, each with what it is used for. */
export function PickDates(): ReactNode {
  const [picked, setPicked] = useState<Picked>(START)
  const set: Setter = (key) => (value) => setPicked((old) => ({ ...old, [key]: value }))
  return (
    <Grid fixed columns={12} gap="lg" align="start">
      <GridItem span={{ base: 12, xl: 8 }}>
        <Card title="Pick dates" subtitle="Every date the planning team asks for, with what it is for">
          <Pickers picked={picked} set={set} />
        </Card>
      </GridItem>
      <GridItem span={{ base: 12, xl: 4 }}>
        <Card title="What gets saved" subtitle="Updates as you pick">
          <JsonViewer label="Chosen dates" value={saved(picked)} defaultOpenDepth={2} />
        </Card>
      </GridItem>
    </Grid>
  )
}

function Pickers({ picked, set }: { readonly picked: Picked; readonly set: Setter }): ReactNode {
  return (
    <Stack gap="lg">
      <Grid columns={2} gap="md" min="16rem">
        <DatePicker label="Delivery date" hint="Weekdays only, from today" minValue={TODAY_DATE} isDateUnavailable={isWeekendDay} value={picked.delivery} onChange={set('delivery')} />
        <DateRangePicker label="Winter campaign" hint="Runs at least a week" minDays={7} value={picked.campaign} onChange={set('campaign')} />
        <MonthPicker label="Reporting month" hint="For the sales report" value={picked.reportMonth} onChange={set('reportMonth')} />
        <MultiDatePicker label="Office closed" hint="Extra days off for everyone" value={picked.holidays} onChange={set('holidays')} />
        <MultiMonthPicker label="Audit months" hint="Up to four per year" maxSelected={4} value={picked.audits} onChange={set('audits')} />
        <QuarterPicker label="Quarter to close" hint="For the VAT return" value={picked.quarter} onChange={set('quarter')} />
        <WeekPicker label="Sprint week" hint="When the checkout work ships" value={picked.sprint} onChange={set('sprint')} />
        <YearPicker label="Fiscal year" hint="Budget being prepared" minYear={2024} maxYear={2030} value={picked.fiscalYear} onChange={set('fiscalYear')} />
      </Grid>
      <DateTimePicker label="Meeting with Ernst Handel" hint="In Madrid time" timeZone="Europe/Madrid" minuteStep={15} value={picked.meeting} onChange={set('meeting')} />
      <DateTimeRangePicker label="Maintenance window" hint="The shop is offline meanwhile" minuteStep={30} value={picked.maintenance} onChange={set('maintenance')} />
    </Stack>
  )
}
