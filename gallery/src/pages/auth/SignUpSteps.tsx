import {
  Grid,
  OptionCard,
  PasswordField,
  PricingTable,
  RadioGroup,
  RadioOption,
  SegmentedGroup,
  Stack,
  TextField,
  priceOf,
} from '@amset-ui/react'
import type { ReactNode } from 'react'

import { BUSINESS_KINDS, COMPANY_SIZES, PLAN_FEATURES, PLAN_INTERVALS, PLANS } from '../../data/auth'
import type { SignUpData, SignUpErrors } from './signUpData'

export interface StepProps {
  readonly data: SignUpData
  readonly errors: SignUpErrors
  readonly set: (key: keyof SignUpData) => (value: string) => void
}

/** Step 1: the person. */
export function AccountStep({ data, errors, set }: StepProps): ReactNode {
  return (
    <Stack gap="md">
      <TextField label="Full name" autoComplete="name" required value={data.name} onChange={set('name')} error={errors.name} />
      <TextField label="Work email" type="email" autoComplete="email" required value={data.email} onChange={set('email')} error={errors.email} />
      <PasswordField label="Password" newPassword showStrength rules="common" required value={data.password} onChange={set('password')} error={errors.password} />
    </Stack>
  )
}

/** Step 2: the company. */
export function CompanyStep({ data, errors, set }: StepProps): ReactNode {
  return (
    <Stack gap="md">
      <TextField label="Company name" autoComplete="organization" required value={data.company} onChange={set('company')} error={errors.company} />
      <SegmentedGroup label="Team size" visibleLabel options={COMPANY_SIZES} value={data.size} onChange={set('size')} />
      <RadioGroup label="What do you sell?" value={data.kind} onChange={set('kind')}>
        {BUSINESS_KINDS.map((kind) => (
          <RadioOption key={kind.key} value={kind.key} description={kind.description}>{kind.label}</RadioOption>
        ))}
      </RadioGroup>
    </Stack>
  )
}

const euros = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })

function priceText(plan: (typeof PLANS)[number], interval: string): string {
  const price = priceOf(plan, interval)
  if (price === 0) return 'Free forever'
  const period = interval === 'yearly' ? 'year' : 'month'
  return `${euros.format(price)} per ${period}`
}

/** Step 3: choose a plan with cards; the full comparison sits right below. */
export function PlanStep({ data, set }: StepProps): ReactNode {
  return (
    <Stack gap="lg">
      <RadioGroup label="Plan" value={data.plan} onChange={set('plan')}>
        <Grid columns={{ base: 1, md: 3 }} gap="sm">
          {PLANS.map((plan) => (
            <OptionCard key={plan.key} value={plan.key} description={priceText(plan, data.interval)}>
              {plan.name}
            </OptionCard>
          ))}
        </Grid>
      </RadioGroup>
      <PricingTable
        label="Compare plans"
        plans={PLANS}
        features={PLAN_FEATURES}
        currency="EUR"
        intervals={PLAN_INTERVALS}
        interval={data.interval}
        onIntervalChange={set('interval')}
        size="sm"
      />
    </Stack>
  )
}
