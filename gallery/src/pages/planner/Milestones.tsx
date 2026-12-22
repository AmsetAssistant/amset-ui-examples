import { Card, Timeline, useNotifications, type TimelineTask } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { MILESTONES } from '../../data/planner'
import { shortDate, TODAY } from '../../data/today'

type TimelineChange = Parameters<NonNullable<Parameters<typeof Timeline>[0]['onTaskChange']>>[0]

function applyChange(tasks: readonly TimelineTask[], change: TimelineChange): readonly TimelineTask[] {
  return tasks.map((task) => (task.key === change.key ? { ...task, from: change.from, to: change.to } : task))
}

/** The web shop relaunch for Ernst Handel, phase by phase. Drag a bar to reschedule it. */
export function Milestones(): ReactNode {
  const notifications = useNotifications()
  const [tasks, setTasks] = useState(MILESTONES)
  const change = (moved: TimelineChange): void => {
    setTasks((old) => applyChange(old, moved))
    notifications.show({ title: 'Milestone moved', text: `${shortDate(moved.from)} – ${shortDate(moved.to)}`, tone: 'info' })
  }
  return (
    <Card title="Project milestones" subtitle="Ernst Handel web shop relaunch">
      <Timeline label="Project milestones" tasks={tasks} today={new Date(`${TODAY}T12:00:00`)} withToday onTaskChange={change} />
    </Card>
  )
}
