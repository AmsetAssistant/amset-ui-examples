import { EMPTY_SMART_FILTER, smartFilter, type AppliedFilter, type QueryField, type QuickFilter, type SavedView, type SmartFilterValue } from '@amset-ui/react'

import { OWNERS, PLANS, STATUSES, type Customer } from '../../data/customers'

const HIGH_VALUE_MRR = '1000'

/** The fields the search and the query builder know about. Text fields are the ones free text looks in. */
export const FIELDS: readonly QueryField[] = [
  { key: 'company', label: 'Company', type: 'text' },
  { key: 'contact', label: 'Contact', type: 'text' },
  { key: 'city', label: 'City', type: 'text' },
  { key: 'country', label: 'Country', type: 'text' },
  { key: 'mrr', label: 'MRR', type: 'number' },
  { key: 'seats', label: 'Seats', type: 'number' },
  { key: 'since', label: 'Customer since', type: 'date' },
]

export const QUICK_FILTERS: readonly QuickFilter[] = [
  {
    key: 'high-value',
    label: 'MRR over €1,000',
    query: { kind: 'group', id: 'quick-high', combinator: 'and', children: [{ kind: 'condition', id: 'quick-high-1', field: 'mrr', operator: 'gte', value: HIGH_VALUE_MRR }] },
  },
  {
    key: 'dach',
    label: 'DACH region',
    query: { kind: 'group', id: 'quick-dach', combinator: 'and', children: [{ kind: 'condition', id: 'quick-dach-1', field: 'country', operator: 'in', value: '', values: ['Germany', 'Austria', 'Switzerland'] }] },
  },
]

/** The checkbox facets on the left. */
export interface Facets {
  readonly plan: readonly string[]
  readonly status: readonly string[]
  readonly owner: readonly string[]
}

export type FacetKey = keyof Facets

export const NO_FACETS: Facets = { plan: [], status: [], owner: [] }

export const FACET_TITLES: Readonly<Record<FacetKey, string>> = { plan: 'Plan', status: 'Status', owner: 'Account owner' }
export const FACET_VALUES: Readonly<Record<FacetKey, readonly string[]>> = { plan: PLANS, status: STATUSES, owner: OWNERS }
export const FACET_KEYS: readonly FacetKey[] = ['status', 'plan', 'owner']

/** What a saved view remembers. The library does not look inside it. */
export interface CustomerView {
  readonly filter: SmartFilterValue
  readonly facets: Facets
}

export const INITIAL_VIEWS: readonly SavedView<CustomerView>[] = [
  { id: 'all', name: 'All customers', value: { filter: EMPTY_SMART_FILTER, facets: NO_FACETS }, byDefault: true },
  { id: 'at-risk', name: 'Needs attention', value: { filter: EMPTY_SMART_FILTER, facets: { ...NO_FACETS, status: ['Overdue', 'Trial'] } } },
  { id: 'enterprise', name: 'Enterprise accounts', value: { filter: EMPTY_SMART_FILTER, facets: { ...NO_FACETS, plan: ['Enterprise'] } } },
]

function readField(customer: Customer, field: string): string | number | Date | undefined {
  switch (field) {
    case 'company': return customer.company
    case 'contact': return customer.contact
    case 'city': return customer.city
    case 'country': return customer.country
    case 'mrr': return customer.mrr
    case 'seats': return customer.seats
    case 'since': return new Date(customer.since)
    default: return undefined
  }
}

function passesFacets(customer: Customer, facets: Facets): boolean {
  return FACET_KEYS.every((key) => facets[key].length === 0 || facets[key].includes(customer[key]))
}

/** The customers left after the search bar and the facets. */
export function applyFilters(customers: readonly Customer[], view: CustomerView): readonly Customer[] {
  const searched = smartFilter(customers, view.filter, FIELDS, QUICK_FILTERS, readField)
  return searched.filter((customer) => passesFacets(customer, view.facets))
}

const KEY_SEPARATOR = '::'

/** The facet checkboxes that are on, as chips for AppliedFilters. */
export function appliedFacets(facets: Facets): readonly AppliedFilter[] {
  return FACET_KEYS.flatMap((key) =>
    facets[key].map((value) => ({ key: `${key}${KEY_SEPARATOR}${value}`, field: FACET_TITLES[key], value })),
  )
}

function isFacetKey(text: string): text is FacetKey {
  return FACET_KEYS.some((key) => key === text)
}

/** Turns one facet off, from the chip key built by `appliedFacets`. */
export function withoutFacet(facets: Facets, chipKey: string): Facets {
  const [key, value] = chipKey.split(KEY_SEPARATOR)
  if (key === undefined || !isFacetKey(key)) return facets
  return { ...facets, [key]: facets[key].filter((item) => item !== value) }
}
