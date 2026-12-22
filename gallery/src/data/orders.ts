import type { OrderLine, OrderMilestone, PostalAddress, ShippingMethod } from '@amset-ui/react'

/** The checkout pretends it is this morning, so delivery dates never drift. */
export const CHECKOUT_NOW = new Date('2026-12-15T10:30:00')
export const CURRENCY = 'EUR'
/** State sales tax applied to the goods after the discount. */
export const SALES_TAX_RATE = 0.0825
export const ORDER_NUMBER = 'NW-20418'

export const CART_LINES: readonly OrderLine[] = [
  { key: 'mug', name: 'Stoneware mug, set of 2', detail: 'Glaze: Fog', quantity: 2, price: 24, max: 6 },
  { key: 'pour-over', name: 'Ceramic pour-over dripper', detail: 'Size 02 · Sand', quantity: 1, price: 32, max: 3 },
  { key: 'beans', name: 'House blend beans, 1 lb', detail: 'Whole bean', quantity: 1, price: 18.5, max: 10 },
]

export const EMPTY_US_ADDRESS: PostalAddress = { line1: '', line2: '', postalCode: '', city: '', region: '', country: 'US' }

export const SHIPPING_METHODS: readonly ShippingMethod[] = [
  { key: 'standard', name: 'Standard', description: 'USPS Ground Advantage', price: 5.95, minDays: 3, maxDays: 5, freeFrom: 120 },
  { key: 'express', name: 'Express', description: 'UPS 2nd Day Air', price: 16, minDays: 1, maxDays: 2 },
  {
    key: 'pickup',
    name: 'Pick up in store',
    description: 'Ready in one working day',
    price: 0,
    minDays: 1,
    maxDays: 1,
    kind: 'pickup',
    pickupPoints: [
      { key: 'mission', name: 'Northwind Mission', address: '2140 Valencia St, San Francisco', distance: '1.2 mi', hours: 'Mon–Sat 9:00–19:00' },
      { key: 'oakland', name: 'Northwind Temescal', address: '4920 Telegraph Ave, Oakland', distance: '8.4 mi', hours: 'Every day 10:00–18:00' },
    ],
  },
]

/** Codes the fake server knows. Anything else is "not found". */
export const COUPONS: Readonly<Record<string, { readonly percent: number; readonly description: string } | { readonly expired: string }>> = {
  WINTER10: { percent: 10, description: '10% off everything until December 31' },
  WELCOME15: { percent: 15, description: '15% off your first order' },
  SUMMER20: { expired: 'That code expired on August 31, 2026.' },
}

export const TRACKING = {
  number: '1Z 999 AA1 01 2345 6784',
  carrier: 'UPS',
  delivery: '2026-12-18',
} as const

export const MILESTONES: readonly OrderMilestone[] = [
  { key: 'placed', title: 'Order placed', date: '2026-12-15T10:31', detail: 'Payment confirmed' },
  { key: 'packed', title: 'Packed', detail: 'At our Oakland warehouse' },
  { key: 'shipped', title: 'Shipped' },
  { key: 'out', title: 'Out for delivery' },
  { key: 'delivered', title: 'Delivered' },
]
