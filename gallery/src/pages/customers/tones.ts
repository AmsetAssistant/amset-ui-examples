import type { Tone } from '@amset-ui/react'

import type { CustomerStatus, Plan } from '../../data/customers'

export const STATUS_TONE: Readonly<Record<CustomerStatus, Tone>> = {
  Active: 'success',
  Trial: 'info',
  Overdue: 'warning',
  Churned: 'neutral',
}

export const PLAN_TONE: Readonly<Record<Plan, Tone>> = {
  Starter: 'neutral',
  Team: 'accent',
  Enterprise: 'secondary',
}
