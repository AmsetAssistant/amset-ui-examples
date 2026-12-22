import { Card, Grid, GridItem, MonthAgenda, PageHeader, Stack, type AgendaEvent, type SelectedSlot } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { AGENDA_EVENTS, DEMO_DAYS_AVAILABLE } from '../data/events'
import { TODAY } from '../data/today'
import { BookDemo } from './calendar/BookDemo'
import { BookedDemos, DEMO_TITLE } from './calendar/BookedDemos'
import { DeadlinesCard } from './calendar/DeadlinesCard'
import { TeamSchedule } from './calendar/TeamSchedule'

const DAY_MAX_EVENTS = 3

function bookingEvent(slot: SelectedSlot, count: number): AgendaEvent {
  return { key: `demo-${count}`, title: DEMO_TITLE, date: slot.date, time: slot.time, detail: 'New lead from the website', tone: 'success' }
}

/** Mark a booked slot as taken so nobody else can pick it. */
function takeSlot(days: typeof DEMO_DAYS_AVAILABLE, slot: SelectedSlot): typeof DEMO_DAYS_AVAILABLE {
  return days.map((day) => (day.date !== slot.date ? day : {
    ...day, slots: day.slots.map((free) => (free.time === slot.time ? { ...free, busy: true } : free)),
  }))
}

/** The company calendar: the month, what is about to expire, bookings and who is on what. */
export default function CalendarPage(): ReactNode {
  const [events, setEvents] = useState<readonly AgendaEvent[]>(AGENDA_EVENTS)
  const [days, setDays] = useState(DEMO_DAYS_AVAILABLE)
  const book = (slot: SelectedSlot): void => {
    setEvents([...events, bookingEvent(slot, events.length)])
    setDays(takeSlot(days, slot))
  }
  return (
    <Stack gap="lg">
      <PageHeader title="Calendar" description="Meetings, releases and deadlines for December, with demo bookings and the team's schedule." />
      <Grid fixed columns={12} gap="lg" align="start">
        <GridItem span={{ base: 12, xl: 8 }}>
          <Stack gap="lg">
            <Card>
              <MonthAgenda label="Company calendar" events={events} initialDay={TODAY} dayMaxEvents={DAY_MAX_EVENTS} moreEvents="popover" />
            </Card>
            <BookedDemos events={events} />
          </Stack>
        </GridItem>
        <GridItem span={{ base: 12, xl: 4 }}>
          <DeadlinesCard />
        </GridItem>
      </Grid>
      <TeamSchedule />
      <BookDemo days={days} onBook={book} />
    </Stack>
  )
}
