import { Avatar, Card, Select, Stack, Text } from '@amset-ui/react'
import type { CSSProperties, ReactNode } from 'react'

import { ROLES, type Member, type Role } from '../../data/team'

/** Every role picker the same width, so the column lines up. */
const ROLE_COLUMN: CSSProperties = { width: '10rem', flexShrink: 0 }
const ROLE_OPTIONS = ROLES.map(({ key, label }) => ({ key, label }))

function isRole(key: string): key is Role {
  return ROLES.some((role) => role.key === key)
}

interface MemberRowProps {
  readonly member: Member
  readonly selected: boolean
  readonly onRoleChange: (id: string, role: Role) => void
}

function MemberRow({ member, selected, onRoleChange }: MemberRowProps): ReactNode {
  const change = (key: string | null): void => {
    if (key !== null && isRole(key)) onRoleChange(member.id, key)
  }
  return (
    <Stack direction="row" gap="md" align="center" justify="between" aria-current={selected ? 'true' : undefined}>
      <Stack direction="row" gap="sm" align="center">
        <Avatar name={member.name} state={member.status} decorative />
        <Stack gap="none">
          <Text weight={selected ? 'bold' : 'medium'}>{member.name}</Text>
          <Text textStyle="caption" ink="secondary">{`${member.team} · ${member.email}`}</Text>
        </Stack>
      </Stack>
      <div style={ROLE_COLUMN}>
        <Select
          label={`Role of ${member.name}`}
          hiddenLabel
          options={ROLE_OPTIONS}
          value={member.role}
          onChange={change}
          disabled={member.role === 'owner'}
        />
      </div>
    </Stack>
  )
}

interface MemberListProps {
  readonly members: readonly Member[]
  readonly selectedId: string | undefined
  readonly onRoleChange: (id: string, role: Role) => void
}

/** Everybody in the workspace with their presence and a role picker. The owner's role is fixed. */
export function MemberList({ members, selectedId, onRoleChange }: MemberListProps): ReactNode {
  return (
    <Card title="Members" subtitle={`${members.length} people in the workspace`}>
      <Stack gap="md">
        {members.map((member) => (
          <MemberRow key={member.id} member={member} selected={member.id === selectedId} onRoleChange={onRoleChange} />
        ))}
      </Stack>
    </Card>
  )
}
