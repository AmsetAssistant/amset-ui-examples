import { Avatar, Button, Card, Select, SendIcon, Stack, Tag, Text, TextField } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { ROLES, type Role } from '../../data/team'

const ROLE_OPTIONS = ROLES.filter((role) => role.key !== 'owner').map(({ key, label }) => ({ key, label }))
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const INITIAL_INVITES: readonly Invite[] = [{ email: 'priya.shah@northwind.io', role: 'member' }]

interface Invite {
  readonly email: string
  readonly role: Role
}

function roleLabel(key: Role): string {
  return ROLES.find((role) => role.key === key)?.label ?? key
}

function emailError(email: string, invites: readonly Invite[]): string | undefined {
  if (email === '') return undefined
  if (!EMAIL_PATTERN.test(email)) return 'Enter a full email address, like name@company.com.'
  if (invites.some((invite) => invite.email === email)) return 'This person already has an invite.'
  return undefined
}

function PendingInvite({ invite }: { readonly invite: Invite }): ReactNode {
  return (
    <Stack direction="row" gap="sm" align="center" justify="between">
      <Stack direction="row" gap="sm" align="center">
        <Avatar size="sm" name={invite.email} variant="outline" decorative />
        <Text>{invite.email}</Text>
      </Stack>
      <Tag size="sm" tone="warning">{`Pending · ${roleLabel(invite.role)}`}</Tag>
    </Stack>
  )
}

/** Invite somebody by email with a role; the invite waits in the list until they accept. */
export function InviteForm(): ReactNode {
  const [email, setEmail] = useState('')
  const [role, setRole] = useState<Role>('member')
  const [invites, setInvites] = useState(INITIAL_INVITES)
  const error = emailError(email.trim(), invites)
  const send = (): void => {
    setInvites([...invites, { email: email.trim(), role }])
    setEmail('')
  }
  const pickRole = (key: string | null): void => {
    const found = ROLES.find((candidate) => candidate.key === key)
    if (found !== undefined) setRole(found.key)
  }
  return (
    <Card title="Invite a teammate" subtitle="They get an email with a link that lasts seven days">
      <Stack gap="md">
        <TextField label="Email" type="email" placeholder="name@company.com" value={email} onChange={setEmail} {...(error === undefined ? {} : { error })} />
        <Select label="Role" options={ROLE_OPTIONS} value={role} onChange={pickRole} />
        <Stack direction="row" justify="end">
          <Button startIcon={<SendIcon />} disabled={email.trim() === '' || error !== undefined} onPress={send}>Send invite</Button>
        </Stack>
        <Text textStyle="caption" ink="secondary">{`Pending invites (${invites.length})`}</Text>
        {invites.map((invite) => <PendingInvite key={invite.email} invite={invite} />)}
      </Stack>
    </Card>
  )
}
