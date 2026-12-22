import {
  Amount,
  BellIcon,
  Button,
  Card,
  CheckboxCard,
  CouponField,
  Grid,
  Stack,
  StarIcon,
  Text,
  ToggleButton,
  ToggleChip,
  ToggleChipGroup,
  useNotifications,
  type AppliedCoupon,
  type CouponResult,
} from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { VALID_COUPONS } from '../../data/forms'
import { FormWithResult } from './FormWithResult'

interface AddOn {
  readonly key: string
  readonly title: string
  readonly description: string
  readonly monthly: number
}

const ADD_ONS: readonly AddOn[] = [
  { key: 'seats', title: '10 extra seats', description: 'For the warehouse team', monthly: 90 },
  { key: 'storage', title: '1 TB storage', description: 'Product photos and invoices', monthly: 25 },
  { key: 'support', title: 'Priority support', description: 'Answer within one hour', monthly: 120 },
]
const BASE_MONTHLY = 290
const COUPON_DELAY_MS = 600

/** Pretend to ask the server whether a code is valid. */
function checkCoupon(code: string): Promise<CouponResult> {
  const description = VALID_COUPONS[code]
  return new Promise((resolve) => {
    window.setTimeout(() => resolve(description === undefined ? { valid: false, reason: 'That code does not exist or has expired.' } : { valid: true, description }), COUPON_DELAY_MS)
  })
}

function monthlyTotal(addOns: readonly string[]): number {
  return ADD_ONS.filter((addOn) => addOns.includes(addOn.key)).reduce((sum, addOn) => sum + addOn.monthly, BASE_MONTHLY)
}

/** The Business plan with its add-ons, how we keep in touch, and a discount code. */
export function PlanOptions(): ReactNode {
  const notifications = useNotifications()
  const [addOns, setAddOns] = useState<readonly string[]>(['seats'])
  const [channels, setChannels] = useState<readonly string[]>(['email'])
  const [annual, setAnnual] = useState(false)
  const [featured, setFeatured] = useState(true)
  const [alerts, setAlerts] = useState(true)
  const [coupon, setCoupon] = useState<AppliedCoupon | null>(null)
  const [sent, setSent] = useState<unknown>(null)
  const toggle = (key: string) => (on: boolean): void => setAddOns((old) => (on ? [...old, key] : old.filter((item) => item !== key)))
  const confirm = (): void => {
    setSent({ plan: 'business', billing: annual ? 'annual' : 'monthly', addOns, channels, featuredListing: featured, usageAlerts: alerts, coupon: coupon?.code ?? null, monthly: monthlyTotal(addOns) })
    notifications.show({ title: 'Plan updated', text: 'Changes apply from your next invoice.', tone: 'success' })
  }
  return (
    <FormWithResult resultTitle="Plan change" result={sent}>
      <Card title="Business plan" subtitle="Northwind Traders · renews on Jan 1, 2027" footer={<PlanFooter total={monthlyTotal(addOns)} onConfirm={confirm} />}>
        <Stack gap="lg">
          <Grid columns={3} gap="md" min="12rem">
            {ADD_ONS.map((addOn) => (
              <CheckboxCard key={addOn.key} value={addOn.key} description={`${addOn.description} · €${addOn.monthly}/month`} selected={addOns.includes(addOn.key)} onChange={toggle(addOn.key)}>
                {addOn.title}
              </CheckboxCard>
            ))}
          </Grid>
          <Stack direction="row" gap="sm" wrap>
            <ToggleButton label="Annual billing (2 months free)" selected={annual} onChange={setAnnual} />
            <ToggleButton label="Featured listing" icon={<StarIcon />} selected={featured} onChange={setFeatured} />
          </Stack>
          <ToggleChipGroup label="Send account updates by" multiple disallowEmpty value={channels} onChange={setChannels}>
            <ToggleChip value="email">Email</ToggleChip>
            <ToggleChip value="sms">SMS</ToggleChip>
            <ToggleChip value="slack">Slack</ToggleChip>
          </ToggleChipGroup>
          <ToggleChip icon={<BellIcon />} withCheck selected={alerts} onChange={setAlerts}>Alert me at 80% of usage</ToggleChip>
          <CouponField label="Discount code" applied={coupon} onApply={checkCoupon} onAccept={setCoupon} onRemove={() => setCoupon(null)} />
        </Stack>
      </Card>
    </FormWithResult>
  )
}

function PlanFooter({ total, onConfirm }: { readonly total: number; readonly onConfirm: () => void }): ReactNode {
  return (
    <Stack direction="row" justify="between" align="center" gap="md">
      <Stack direction="row" gap="xs" align="center">
        <Amount quantity={total} currency="EUR" />
        <Text textStyle="caption" ink="secondary">per month, VAT excluded</Text>
      </Stack>
      <Button onPress={onConfirm}>Confirm changes</Button>
    </Stack>
  )
}
