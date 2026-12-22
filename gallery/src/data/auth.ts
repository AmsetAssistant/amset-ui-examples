import type { PlanFeature, PricingInterval, PricingPlan } from '@amset-ui/react'

/** Length of the one-time code "sent" by email in the recovery flow. */
export const CODE_LENGTH = 6
/** Shortest password the forms accept. */
export const MIN_PASSWORD = 8
/** The address the recovery code "went" to, already filled in for the demo. */
export const SAMPLE_EMAIL = 'test@example.com'

export const PLANS: readonly PricingPlan[] = [
  { key: 'starter', name: 'Starter', price: 0, description: 'For trying things out', prices: { monthly: 0, yearly: 0 } },
  { key: 'team', name: 'Team', price: 29, description: 'For small teams that sell every day', prices: { monthly: 29, yearly: 290 }, featured: true, trialDays: 14 },
  { key: 'business', name: 'Business', price: 79, description: 'More seats, audit log and priority help', prices: { monthly: 79, yearly: 790 } },
]

export const PLAN_INTERVALS: readonly PricingInterval[] = [
  { key: 'monthly', label: 'Monthly', period: 'month', months: 1 },
  { key: 'yearly', label: 'Yearly', period: 'year', months: 12, badge: '2 months free' },
]

export const PLAN_FEATURES: readonly PlanFeature[] = [
  { key: 'users', name: 'Team members', perPlan: { starter: '1', team: '10', business: 'Unlimited' } },
  { key: 'orders', name: 'Orders per month', perPlan: { starter: '50', team: '5,000', business: 'Unlimited' } },
  { key: 'automations', name: 'Automations', perPlan: { starter: false, team: true, business: true } },
  { key: 'audit', name: 'Audit log', perPlan: { starter: false, team: false, business: true } },
  { key: 'support', name: 'Priority support', perPlan: { starter: false, team: false, business: true } },
]

export const BUSINESS_KINDS = [
  { key: 'shop', label: 'Online shop', description: 'You sell products and ship them' },
  { key: 'services', label: 'Services', description: 'You book appointments and send invoices' },
  { key: 'wholesale', label: 'Wholesale', description: 'You sell to other businesses' },
] as const

export const COMPANY_SIZES = [
  { key: '1', label: 'Just me' },
  { key: '2-10', label: '2–10' },
  { key: '11-50', label: '11–50' },
  { key: '50+', label: '50+' },
] as const
