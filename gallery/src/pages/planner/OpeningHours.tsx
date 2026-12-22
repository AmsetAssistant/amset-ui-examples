import { Card, Grid, GridItem, Stack, Text, WeeklySchedule, WorkCalendarView, type WeekSchedule } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { HOLIDAYS, OPENING_HOURS } from '../../data/planner'
import { TODAY } from '../../data/today'
import { NewHire } from './NewHire'

const MINUTES_PER_HOUR = 60

function minutesOf(time: string): number {
  const [hours = 0, minutes = 0] = time.split(':').map(Number)
  return hours * MINUTES_PER_HOUR + minutes
}

function weeklyHours(schedule: WeekSchedule): number {
  const minutes = schedule.flatMap((day) => day.slots).reduce((sum, slot) => sum + minutesOf(slot.to) - minutesOf(slot.from), 0)
  return minutes / MINUTES_PER_HOUR
}

/** When the showroom is open, which days the office is closed, and who is starting. */
export function OpeningHours(): ReactNode {
  const [hours, setHours] = useState<WeekSchedule>(OPENING_HOURS)
  const openDays = hours.filter((day) => day.slots.length > 0).length
  return (
    <Grid fixed columns={12} gap="lg" align="start">
      <GridItem span={{ base: 12, xl: 5 }}>
        <Card title="Showroom opening hours" subtitle={`Open ${openDays} days, ${weeklyHours(hours)} hours a week`}>
          <WeeklySchedule label="Showroom opening hours" value={hours} onChange={setHours} maxSlots={3} />
        </Card>
      </GridItem>
      <GridItem span={{ base: 12, xl: 7 }}>
        <Stack gap="lg">
        <Card title="Working days" subtitle="Madrid office: national holidays and days the company closes">
          <Stack gap="sm">
            <WorkCalendarView label="Working days" holidays={HOLIDAYS} initialDay={TODAY} />
            <Text textStyle="caption" ink="secondary">Weekends and holidays are shaded; the rest are working days.</Text>
          </Stack>
        </Card>
        <NewHire />
        </Stack>
      </GridItem>
    </Grid>
  )
}
