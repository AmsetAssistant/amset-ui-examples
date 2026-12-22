import { AvatarGroup, Card, PeoplePicker, Stack, type Person } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { MEMBERS, PROJECT } from '../../data/team'

const PEOPLE: readonly Person[] = MEMBERS.map((member) => ({
  key: member.id, name: member.name, status: member.status, description: member.title,
}))
const MAX_AVATARS = 5

/** Who works on one project: pick people from the workspace. */
export function ProjectAccess(): ReactNode {
  const [chosen, setChosen] = useState<readonly string[]>(PROJECT.members)
  const people = PEOPLE.filter((person) => chosen.includes(person.key))
  return (
    <Card title="Project access" subtitle={PROJECT.name} extra={<AvatarGroup label={`${PROJECT.name} team`} people={people} max={MAX_AVATARS} size="sm" />}>
      <Stack gap="sm">
        <PeoplePicker label="People on this project" people={PEOPLE} value={chosen} onChange={setChosen} byPresence placeholder="Add someone" />
      </Stack>
    </Card>
  )
}
