import type { AuditEntry, HistoryEntry, QueueSection, TestSuite, VirtualRow } from '@amset-ui/react'

import { dateFromToday, dayFromToday } from './today'

/** The release that is live right now on the Northwind storefront. */
export const RELEASE = {
  version: 'v4.18.2',
  commit: '9f3c2ab71e04d5c8',
  shortCommit: '9f3c2ab',
  branch: 'master',
  author: 'Priya Raman',
  deployedAt: `${dayFromToday(0)}T08:42:00Z`,
} as const

export const API_BASE = 'https://api.northwind.example/v2'

export const DIFF_FILE = 'src/checkout/shipping.ts'

export const DIFF_BEFORE = `import { Cart } from './cart'

const FREE_SHIPPING_FROM = 60
const FLAT_RATE = 4.9

export function shippingCost(cart: Cart): number {
  if (cart.subtotal >= FREE_SHIPPING_FROM) return 0
  return FLAT_RATE
}

export function deliveryDays(country: string): number {
  return country === 'NL' ? 1 : 3
}
`

export const DIFF_AFTER = `import { Cart } from './cart'
import { isRemoteRegion } from './regions'

const FREE_SHIPPING_FROM = 75
const FLAT_RATE = 4.9
const REMOTE_SURCHARGE = 6

export function shippingCost(cart: Cart): number {
  const surcharge = isRemoteRegion(cart.postcode) ? REMOTE_SURCHARGE : 0
  if (cart.subtotal >= FREE_SHIPPING_FROM) return surcharge
  return FLAT_RATE + surcharge
}

export function deliveryDays(country: string): number {
  return country === 'NL' ? 1 : 3
}
`

export const DEPLOYS: readonly HistoryEntry[] = [
  { key: 'd1', title: 'v4.18.2 · free shipping from €75, remote surcharge', date: dateFromToday(0, '08:42'), author: 'Priya Raman', tone: 'warning', detail: '1 failing test after release' },
  { key: 'd2', title: 'v4.18.1 · faster product search', date: dateFromToday(-1, '16:05'), author: 'Tomás Ortega', tone: 'success' },
  { key: 'd3', title: 'v4.18.0 · winter campaign landing', date: dateFromToday(-3, '10:20'), author: 'Lena Fischer', tone: 'success' },
  { key: 'd4', title: 'v4.17.4 · rolled back: payment timeout', date: dateFromToday(-6, '18:47'), author: 'Tomás Ortega', tone: 'error', detail: 'Reverted to v4.17.3 after 12 minutes' },
  { key: 'd5', title: 'v4.17.3 · gift card balance in cart', date: dateFromToday(-8, '09:15'), author: 'Priya Raman', tone: 'success' },
]

const FAILED_ASSERTION = `AssertionError: expected 10.9 to equal 4.9
  shippingCost({ subtotal: 42, postcode: '9999' })`

export const TEST_RUN: readonly TestSuite[] = [
  {
    key: 'shipping',
    name: 'checkout/shipping.test.ts',
    tests: [
      { key: 's1', name: 'is free from €75', status: 'passed', durationMs: 4 },
      { key: 's2', name: 'charges the flat rate below €75', status: 'failed', durationMs: 6, error: FAILED_ASSERTION },
      { key: 's3', name: 'adds the remote surcharge', status: 'passed', durationMs: 3 },
      { key: 's4', name: 'ships to the Faroe Islands', status: 'skipped' },
    ],
  },
  {
    key: 'cart',
    name: 'checkout/cart.test.ts',
    tests: [
      { key: 'c1', name: 'sums line totals', status: 'passed', durationMs: 2 },
      { key: 'c2', name: 'applies a gift card', status: 'passed', durationMs: 5 },
      { key: 'c3', name: 'rejects an expired coupon', status: 'passed', durationMs: 3 },
    ],
  },
  {
    key: 'search',
    name: 'catalog/search.test.ts',
    tests: [
      { key: 'q1', name: 'matches by color', status: 'passed', durationMs: 11 },
      { key: 'q2', name: 'ranks in-stock items first', status: 'passed', durationMs: 18 },
    ],
  },
]

