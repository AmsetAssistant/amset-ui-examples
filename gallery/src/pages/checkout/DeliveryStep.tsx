import { ShippingPicker } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { CHECKOUT_NOW, CURRENCY, SHIPPING_METHODS } from '../../data/orders'

/** Orders placed after 2 pm leave the next working day. */
const CUTOFF_HOUR = 14

interface DeliveryStepProps {
  readonly method: string
  readonly onMethod: (key: string) => void
  readonly pickupPoint: string | null
  readonly onPickupPoint: (key: string) => void
  readonly subtotal: number
}

/** Step 2: how it gets there, with real arrival dates counted from "now". */
export function DeliveryStep(props: DeliveryStepProps): ReactNode {
  return (
    <ShippingPicker
      label="Delivery method"
      methods={SHIPPING_METHODS}
      value={props.method}
      onChange={props.onMethod}
      pickupPoint={props.pickupPoint}
      onPickupPointChange={props.onPickupPoint}
      subtotal={props.subtotal}
      currency={CURRENCY}
      now={CHECKOUT_NOW}
      cutoffTime={CUTOFF_HOUR}
      holidays={['2026-12-25']}
    />
  )
}
