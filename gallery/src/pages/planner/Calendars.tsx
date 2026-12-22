import { Calendar, Card, Grid, GridItem, MonthCalendar, Stack, Text, YearAgenda } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { YEAR_EVENTS } from '../../data/planner'
import { shortDate, TODAY } from '../../data/today'

interface PlainDate { readonly year: number; readonly month: number; readonly day: number }

const RELEASES_ON = (day: string): number => YEAR_EVENTS.filter((event) => event.date === day).length

function isoOf(date: PlainDate): string {
  return `${date.year}-${String(date.month).padStart(2, '0')}-${String(date.day).padStart(2, '0')}`
}

/** The year of releases, a day picker for the next payday and the months already paid. */
export function Calendars(): ReactNode {
  const [releaseDay, setReleaseDay] = useState<string>(TODAY)
  const [payday, setPayday] = useState<PlainDate>({ year: 2026, month: 12, day: 30 })
  const [paidMonths, setPaidMonths] = useState<readonly string[]>(['2026-09', '2026-10', '2026-11'])
  const releases = RELEASES_ON(releaseDay)
  return (
    <Grid fixed columns={12} gap="lg" align="start">
      <GridItem span={{ base: 12, xl: 8 }}>
        <Card title="Releases in 2026" subtitle={`${shortDate(releaseDay)}: ${releases === 0 ? 'no release' : `${releases} ${releases === 1 ? 'release' : 'releases'}`}`}>
          <YearAgenda label="Releases in 2026" events={YEAR_EVENTS} initialYear={2026} selectedDay={releaseDay} onDaySelect={setReleaseDay} />
        </Card>
      </GridItem>
      <GridItem span={{ base: 12, xl: 4 }}>
        <Stack gap="lg">
          <Card title="December payday" subtitle={`Salaries go out on ${shortDate(isoOf(payday))}`}>
            <Calendar label="December payday" value={payday} onChange={(day: PlainDate) => setPayday(day)} highlightWeekends />
          </Card>
          <Card title="Payroll closed" subtitle={`${paidMonths.length} months already paid`}>
            <MonthCalendar label="Payroll months closed" multiple defaultYear={2026} value={paidMonths} onChange={(months: readonly string[]) => setPaidMonths(months)} />
          </Card>
          <Text textStyle="caption" ink="secondary">Click a day in the year view to see how many releases went out that day.</Text>
        </Stack>
      </GridItem>
    </Grid>
  )
}
