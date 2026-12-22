import { Affix, Button, Card, CompassIcon, Grid, GridItem, KeyCombo, PageHeader, Stack, Switch, Title } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { WorkspaceAssets } from './workspace/WorkspaceAssets'
import { WorkspaceCompare } from './workspace/WorkspaceCompare'
import { WorkspaceDock } from './workspace/WorkspaceDock'
import { WorkspaceMenus } from './workspace/WorkspaceMenus'
import { PropertiesWindow, QuickActions, RenameDialog, WorkspaceHelpers } from './workspace/WorkspaceOverlays'
import { ActivityFeed, RecentDocs } from './workspace/WorkspaceRecent'
import { ReviewBoard, WorkspaceSections } from './workspace/WorkspaceSections'
import { WorkspaceToolbar } from './workspace/WorkspaceToolbar'
import { useWorkspace, type Workspace } from './workspace/useWorkspace'

/** Height of the sticky app header, so the toolbar sticks just below it. */
const HEADER_OFFSET = 64

function HeaderActions({ workspace }: { readonly workspace: Workspace }): ReactNode {
  return (
    <Stack direction="row" gap="sm" align="center" wrap>
      <Switch selected={workspace.quickActions} onChange={() => workspace.run('quick-actions')}>Quick actions</Switch>
      <Button variant="outline" startIcon={<CompassIcon />} onPress={() => workspace.setTourOpen(true)}>Take the tour</Button>
      <Button variant="soft" onPress={() => workspace.palette.open()} endIcon={<KeyCombo keys="mod+k" size="xs" />}>Commands</Button>
    </Stack>
  )
}

function LowerPanels(): ReactNode {
  return (
    <Grid columns={{ base: 1, lg: 2 }} gap="lg">
      <Stack gap="lg">
        <WorkspaceSections />
        <Stack gap="xs"><Title level={3}>Compare versions</Title><WorkspaceCompare /></Stack>
      </Stack>
      <Card><WorkspaceAssets /></Card>
      <GridItem span={{ base: 1, lg: 2 }}><Card><ReviewBoard /></Card></GridItem>
      <Card><RecentDocs /></Card>
      <Card><ActivityFeed /></Card>
    </Grid>
  )
}

export default function WorkspacePage(): ReactNode {
  const workspace = useWorkspace()
  return (
    <Stack gap="lg">
      <PageHeader
        title="Workspace" actions={<HeaderActions workspace={workspace} />}
        description="The Q4 board report, with Northwind's docs around it: menus, docked panels, files, sections and history."
      />
      <WorkspaceMenus onCommand={workspace.run} />
      <Affix offsetTop={HEADER_OFFSET}><WorkspaceToolbar onCommand={workspace.run} /></Affix>
      <WorkspaceDock workspace={workspace} />
      <LowerPanels />
      <WorkspaceHelpers workspace={workspace} />
      <PropertiesWindow workspace={workspace} />
      <RenameDialog key={workspace.file} workspace={workspace} />
      <QuickActions workspace={workspace} />
    </Stack>
  )
}
