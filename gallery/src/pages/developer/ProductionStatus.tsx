import { Card, Copyable, Grid, LiveClock, Stack, Stat, Text, useNotifications } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { API_BASE, RELEASE } from '../../data/developer'

/** What is live right now: the release, its commit, the API base and the time on the servers and in the warehouse. */
export function ProductionStatus(): ReactNode {
  const notifications = useNotifications()
  const copied = (what: string): void => {
    notifications.show({ title: `${what} copied`, text: 'Paste it in the incident channel or your terminal.', tone: 'success' })
  }
  return (
    <Card title="Production" subtitle={`Northwind storefront · ${RELEASE.branch} branch, deployed by ${RELEASE.author}`}>
      <Grid fixed columns={{ base: 1, md: 2, xl: 4 }} gap="lg">
        <Stat label="Live release" value={RELEASE.version} />
        <Stack gap="xs">
          <Text size="sm" ink="secondary">Commit</Text>
          <Copyable value={RELEASE.commit} label="Copy the commit hash" monospace onCopy={() => copied('Commit hash')}>
            {RELEASE.shortCommit}
          </Copyable>
          <Text size="sm" ink="secondary">API base</Text>
          <Copyable value={API_BASE} label="Copy the API base URL" monospace truncate onCopy={() => copied('API base URL')} />
        </Stack>
        <Stack gap="xs">
          <Text size="sm" ink="secondary">Server time (UTC)</Text>
          <LiveClock label="Server time (UTC)" timeZone="UTC" seconds date="short" />
        </Stack>
        <Stack gap="xs" align="center">
          <Text size="sm" ink="secondary">Warehouse, Rotterdam</Text>
          <LiveClock label="Warehouse time, Rotterdam" timeZone="Europe/Amsterdam" face="analog" />
        </Stack>
      </Grid>
    </Card>
  )
}
