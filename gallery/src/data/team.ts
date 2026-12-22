import type { AvatarStatus } from '@amset-ui/react'

export const ROLES = [
  { key: 'owner', label: 'Owner', description: 'Billing, security and everything else' },
  { key: 'admin', label: 'Admin', description: 'Manages people and projects' },
  { key: 'member', label: 'Member', description: 'Works on the projects they join' },
  { key: 'viewer', label: 'Viewer', description: 'Read-only access' },
] as const
export type Role = (typeof ROLES)[number]['key']

export interface Member {
  readonly id: string
  readonly name: string
  readonly email: string
  readonly title: string
  readonly team: string
  readonly role: Role
  readonly status: AvatarStatus
  /** `null` for the person at the top of the chart. */
  readonly managerId: string | null
}

type Row = readonly [id: string, name: string, title: string, team: string, role: Role, status: AvatarStatus, managerId: string | null]

const ROWS: readonly Row[] = [
  ['elena', 'Elena Vasquez', 'Chief Executive Officer', 'Leadership', 'owner', 'online', null],
  ['maya', 'Maya Patel', 'Head of Product', 'Product', 'admin', 'online', 'elena'],
  ['sofia', 'Sofia Rossi', 'Product Designer', 'Product', 'member', 'away', 'maya'],
  ['noah', 'Noah Fischer', 'Product Manager', 'Product', 'member', 'offline', 'maya'],
  ['james', 'James Okafor', 'Head of Engineering', 'Engineering', 'admin', 'busy', 'elena'],
  ['lucas', 'Lucas Moreau', 'Backend Engineer', 'Engineering', 'member', 'online', 'james'],
  ['daniel', 'Daniel Kim', 'Platform Engineer', 'Engineering', 'member', 'online', 'james'],
  ['hannah', 'Hannah Becker', 'Frontend Engineer', 'Engineering', 'member', 'away', 'james'],
  ['olivia', 'Olivia Grant', 'Head of Sales', 'Sales', 'admin', 'online', 'elena'],
  ['tomas', 'Tomás Herrera', 'Account Executive', 'Sales', 'member', 'busy', 'olivia'],
  ['amara', 'Amara Nwosu', 'Finance Advisor', 'Finance', 'viewer', 'offline', 'elena'],
]

const COMPANY_DOMAIN = 'northwind.io'

function emailOf(name: string): string {
  const plain = name.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
  return `${plain.replace(' ', '.')}@${COMPANY_DOMAIN}`
}

export const MEMBERS: readonly Member[] = ROWS.map(([id, name, title, team, role, status, managerId]) => ({
  id, name, email: emailOf(name), title, team, role, status, managerId,
}))

export const PROJECT = { name: 'Northwind mobile app', members: ['maya', 'sofia', 'hannah'] } as const
