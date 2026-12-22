import { Card, Grid, StackTrace, TestResults, useNotifications, type StackFrame } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { ERROR_STACK, ERROR_TITLE, RELEASE, TEST_RUN } from '../../data/developer'

const SOURCE_ROOT = '/srv/storefront/'

/** Why the release is flagged: the test that broke in CI and the error production is throwing since the deploy. */
export function FailingRun(): ReactNode {
  const notifications = useNotifications()
  const openFrame = (frame: StackFrame): void => {
    const where = `${frame.file.replace(SOURCE_ROOT, '')}:${String(frame.line ?? 1)}`
    notifications.show({ title: `Opening ${where}`, text: frame.fn === null ? 'Anonymous function' : `In ${frame.fn}()`, tone: 'info' })
  }
  return (
    <Grid fixed columns={{ base: 1, xl: 2 }} gap="lg">
      <Card title="CI run #2291" subtitle={`Tests for ${RELEASE.version} · 1 failed, 1 skipped`}>
        <TestResults label={`Test results for ${RELEASE.version}`} suites={TEST_RUN} />
      </Card>
      <Card title={ERROR_TITLE} subtitle="38 events in the last hour · first seen after the deploy">
        <StackTrace stack={ERROR_STACK} onOpenFrame={openFrame} />
      </Card>
    </Grid>
  )
}