export const ERROR_TITLE = 'TypeError in POST /v2/checkout/quote'

export const ERROR_STACK = `TypeError: Cannot read properties of undefined (reading 'startsWith')
    at isRemoteRegion (/srv/storefront/src/checkout/regions.ts:14:19)
    at shippingCost (/srv/storefront/src/checkout/shipping.ts:9:22)
    at quoteOrder (/srv/storefront/src/checkout/quote.ts:31:18)
    at handler (/srv/storefront/src/routes/checkout.ts:58:24)
    at Layer.handle (/srv/storefront/node_modules/express/lib/router/layer.js:95:5)
    at next (/srv/storefront/node_modules/express/lib/router/route.js:149:13)
    at process.processTicksAndRejections (node:internal/process/task_queues:95:5)`

export const API_REQUEST = `curl ${API_BASE}/orders/NW-10428 -H "Authorization: Bearer $NORTHWIND_TOKEN"`

export const API_RESPONSE = {
  id: 'NW-10428',
  status: 'paid',
  placedAt: `${dayFromToday(-1)}T19:32:11Z`,
  customer: { id: 'cus_2207', name: 'Hannah Becker', email: 'hannah.becker@example.com', plan: 'Member' },
  shipping: { method: 'standard', country: 'DE', postcode: '10115', cost: 0, remote: false },
  lines: [
    { sku: 'PRK-NVY-M', name: 'Harbor parka, navy', quantity: 1, unitPrice: 189 },
    { sku: 'BNE-MUS', name: 'Knit beanie, mustard', quantity: 2, unitPrice: 24.5 },
  ],
  totals: { subtotal: 238, discount: 0, tax: 45.22, total: 238 },
  payment: { provider: 'card', last4: '4242', captured: true },
  tags: ['winter-campaign', 'returning-customer'],
} as const

export const AUDIT_LOG: readonly AuditEntry[] = [
  {
    id: 'a1', actor: { name: 'Priya Raman' }, at: `${dayFromToday(0)}T08:40:00Z`, action: 'updated', kind: 'Setting', target: 'Free shipping threshold',
    changes: [{ field: 'freeShippingFrom', label: 'Free shipping from', before: '€60', after: '€75' }], revertible: true,
  },
  {
    id: 'a2', actor: { name: 'Tomás Ortega' }, at: `${dayFromToday(0)}T07:58:00Z`, action: 'enabled', kind: 'Feature flag', target: 'remote-surcharge',
    changes: [{ field: 'enabled', label: 'Enabled', before: false, after: true }], revertible: true,
  },
  {
    id: 'a3', actor: { name: 'Lena Fischer' }, at: `${dayFromToday(-1)}T15:12:00Z`, action: 'rotated', kind: 'API key', target: 'Payments webhook secret', revertible: false,
  },
  {
    id: 'a4', actor: { name: 'Priya Raman' }, at: `${dayFromToday(-1)}T11:03:00Z`, action: 'invited', kind: 'User', target: 'marco.bianchi@northwind.example',
    changes: [{ field: 'role', label: 'Role', after: 'Developer' }], revertible: false,
  },
  {
    id: 'a5', actor: { name: 'Tomás Ortega' }, at: `${dayFromToday(-2)}T17:45:00Z`, action: 'updated', kind: 'Setting', target: 'Search ranking',
    changes: [{ field: 'boostInStock', label: 'Boost in-stock items', before: 1.2, after: 1.5 }], revertible: true,
  },
  {
    id: 'a6', actor: { name: 'Lena Fischer' }, at: `${dayFromToday(-2)}T09:30:00Z`, action: 'deleted', kind: 'Webhook', target: 'Legacy ERP sync', revertible: false,
  },
]

