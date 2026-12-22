import { Card, Countdown, SLAIndicator, Stack, Text } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { DEADLINES, NOW, PAYROLL_CUTOFF, type Deadline } from '../../data/events'

const MS_PER_SECOND = 1000
const SECONDS_TO_CUTOFF = Math.round((PAYROLL_CUTOFF.getTime() - NOW.getTime()) / MS_PER_SECOND)

function DeadlineRow({ deadline }: { readonly deadline: Deadline }): ReactNode {
  return (
    <Stack gap="sm">
      <Stack direction="row" justify="between" gap="sm">
        <Text weight="medium">{deadline.title}</Text>
        <Text textStyle="caption" ink="secondary">{deadline.key}</Text>
      </Stack>
      <SLAIndicator
        size="sm"
        label={`First reply to ${deadline.customer}`}
        startedAt={deadline.startedAt}
        dueAt={deadline.dueAt}
        now={NOW}
        {...(deadline.completedAt === undefined ? {} : { completedAt: deadline.completedAt })}
      />
    </Stack>
  )
}

/** What is about to run out: the payroll cut-off and the support replies still owed. */
export function DeadlinesCard(): ReactNode {
  return (
    <Stack gap="lg">
      <Card title="Payroll cut-off" subtitle="Hours and expenses lock at 5:00 PM today">
        <Countdown label="Time left to submit hours" seconds={SECONDS_TO_CUTOFF} variant="roll" tone="warning" size="lg" />
      </Card>
      <Card title="Support deadlines" subtitle="First reply within four business hours">
        <Stack gap="lg">
          {DEADLINES.map((deadline) => <DeadlineRow key={deadline.key} deadline={deadline} />)}
        </Stack>
      </Card>
    </Stack>
  )
}
