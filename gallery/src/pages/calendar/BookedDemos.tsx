import { Card, Stack, Tag, Text, type AgendaEvent } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { shortDate, TODAY } from '../../data/today'

export const DEMO_TITLE = 'Product demo'

function byDateAndTime(a: AgendaEvent, b: AgendaEvent): number {
  return `${a.date} ${a.time ?? ''}`.localeCompare(`${b.date} ${b.time ?? ''}`)
}

function DemoRow({ demo }: { readonly demo: AgendaEvent }): ReactNode {
  const past = demo.date < TODAY
  return (
    <Stack direction="row" justify="between" align="center" gap="md">
      <Stack gap="none">
        <Text weight="medium">{demo.detail ?? 'Unknown company'}</Text>
        <Text textStyle="caption" ink="secondary">{`${shortDate(demo.date)} · ${demo.time ?? 'All day'}`}</Text>
      </Stack>
      <Tag size="sm" tone={past ? 'neutral' : 'success'}>{past ? 'Held' : 'Booked'}</Tag>
    </Stack>
  )
}

interface BookedDemosProps {
  readonly events: readonly AgendaEvent[]
}

/** Every demo on the calendar, newest booking included. */
export function BookedDemos({ events }: BookedDemosProps): ReactNode {
  const demos = [...events.filter((event) => event.title === DEMO_TITLE)].sort(byDateAndTime)
  return (
    <Card title="Demos this month" subtitle={`${demos.length} on the calendar`}>
      <Stack gap="md">
        {demos.map((demo) => <DemoRow key={demo.key} demo={demo} />)}
      </Stack>
    </Card>
  )
}
