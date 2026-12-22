import { Card, ResourceTimeline, type ResourceTimelineProps, type TimelineEvent } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { ASSIGNMENTS, PEOPLE, TIMELINE_START } from '../../data/events'

type TimelineMove = Parameters<NonNullable<ResourceTimelineProps['onEventMove']>>[0]

const VISIBLE_DAYS = 14
const MONDAY_TO_FRIDAY: readonly number[] = [1, 2, 3, 4, 5]
const COLUMNS = [{ key: 'role', label: 'Role' }] as const

function applyMove(events: readonly TimelineEvent[], move: TimelineMove): readonly TimelineEvent[] {
  return events.map((event) => (event.key === move.key ? { ...event, start: move.start, end: move.end, resource: move.resource } : event))
}

/** Who is on what for the next two weeks. Bars can be dragged to another day or person. */
export function TeamSchedule(): ReactNode {
  const [events, setEvents] = useState(ASSIGNMENTS)
  return (
    <Card title="Team schedule" subtitle="Drag a bar, or use the arrow keys, to reschedule">
      <ResourceTimeline
        label="Team assignments"
        resources={PEOPLE}
        events={events}
        start={TIMELINE_START}
        days={VISIBLE_DAYS}
        columns={COLUMNS}
        workingDays={MONDAY_TO_FRIDAY}
        onEventMove={(move) => setEvents(applyMove(events, move))}
      />
    </Card>
  )
}
