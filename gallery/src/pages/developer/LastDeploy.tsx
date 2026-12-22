import { Card, DiffViewer, Grid, GridItem, History, SegmentedGroup, Stack, useMediaQuery, type DiffLayout } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { DEPLOYS, DIFF_AFTER, DIFF_BEFORE, DIFF_FILE, RELEASE } from '../../data/developer'

const LAYOUTS = [
  { key: 'split', label: 'Side by side' },
  { key: 'unified', label: 'Unified' },
] as const

const DEPLOY_DATE: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }

/** Side by side needs room: below this the diff starts unified, and the reader can still switch. */
const ROOM_FOR_SPLIT = '(min-width: 48rem)'

function isLayout(key: string): key is DiffLayout {
  return LAYOUTS.some((layout) => layout.key === key)
}

/** The code that went out with the last deploy, next to the deploy history. */
export function LastDeploy(): ReactNode {
  const roomForSplit = useMediaQuery(ROOM_FOR_SPLIT)
  const [chosen, setLayout] = useState<DiffLayout | null>(null)
  const layout = chosen ?? (roomForSplit ? 'split' : 'unified')
  return (
    <Grid fixed columns={{ base: 1, xl: 3 }} gap="lg">
      <GridItem span={{ base: 1, xl: 2 }}>
        <Card title={`What changed in ${RELEASE.version}`} subtitle={DIFF_FILE}>
        <Stack gap="md">
          <SegmentedGroup label="Diff layout" options={LAYOUTS} value={layout} onChange={(key) => isLayout(key) && setLayout(key)} />
          <DiffViewer
            label={`Changes to ${DIFF_FILE}`}
            before={DIFF_BEFORE}
            after={DIFF_AFTER}
            beforeLabel="v4.18.1"
            afterLabel={RELEASE.version}
            layout={layout}
            summary
          />
        </Stack>
        </Card>
      </GridItem>
      <Card title="Deploys" subtitle="Last two weeks, newest first">
        <History label="Deploy history" entries={DEPLOYS} sort="newest-first" dateFormat={DEPLOY_DATE} />
      </Card>
    </Grid>
  )
}
