/**
 * The data of the admin panel that the orders screen does not have: the customers, the monthly revenue and the
 * figures of the dashboard. Everything is derived from the same 23 seeded orders, with no `Math.random`, so that
 * server and client render the same thing and every library draws the same numbers.
 */
import {
  STATUS_OPTIONS,
  formatAmount,
  seedOrders,
  type Order,
  type OrderStatus,
} from '../../apps/shared/orders.js'
import { ADMIN_TEXT } from './text.js'

export interface Customer {
  readonly id: string
  readonly name: string
  readonly email: string
  readonly city: string
  /** How many of the seeded orders are theirs. */
  readonly orders: number
  readonly vip: boolean
  readonly notes: string
}

export interface MonthRevenue {
  readonly key: string
  readonly label: string
  readonly value: number
}

export interface Figure {
  readonly key: 'revenue' | 'orders' | 'customers' | 'average'
  readonly label: string
  readonly value: string
  /** Against the previous month, as a fraction: 0.124 is 12.4 % more. */
  readonly change: number
}

export interface StatusShare {
  readonly status: OrderStatus
  readonly label: string
  readonly count: number
  /** From 0 to 100, rounded. */
  readonly percent: number
}

export interface Dashboard {
  readonly figures: readonly Figure[]
  readonly statuses: readonly StatusShare[]
  readonly latest: readonly Order[]
}

const CITIES = ['Madrid', 'Barcelona', 'Valencia', 'Sevilla', 'Zaragoza', 'Málaga']
const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']
const VIP_EVERY = 4
const VIP_OFFSET = 1
const REVENUE_FLOOR = 8200
const REVENUE_STEP = 1730
const REVENUE_MODULE = 5200
const LATEST_COUNT = 5
const PERCENT = 100
const CHANGES = { revenue: 0.124, orders: 0.081, customers: 0.032, average: -0.015 } as const

/** One customer per distinct email of the seeded orders, named after their first order. */
export function seedCustomers(): readonly Customer[] {
  const orders = seedOrders()
  const emails = [...new Set(orders.map((order) => order.email))]
  return emails.map((email, index): Customer => ({
    id: `c-${String(index + 1)}`,
    name: orders.find((order) => order.email === email)?.customer ?? email,
    email,
    city: CITIES[index % CITIES.length] ?? '',
    orders: orders.filter((order) => order.email === email).length,
    vip: index % VIP_EVERY === VIP_OFFSET,
    notes: '',
  }))
}

export const MONTHLY_REVENUE: readonly MonthRevenue[] = MONTHS.map((label, index) => ({
  key: label,
  label,
  value: REVENUE_FLOOR + ((index * REVENUE_STEP) % REVENUE_MODULE),
}))

function figuresOf(orders: readonly Order[]): readonly Figure[] {
  const revenue = orders.reduce((sum, order) => sum + order.amount, 0)
  const customers = new Set(orders.map((order) => order.email)).size
  const average = orders.length === 0 ? 0 : revenue / orders.length
  return [
    { key: 'revenue', label: ADMIN_TEXT.revenue, value: formatAmount(revenue), change: CHANGES.revenue },
    { key: 'orders', label: ADMIN_TEXT.orderCount, value: String(orders.length), change: CHANGES.orders },
    { key: 'customers', label: ADMIN_TEXT.customerCount, value: String(customers), change: CHANGES.customers },
    { key: 'average', label: ADMIN_TEXT.averageOrder, value: formatAmount(average), change: CHANGES.average },
  ]
}

function statusesOf(orders: readonly Order[]): readonly StatusShare[] {
  return STATUS_OPTIONS.map((option): StatusShare => {
    const count = orders.filter((order) => order.status === option.value).length
    return {
      status: option.value,
      label: option.label,
      count,
      percent: orders.length === 0 ? 0 : Math.round((count / orders.length) * PERCENT),
    }
  })
}

/** The dashboard reads the LIVE orders: adding or deleting one on the orders page changes these figures. */
export function dashboardOf(orders: readonly Order[]): Dashboard {
  return { figures: figuresOf(orders), statuses: statusesOf(orders), latest: orders.slice(0, LATEST_COUNT) }
}

function folded(text: string): string {
  return text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
}

/** The search of the orders page: by customer or email, ignoring case and accents. */
export function matchesSearch(order: Order, search: string): boolean {
  const wanted = folded(search.trim())
  return wanted === '' || folded(order.customer).includes(wanted) || folded(order.email).includes(wanted)
}
