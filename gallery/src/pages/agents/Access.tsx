import { Card, UserRoleEditor, useNotifications, type RoleUser } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { AGENT_PEOPLE, AGENT_ROLES } from '../../data/agents'

function roleLabel(role: string): string {
  return AGENT_ROLES.find((option) => option.key === role)?.label ?? role
}

/** Who can change the agent and who can approve what it wants to do. */
export function Access(): ReactNode {
  const notifications = useNotifications()
  const [people, setPeople] = useState<readonly RoleUser[]>(AGENT_PEOPLE)
  const setRole = (ids: readonly string[], role: string): void => {
    setPeople((now) => now.map((person) => (ids.includes(person.id) ? { ...person, role } : person)))
    notifications.show({ title: 'Access updated', text: `${String(ids.length)} ${ids.length === 1 ? 'person is' : 'people are'} now ${roleLabel(role)}.`, tone: 'success' })
  }
  const remove = (id: string): void => {
    setPeople((now) => now.filter((person) => person.id !== id))
    notifications.show({ title: 'Access removed', text: 'They no longer see this agent’s runs.', tone: 'info' })
  }
  return (
    <Card title="Who can approve" subtitle="Refunds and emails wait for an Owner or an Approver">
      <UserRoleEditor
        label="People with access to Northwind Ops"
        users={people}
        roles={AGENT_ROLES}
        onRoleChange={(id, role) => setRole([id], role)}
        onBulkRoleChange={setRole}
        onRemove={remove}
        searchable
      />
    </Card>
  )
}
