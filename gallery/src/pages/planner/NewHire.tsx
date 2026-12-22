import { Button, Card, CurrentStep, OnboardingList, Stack, Text, useNotifications, type OnboardingStep } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { NEW_HIRE_STEPS, RELEASE_STEPS } from '../../data/planner'

function markDone(steps: readonly OnboardingStep[], key: string): readonly OnboardingStep[] {
  return steps.map((step) => (step.key === key ? { ...step, done: true } : step))
}

/** Laura's first week checklist, and where release 4.12 is. */
export function NewHire(): ReactNode {
  const notifications = useNotifications()
  const [steps, setSteps] = useState(NEW_HIRE_STEPS)
  const [release, setRelease] = useState(1)
  const withActions = steps.map((step) => (step.done ? step : {
    ...step, action: <Button size="sm" variant="outline" onPress={() => setSteps((old) => markDone(old, step.key))}>Mark done</Button>,
  }))
  const lastStep = RELEASE_STEPS.length - 1
  return (
    <Stack gap="lg">
      <OnboardingList
          label="Laura's first week"
          title="Laura Callahan's first week"
          completed="Laura is all set up."
          steps={withActions}
          onSkip={(step) => setSteps((old) => old.map((item) => (item.key === step.key ? { ...item, skipped: true } : item)))}
          onComplete={() => notifications.show({ title: 'Onboarding complete', text: 'Laura Callahan', tone: 'success' })}
      />
      <Card title="Release 4.12" subtitle="Where the release is right now">
          <Stack gap="md">
            <CurrentStep steps={RELEASE_STEPS} current={release} />
            <Stack direction="row" gap="sm" justify="between" align="center">
              <Text textStyle="caption" ink="secondary">{`Step ${release + 1} of ${RELEASE_STEPS.length}`}</Text>
              <Button size="sm" disabled={release === lastStep} onPress={() => setRelease(Math.min(release + 1, lastStep))}>Next step</Button>
            </Stack>
          </Stack>
      </Card>
    </Stack>
  )
}
