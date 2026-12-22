import { Alert, CardField, Checkbox, Stack, type CardData, type CardErrors } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { CHECKOUT_NOW } from '../../data/orders'

interface PaymentStepProps {
  readonly card: CardData
  readonly onCard: (card: CardData) => void
  readonly errors: CardErrors
  readonly billingSame: boolean
  readonly onBillingSame: (same: boolean) => void
}

/** Step 3: the card. Nothing is charged: the gallery has no server. */
export function PaymentStep({ card, onCard, errors, billingSame, onBillingSame }: PaymentStepProps): ReactNode {
  return (
    <Stack gap="md">
      <Alert tone="info" announcement="none">
        This is a demo store. Try 4242 4242 4242 4242 with any future date and any CVC.
      </Alert>
      <CardField label="Card" value={card} onChange={onCard} errors={errors} withHolder today={CHECKOUT_NOW} autoAdvance />
      <Checkbox selected={billingSame} onChange={onBillingSame}>Billing address is the same as shipping</Checkbox>
    </Stack>
  )
}