const LOG_LEVELS = ['INFO', 'INFO', 'INFO', 'WARN', 'INFO', 'ERROR', 'INFO', 'DEBUG'] as const
const LOG_ROUTES = ['GET /products', 'POST /cart', 'POST /checkout/quote', 'GET /orders', 'POST /payments', 'GET /search'] as const
const LOG_LINES = 5000
const LOG_SECONDS_APART = 3
const SECONDS_PER_MINUTE = 60
const MINUTES_PER_HOUR = 60
const LOG_START_HOUR = 6
const PAD = 2
const STATUS_BY_LEVEL: Readonly<Record<(typeof LOG_LEVELS)[number], number>> = { INFO: 200, DEBUG: 200, WARN: 429, ERROR: 500 }

function clockAt(index: number): string {
  const seconds = index * LOG_SECONDS_APART
  const hour = LOG_START_HOUR + Math.floor(seconds / (SECONDS_PER_MINUTE * MINUTES_PER_HOUR))
  const minute = Math.floor(seconds / SECONDS_PER_MINUTE) % MINUTES_PER_HOUR
  const second = seconds % SECONDS_PER_MINUTE
  return [hour, minute, second].map((part) => String(part).padStart(PAD, '0')).join(':')
}

function logLine(index: number): VirtualRow {
  const level = LOG_LEVELS[index % LOG_LEVELS.length] ?? 'INFO'
  const route = LOG_ROUTES[(index * 7) % LOG_ROUTES.length] ?? 'GET /products'
  const ms = 18 + ((index * 37) % 480)
  return {
    key: `req_${(index * 7919).toString(16)}`,
    label: `${clockAt(index)} · ${route}`,
    description: `${String(STATUS_BY_LEVEL[level])} in ${String(ms)} ms`,
    detail: level,
  }
}

/** Today's request log: five thousand lines, generated once. */
export const REQUEST_LOG: readonly VirtualRow[] = Array.from({ length: LOG_LINES }, (_, index) => logLine(index))

export const LATENCY_HOURS = 24
export const LATENCY_ENDPOINTS: readonly string[] = [
  'GET /products', 'GET /products/:id', 'GET /search', 'POST /cart', 'PATCH /cart/:id', 'POST /checkout/quote',
  'POST /checkout', 'POST /payments', 'GET /orders', 'GET /orders/:id', 'POST /returns', 'GET /stores',
  'GET /stock/:sku', 'POST /newsletter', 'GET /gift-cards/:code', 'POST /reviews', 'GET /reviews/:sku', 'POST /auth/login',
  'POST /auth/refresh', 'GET /me', 'PATCH /me', 'GET /wishlist', 'POST /wishlist', 'GET /recommendations',
]

/** p95 latency in ms of one endpoint at one hour of the day. Deterministic so screenshots do not move. */
export function latencyAt(endpoint: number, hour: number): number {
  const busy = hour >= 18 && hour <= 21 ? 2 : 1
  const base = 40 + ((endpoint * 53 + hour * 17) % 160)
  const checkoutSpike = endpoint === 5 && hour >= 8 ? 3 : 1
  return base * busy * checkoutSpike
}

export const SLOW_MS = 300

export const JOB_QUEUE: readonly QueueSection[] = [
  {
    key: 'running',
    title: 'Running',
    items: [
      { key: 'j1', label: 'Rebuild search index', status: 'active', detail: '61% · 18,400 of 30,120 products' },
      { key: 'j2', label: 'Send abandoned-cart emails', status: 'active', detail: 'Batch 3 of 7' },
    ],
  },
  {
    key: 'queued',
    title: 'Queued',
    items: [
      { key: 'j3', label: 'Recalculate shipping quotes for open carts', status: 'pending', detail: 'Waits for the hotfix' },
      { key: 'j4', label: 'Export December orders to accounting', status: 'pending' },
      { key: 'j5', label: 'Resize winter lookbook images', status: 'pending' },
    ],
  },
  {
    key: 'finished',
    title: 'Finished today',
    items: [
      { key: 'j6', label: 'Nightly database backup', status: 'done', detail: '4.2 GB in 6 min' },
      { key: 'j7', label: 'Sync stock from the warehouse', status: 'failed', detail: 'Warehouse API returned 503' },
    ],
  },
]
