import { Button, Card, Grid, InstallmentCalculator, MoneyField, Stack, type InstallmentPlan } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

const DEFAULT_MONTHS = 3
const MIN_FINANCED = 300
const MAX_FINANCED = 30_000

const PLANS: readonly InstallmentPlan[] = [
  { months: 3, tin: 0 },
  { months: 6, tin: 0 },
  { months: 12, tin: 6.95, fee: 25 },
]

interface PaymentPanelProps {
  readonly total: number
  readonly canRecord: boolean
  readonly onPaid: () => void
}

/** How the customer can pay: in installments, or record a payment that has come in. */
export function PaymentPanel({ total, canRecord, onPaid }: PaymentPanelProps): ReactNode {
  const [months, setMonths] = useState(DEFAULT_MONTHS)
  const [received, setReceived] = useState<number | null>(null)
  const coversTotal = received !== null && received >= total
  return (
    <Grid columns={2} min="20rem" gap="lg">
      <Card title="Pay in installments" subtitle="What the customer sees on the payment page">
        <InstallmentCalculator
          amount={total}
          plans={PLANS}
          value={months}
          onChange={setMonths}
          minAmount={MIN_FINANCED}
          maxAmount={MAX_FINANCED}
          currency="EUR"
          terms="Financing by Northbank Credit, subject to approval."
        />
      </Card>
      <Card title="Record a payment">
        <Stack gap="md">
          <MoneyField
            label="Payment received"
            currency="EUR"
            value={received}
            onChange={setReceived}
            min={0}
            disabled={!canRecord}
            hint={canRecord ? 'Record the full amount to mark the invoice as paid.' : 'Only sent or overdue invoices take payments.'}
          />
          <Stack direction="row" justify="end">
            <Button tone="success" disabled={!canRecord || !coversTotal} onPress={onPaid}>Mark as paid</Button>
          </Stack>
        </Stack>
      </Card>
    </Grid>
  )
}
