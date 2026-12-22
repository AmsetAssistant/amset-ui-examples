import { Card, Grid, GridItem, OrderSummary, PageHeader, Stack, subtotal, useNotifications, type AppliedCoupon, type OrderLine } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { CART_LINES, CURRENCY, ORDER_NUMBER, SHIPPING_METHODS } from '../data/orders'
import { adjustmentsOf, checkCoupon, taxesOf } from './checkout/cart'
import { CheckoutFlow } from './checkout/CheckoutFlow'
import { OrderTracking } from './checkout/OrderTracking'

/** A three-step checkout with a live order summary, then tracking once the order is placed. */
export default function CheckoutPage(): ReactNode {
  return (
    <Stack gap="lg">
      <PageHeader title="Checkout" description="Address, delivery and card in three steps, with the cart and a promo code alongside." />
      <Checkout />
    </Stack>
  )
}

function Checkout(): ReactNode {
  const notifications = useNotifications()
  const [lines, setLines] = useState<readonly OrderLine[]>(CART_LINES)
  const [coupon, setCoupon] = useState<AppliedCoupon | null>(null)
  const [method, setMethod] = useState('standard')
  const [pickupPoint, setPickupPoint] = useState<string | null>(null)
  const [placed, setPlaced] = useState(false)

  const settings = adjustmentsOf(lines, SHIPPING_METHODS.find((one) => one.key === method), coupon)
  const taxes = taxesOf(lines, coupon)
  const place = (): void => {
    setPlaced(true)
    notifications.show({ title: `Order ${ORDER_NUMBER} placed`, text: 'Nothing was charged: this is a demo.', tone: 'success' })
  }
  if (placed) return <OrderTracking lines={lines} settings={settings} taxes={taxes} onRestart={() => setPlaced(false)} />

  const changeQuantity = (key: string, quantity: number): void => {
    setLines((old) => old.map((line) => (line.key === key ? { ...line, quantity } : line)))
  }
  const remove = (key: string): void => setLines((old) => old.filter((line) => line.key !== key))
  const delivery = { method, onMethod: setMethod, pickupPoint, onPickupPoint: setPickupPoint, subtotal: subtotal(lines) }

  return (
    <Grid columns={{ base: 1, xl: 12 }} fixed gap="lg">
      <GridItem span={{ base: 1, xl: 8 }}>
        <CheckoutFlow delivery={delivery} onPlaced={place} />
      </GridItem>
      <GridItem span={{ base: 1, xl: 4 }}>
        <Card>
          <OrderSummary
            title="Your cart"
            lines={lines}
            settings={settings}
            taxes={taxes}
            taxMode="exclusive"
            currency={CURRENCY}
            empty="Your cart is empty."
            onQuantityChange={changeQuantity}
            onRemove={remove}
            coupon={{ applied: coupon, onApply: checkCoupon, onAccept: setCoupon, onRemove: () => setCoupon(null), label: 'Promo code' }}
          />
        </Card>
      </GridItem>
    </Grid>
  )
}
