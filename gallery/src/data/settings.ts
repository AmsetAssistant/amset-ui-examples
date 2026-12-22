import type { CheckboxGroupOption, ListOption, PermissionAction, PermissionGrants, PermissionModule } from '@amset-ui/react'

export interface Profile {
  readonly name: string
  readonly username: string
  readonly email: string
  readonly phone: string
  readonly jobTitle: string
  readonly timeZone: string
  readonly password: string
  readonly publicProfile: boolean
}

export const INITIAL_PROFILE: Profile = {
  name: 'Maya Lindqvist',
  username: 'maya.l',
  email: 'maya@emberandoak.example',
  phone: '+46701234567',
  jobTitle: 'ops',
  timeZone: 'Europe/Stockholm',
  password: '',
  publicProfile: true,
}

export const JOB_TITLES: readonly ListOption[] = [
  { key: 'owner', label: 'Owner' },
  { key: 'ops', label: 'Operations manager' },
  { key: 'support', label: 'Customer support' },
  { key: 'finance', label: 'Finance' },
]

export const TIME_ZONES: readonly ListOption[] = [
  { key: 'Europe/London', label: 'London', detail: 'GMT' },
  { key: 'Europe/Stockholm', label: 'Stockholm', detail: 'CET' },
  { key: 'America/New_York', label: 'New York', detail: 'EST' },
  { key: 'Asia/Tokyo', label: 'Tokyo', detail: 'JST' },
]

export const CHANNELS: readonly CheckboxGroupOption[] = [
  { value: 'email', label: 'Email', description: 'maya@emberandoak.example' },
  { value: 'push', label: 'Push', description: 'On this browser and your phone' },
  { value: 'sms', label: 'SMS', description: 'Only for urgent alerts' },
]

export const TOPICS: readonly CheckboxGroupOption[] = [
  { value: 'orders', label: 'New orders' },
  { value: 'refunds', label: 'Refund requests' },
  { value: 'stock', label: 'Low stock' },
  { value: 'mentions', label: 'Mentions and replies' },
  { value: 'digest', label: 'Weekly digest' },
]

export const ROLES: readonly ListOption[] = [
  { key: 'admin', label: 'Administrator', description: 'Everything, including billing' },
  { key: 'manager', label: 'Manager', description: 'Runs the shop day to day' },
  { key: 'support', label: 'Support agent', description: 'Orders and customers' },
]

export const PERMISSION_MODULES: readonly PermissionModule[] = [
  {
    key: 'shop',
    label: 'Shop',
    children: [
      { key: 'orders', label: 'Orders' },
      { key: 'products', label: 'Products' },
      { key: 'customers', label: 'Customers', description: 'Includes contact details' },
    ],
  },
  {
    key: 'finance',
    label: 'Finance',
    children: [
      { key: 'invoices', label: 'Invoices' },
      { key: 'payouts', label: 'Payouts' },
    ],
  },
  { key: 'roles', label: 'Team and roles' },
]

export const PERMISSION_ACTIONS: readonly PermissionAction[] = [
  { key: 'view', label: 'View' },
  { key: 'edit', label: 'Edit' },
  { key: 'delete', label: 'Delete' },
]

export const ROLE_GRANTS: Readonly<Record<string, PermissionGrants>> = {
  admin: {
    orders: ['view', 'edit', 'delete'], products: ['view', 'edit', 'delete'], customers: ['view', 'edit', 'delete'],
    invoices: ['view', 'edit', 'delete'], payouts: ['view', 'edit'], roles: ['view', 'edit', 'delete'],
  },
  manager: {
    orders: ['view', 'edit'], products: ['view', 'edit'], customers: ['view', 'edit'], invoices: ['view'], roles: ['view'],
  },
  support: { orders: ['view', 'edit'], customers: ['view'] },
}

/** Nobody can take "view" away from administrators: it is locked in the matrix. */
export const LOCKED_GRANTS: PermissionGrants = { roles: ['view'] }

/** What the signed-in person may do. Remove `roles:edit` to see PermissionGate disable the save button. */
export const MY_PERMISSIONS: readonly string[] = ['roles:view', 'roles:edit']

export const LOCALES = [
  { key: 'en-US' },
  { key: 'en-GB' },
  { key: 'es-ES' },
  { key: 'de-DE' },
  { key: 'sv-SE' },
] as const

export const CURRENCIES = [{ key: 'EUR' }, { key: 'USD' }, { key: 'GBP' }, { key: 'SEK' }] as const
