import { Card, Grid, GridItem, Stat, type Tone } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { STAGES, type Stage, type Task } from '../../data/tasks'
import { TODAY } from '../../data/today'

/** Two per row on narrow screens, with the overdue count across the full row; all five in a row from 1024px. */
const SUMMARY_COLUMNS = { base: 2, lg: 5 } as const
const OVERDUE_SPAN = { base: 2, lg: 1 } as const

const STAGE_TONE: Readonly<Record<Stage, Tone>> = {
  'To do': 'neutral', 'In progress': 'info', Review: 'warning', Done: 'success',
}

interface SprintSummaryProps {
  readonly tasks: readonly Task[]
}

/** How many tasks sit in each stage, and how many are late. */
export function SprintSummary({ tasks }: SprintSummaryProps): ReactNode {
  const overdue = tasks.filter((task) => task.stage !== 'Done' && task.due < TODAY).length
  return (
    <Grid fixed columns={SUMMARY_COLUMNS} gap="md">
      {STAGES.map((stage) => (
        <Card key={stage} size="sm">
          <Stat label={stage} value={tasks.filter((task) => task.stage === stage).length} tone={STAGE_TONE[stage]} />
        </Card>
      ))}
      <GridItem span={OVERDUE_SPAN}>
        <Card size="sm">
          <Stat label="Overdue" value={overdue} tone={overdue > 0 ? 'error' : 'success'} detail="Open tasks past their due date" />
        </Card>
      </GridItem>
    </Grid>
  )
}
