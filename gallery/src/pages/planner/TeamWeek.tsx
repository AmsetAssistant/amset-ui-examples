import { Card, useNotifications, WeekAgenda, type AgendaChange, type WeekAgendaEvent } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { WEEK_EVENTS } from '../../data/planner'
import { TODAY } from '../../data/today'

function applyChange(events: readonly WeekAgendaEvent[], change: AgendaChange): readonly WeekAgendaEvent[] {
  return events.map((event) => (event.key === change.key ? { ...event, date: change.date, start: change.start, end: change.end } : event))
}

/** This week for the Madrid team. Drag or resize a meeting to move it. */
export function TeamWeek(): ReactNode {
  const notifications = useNotifications()
  const [events, setEvents] = useState(WEEK_EVENTS)
  const change = (moved: AgendaChange): void => {
    setEvents((old) => applyChange(old, moved))
    const title = events.find((event) => event.key === moved.key)?.title ?? 'Meeting'
    notifications.show({ title: 'Meeting moved', text: `${title}: ${moved.start}–${moved.end}`, tone: 'info' })
  }
  return (
    <Card title="Team week" subtitle="Drag a meeting to move it, or pull its edge to change how long it lasts">
      <WeekAgenda
        label="Team week"
        events={events}
        initialDay={TODAY}
        startHour={8}
        endHour={19}
        showWeekends={false}
        timeZone="Europe/Madrid"
        onEventChange={change}
      />
    </Card>
  )
}
