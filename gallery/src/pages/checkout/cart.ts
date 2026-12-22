import {
  normalizeCoupon,
  shippingPrice,
  subtotal,
  type AddressErrors,
  type AppliedCoupon,
  type CouponResult,
  type OrderAdjustment,
  type OrderLine,
  type OrderTax,
  type PostalAddress,
  type ShippingMethod,
} from '@amset-ui/react'

import { COUPONS, SALES_TAX_RATE } from '../../data/orders'

/** How long the fake coupon check "takes", so the field shows its spinner. */
const COUPON_DELAY_MS = 700
const CENTS = 100
const PERCENT = 100
const ZIP = /^\d{5}(-\d{4})?$/

function cents(amount: number): number {
  return Math.round(amount * CENTS) / CENTS
}

/** Asks the "server" about a code. Resolves after a short wait, like a real request. */
export function checkCoupon(text: string): Promise<CouponResult> {
  const found = COUPONS[normalizeCoupon(text)]
  const result: CouponResult =
    found === undefined
      ? { valid: false, reason: 'We could not find that code. Check the spelling.' }
      : 'expired' in found
        ? { valid: false, reason: found.expired }
        : { valid: true, description: found.description }
  return new Promise((resolve) => {
    window.setTimeout(() => resolve(result), COUPON_DELAY_MS)
  })
}

function discountOf(lines: readonly OrderLine[], coupon: AppliedCoupon | null): number {
  if (coupon === null) return 0
  const found = COUPONS[coupon.code]
  if (found === undefined || 'expired' in found) return 0
  return cents((subtotal(lines) * found.percent) / PERCENT)
}

/** Discount and shipping lines for the summary. */
export function adjustmentsOf(lines: readonly OrderLine[], method: ShippingMethod | undefined, coupon: AppliedCoupon | null): readonly OrderAdjustment[] {
  const result: OrderAdjustment[] = []
  const discount = discountOf(lines, coupon)
  if (coupon !== null && discount > 0) result.push({ key: 'discount', concept: `Discount (${coupon.code})`, amount: -discount })
  if (method !== undefined) {
    result.push({ key: 'shipping', concept: `Shipping · ${method.name}`, amount: shippingPrice(method, subtotal(lines)), freeText: 'Free' })
  }
  return result
}

/** Sales tax on the goods after the discount (shipping is not taxed here). */
export function taxesOf(lines: readonly OrderLine[], coupon: AppliedCoupon | null): readonly OrderTax[] {
  const base = subtotal(lines) - discountOf(lines, coupon)
  return [{ key: 'sales-tax', name: 'Sales tax (8.25%)', amount: cents(base * SALES_TAX_RATE) }]
}

/** A US address: street, city, state and a 5 or 9 digit ZIP. */
export function usAddressErrors(address: PostalAddress): AddressErrors {
  const errors: { line1?: string; city?: string; region?: string; postalCode?: string } = {}
  if (address.line1.trim() === '') errors.line1 = 'Enter the street and number.'
  if (address.city.trim() === '') errors.city = 'Enter the city.'
  if ((address.region ?? '').trim() === '') errors.region = 'Choose the state.'
  if (!ZIP.test(address.postalCode.trim())) errors.postalCode = 'Enter a ZIP code like 94110.'
  return errors
}
