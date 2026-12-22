import type { BulkChange, BulkField, BulkValue } from '@amset-ui/react'

import { OWNERS, PLANS, STATUSES, type Customer, type CustomerStatus, type Owner, type Plan } from '../../data/customers'

const MAX_SEATS = 1000

function optionsOf(values: readonly string[]): readonly { readonly value: string; readonly label: string }[] {
  return values.map((value) => ({ value, label: value }))
}

/** What can be changed at once on every selected customer. */
export const BULK_FIELDS: readonly BulkField[] = [
  { key: 'status', label: 'Status', type: 'select', options: optionsOf(STATUSES), clearable: false },
  { key: 'plan', label: 'Plan', type: 'select', options: optionsOf(PLANS), clearable: false },
  { key: 'owner', label: 'Account owner', type: 'select', options: optionsOf(OWNERS), clearable: false },
  { key: 'seats', label: 'Seats', type: 'number', min: 0, max: MAX_SEATS, clearable: false },
]

function isStatus(value: BulkValue | null): value is CustomerStatus {
  return STATUSES.some((status) => status === value)
}

function isPlan(value: BulkValue | null): value is Plan {
  return PLANS.some((plan) => plan === value)
}

export function isOwner(value: unknown): value is Owner {
  return OWNERS.some((owner) => owner === value)
}

function applyChange(customer: Customer, { field, value }: BulkChange): Customer {
  if (field === 'status' && isStatus(value)) return { ...customer, status: value }
  if (field === 'plan' && isPlan(value)) return { ...customer, plan: value }
  if (field === 'owner' && isOwner(value)) return { ...customer, owner: value }
  if (field === 'seats' && typeof value === 'number') return { ...customer, seats: value }
  return customer
}

/** The customers with the bulk changes applied to the selected ones. */
export function applyBulk(customers: readonly Customer[], ids: readonly string[], changes: readonly BulkChange[]): readonly Customer[] {
  return customers.map((customer) => (ids.includes(customer.id) ? changes.reduce(applyChange, customer) : customer))
}
