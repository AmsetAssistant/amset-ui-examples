import { PageHeader, Stack } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { Calendars } from './planner/Calendars'
import { ClockIn } from './planner/ClockIn'
import { Milestones } from './planner/Milestones'
import { OpeningHours } from './planner/OpeningHours'
import { PickDates } from './planner/PickDates'
import { TeamWeek } from './planner/TeamWeek'

/** Planning and time: the week, the year, opening hours, milestones, the time clock and every date picker. */
export default function PlannerPage(): ReactNode {
  return (
    <Stack gap="lg">
      <PageHeader title="Planner" description="Week and year agendas, working hours, a timeline and every date picker." />
      <TeamWeek />
      <ClockIn />
      <Milestones />
      <Calendars />
      <OpeningHours />
      <PickDates />
    </Stack>
  )
}
