import { Button, Card, Grid, GridItem, OrderStatus, OrderSummary, Result, type OrderAdjustment, type OrderLine, type OrderTax } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { CURRENCY, MILESTONES, ORDER_NUMBER, TRACKING } from '../../data/orders'

interface OrderTrackingProps {
  readonly lines: readonly OrderLine[]
  readonly settings: readonly OrderAdjustment[]
  readonly taxes: readonly OrderTax[]
  readonly onRestart: () => void
}

/** After "Place order": the confirmation, where the parcel is, and what was bought (read only). */
export function OrderTracking({ lines, settings, taxes, onRestart }: OrderTrackingProps): ReactNode {
  return (
    <Grid columns={{ base: 1, xl: 12 }} fixed gap="lg">
      <GridItem span={{ base: 1, xl: 7 }}>
        <Card>
          <Result
            tone="success"
            title={`Thanks! Order ${ORDER_NUMBER} is confirmed`}
            description="We emailed the receipt. You will get a text when the parcel is out for delivery."
            action={<Button variant="outline" onPress={onRestart}>Back to the cart</Button>}
            headingLevel={2}
          />
          <OrderStatus
            label={`Tracking of order ${ORDER_NUMBER}`}
            milestones={MILESTONES}
            delivery={TRACKING.delivery}
            tracking={TRACKING.number}
            carrier={TRACKING.carrier}
          />
        </Card>
      </GridItem>
      <GridItem span={{ base: 1, xl: 5 }}>
        <Card>
          <OrderSummary title="Your order" lines={lines} settings={settings} taxes={taxes} taxMode="exclusive" currency={CURRENCY} />
        </Card>
      </GridItem>
    </Grid>
  )
}
