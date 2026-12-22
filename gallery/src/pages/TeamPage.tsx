import { AvatarGroup, Card, Grid, GridItem, OrganizationTree, PageHeader, Stack, Text, useMediaQuery } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { MEMBERS, type Member, type Role } from '../data/team'
import { InviteForm } from './team/InviteForm'
import { MemberList } from './team/MemberList'
import { orgChart } from './team/org'
import { ProjectAccess } from './team/ProjectAccess'

const HEADER_AVATARS = 6
const CHART = orgChart(MEMBERS)
/** Below this width the chart would hide people behind a scroll bar, so it reads as an indented list. */
const WIDE_ENOUGH_FOR_CHART = '(min-width: 80rem)'
const EVERYONE = MEMBERS.map((member) => ({ key: member.id, name: member.name }))

/** The people in the workspace: the org chart, their roles, invites and project access. */
export default function TeamPage(): ReactNode {
  const [members, setMembers] = useState<readonly Member[]>(MEMBERS)
  const [selectedId, setSelectedId] = useState<string>()
  const chartFits = useMediaQuery(WIDE_ENOUGH_FOR_CHART)
  const selected = members.find((member) => member.id === selectedId)
  const changeRole = (id: string, role: Role): void => {
    setMembers(members.map((member) => (member.id === id ? { ...member, role } : member)))
  }
  return (
    <Stack gap="lg">
      <PageHeader
        title="Team"
        description="Who reports to whom, what each person can do, and who has access to which project."
        actions={<AvatarGroup label="Everyone in the workspace" people={EVERYONE} max={HEADER_AVATARS} size="sm" />}
      />
      <Card title="Organization" subtitle={selected === undefined ? 'Select a person to find them in the list' : `${selected.name} · ${selected.title}`}>
        <OrganizationTree label="Northwind organization chart" nodes={CHART} layout={chartFits ? 'chart' : 'list'} defaultDepth={1} onSelect={(node) => setSelectedId(node.id)} {...(selectedId === undefined ? {} : { selectedId })} />
      </Card>
      <Grid fixed columns={12} gap="lg" align="start">
        <GridItem span={{ base: 12, xl: 7 }}>
          <MemberList members={members} selectedId={selectedId} onRoleChange={changeRole} />
        </GridItem>
        <GridItem span={{ base: 12, xl: 5 }}>
          <Stack gap="lg">
            <InviteForm />
            <ProjectAccess />
            <Text textStyle="caption" ink="secondary">Roles change right away. Owners can only be changed from billing.</Text>
          </Stack>
        </GridItem>
      </Grid>
    </Stack>
  )
}
