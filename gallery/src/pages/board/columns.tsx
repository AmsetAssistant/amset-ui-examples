import { Avatar, Stack, Tag, type BoardCard, type BoardColumn, type Tone } from '@amset-ui/react'

import { STAGES, type Stage, type Task, type TaskLabel } from '../../data/tasks'
import { TODAY } from '../../data/today'

export const IN_PROGRESS_LIMIT = 3

const DAY_MONTH = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })

function dayMonth(isoDay: string): string {
  return DAY_MONTH.format(new Date(`${isoDay}T00:00:00Z`))
}

const LABEL_TONE: Readonly<Record<TaskLabel, Tone>> = {
  Feature: 'accent', Bug: 'error', Design: 'tertiary', Docs: 'info', Ops: 'secondary',
}

function dueText(task: Task): string {
  if (task.stage === 'Done') return `Closed ${dayMonth(task.due)}`
  if (task.due < TODAY) return `Late · ${dayMonth(task.due)}`
  if (task.due === TODAY) return 'Due today'
  return `Due ${dayMonth(task.due)}`
}

function toCard(task: Task): BoardCard {
  return {
    key: task.key,
    title: task.title,
    description: `${task.key} · ${task.description}`,
    detail: dueText(task),
    brand: (
      <Stack direction="row" gap="sm" align="center" justify="between">
        <Tag size="sm" tone={LABEL_TONE[task.label]}>{task.label}</Tag>
        <Avatar size="xs" name={task.assignee} />
      </Stack>
    ),
  }
}

/** The board columns, one per stage, in the order the tasks come. */
export function toColumns(tasks: readonly Task[]): readonly BoardColumn[] {
  return STAGES.map((stage: Stage) => ({
    key: stage,
    title: stage,
    cards: tasks.filter((task) => task.stage === stage).map(toCard),
    ...(stage === 'In progress' ? { limit: IN_PROGRESS_LIMIT } : {}),
  }))
}

/** The tasks back from the columns: new stage and new order after a move. */
export function fromColumns(columns: readonly BoardColumn[], tasks: readonly Task[]): readonly Task[] {
  const byKey = new Map(tasks.map((task) => [task.key, task]))
  return columns.flatMap((column) => {
    const stage = STAGES.find((candidate) => candidate === column.key)
    if (stage === undefined) return []
    return column.cards.flatMap((card) => {
      const task = byKey.get(card.key)
      return task === undefined ? [] : [{ ...task, stage }]
    })
  })
}
