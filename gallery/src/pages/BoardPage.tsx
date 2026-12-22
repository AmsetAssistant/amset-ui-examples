import { AvatarGroup, Board, Button, PageHeader, PlusIcon, Stack, Text, type BoardColumn, type BoardMove, type BoardMoveCheck } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { SPRINT, TASKS, TEAM, type Task } from '../data/tasks'
import { dayFromToday, shortDate } from '../data/today'
import { fromColumns, toColumns } from './board/columns'
import { SprintSummary } from './board/SprintSummary'

const NEW_TASK_DUE_DAYS = 7
const FIRST_NEW_NUMBER = 430
const TEAM_PEOPLE = TEAM.map((name) => ({ name }))

/** Nothing reaches Done without somebody checking it first. */
function reviewFirst(move: BoardMoveCheck): boolean | string {
  if (move.target === 'Done' && move.from !== 'Review' && move.from !== 'Done') {
    return 'Move it to Review first so a teammate can check it.'
  }
  return true
}

function newTask(number: number): Task {
  return {
    key: `WEB-${number}`, title: 'Untitled task', description: 'Describe what done looks like.',
    assignee: TEAM[0] ?? 'Unassigned', label: 'Feature', due: dayFromToday(NEW_TASK_DUE_DAYS), stage: 'To do',
  }
}

/** The team's sprint as a kanban: drag or use the keyboard to move tasks between stages. */
export default function BoardPage(): ReactNode {
  const [tasks, setTasks] = useState<readonly Task[]>(TASKS)
  const [nextNumber, setNextNumber] = useState(FIRST_NEW_NUMBER)
  const [lastMove, setLastMove] = useState('No changes yet.')

  const move = (columns: readonly BoardColumn[], change: BoardMove): void => {
    setTasks(fromColumns(columns, tasks))
    const title = tasks.find((task) => task.key === change.key)?.title ?? change.key
    setLastMove(`“${title}” moved to ${change.target}.`)
  }
  const add = (): void => {
    setTasks([newTask(nextNumber), ...tasks])
    setNextNumber(nextNumber + 1)
  }

  return (
    <Stack gap="lg">
      <PageHeader
        title="Sprint board"
        description={`${SPRINT.name} · ends ${shortDate(SPRINT.ends)}. Work in progress is capped at three tasks.`}
        actions={
          <Stack direction="row" gap="md" align="center">
            <AvatarGroup label="Sprint team" people={TEAM_PEOPLE} max={4} size="sm" />
            <Button startIcon={<PlusIcon />} onPress={add}>New task</Button>
          </Stack>
        }
      />
      <SprintSummary tasks={tasks} />
      <Board className="sprint-board" label={`${SPRINT.name} board`} columns={toColumns(tasks)} onMove={move} canMove={reviewFirst} />
      <Text textStyle="caption" ink="secondary">Last change: {lastMove}</Text>
    </Stack>
  )
}
