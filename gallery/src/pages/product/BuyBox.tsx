import {
  Amount,
  Button,
  InstallmentMessage,
  QuantityPicker,
  Rating,
  SizeGuide,
  Stack,
  Text,
  Title,
  VariantPicker,
  breakdownAverage,
  useNotifications,
  variant,
  type Selection,
} from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { AXES, BREAKDOWN, COLORS, CURRENCY, GUIDE_MEASURES, GUIDE_SIZES, PRODUCT, VARIANTS } from '../../data/products'

/** The same average the review summary shows, one decimal. */
const ONE_DECIMAL = 10
const AVERAGE = Math.round(breakdownAverage(BREAKDOWN) * ONE_DECIMAL) / ONE_DECIMAL
const REVIEW_COUNT = BREAKDOWN.reduce((sum, segment) => sum + segment.count, 0)
/** Pay in 4 with no interest, from €50 up. */
const PAY_IN_FOUR = [{ months: 4, tin: 0 }] as const
const PAY_IN_FOUR_MIN = 50
/** Warn "only N left" from this many units down. */
const LOW_STOCK = 3

interface BuyBoxProps {
  readonly selection: Selection
  readonly onSelection: (selection: Selection) => void
}

/** Name, price, variants, size guide, quantity and the add-to-cart button. */
export function BuyBox({ selection, onSelection }: BuyBoxProps): ReactNode {
  const [quantity, setQuantity] = useState(1)
  const chosen = variant(VARIANTS, selection, AXES)
  const max = chosen === null || chosen.stock === 0 ? undefined : chosen.stock

  return (
    <Stack gap="md">
      <Stack gap="xs">
        <Text textStyle="caption" ink="secondary">{PRODUCT.brand}</Text>
        <Title level={2}>{PRODUCT.name}</Title>
        <Rating label="Average rating" hiddenLabel value={AVERAGE} readOnly showValue count={REVIEW_COUNT} size="sm" />
      </Stack>
      <Amount quantity={PRODUCT.price} before={PRODUCT.before} currency={CURRENCY} size="lg" highlightOffer />
      <InstallmentMessage amount={PRODUCT.price * quantity} plans={PAY_IN_FOUR} minAmount={PAY_IN_FOUR_MIN} currency={CURRENCY} />
      <Text>{PRODUCT.description}</Text>
      <VariantPicker axes={AXES} variants={VARIANTS} value={selection} onChange={onSelection} />
      <Stack direction="row">
        <SizeGuide label="Harbor Field Jacket sizes, in centimetres" sizes={GUIDE_SIZES} measures={GUIDE_MEASURES} keyMeasure="chest" withInches trigger="Size guide" />
      </Stack>
      <Stack direction="row" gap="sm" align="end" wrap>
        <QuantityPicker label="Quantity" value={quantity} onChange={setQuantity} min={1} max={max} warnFrom={LOW_STOCK} disabled={max === undefined} />
        <AddToCart selection={selection} quantity={quantity} disabled={max === undefined} />
      </Stack>
    </Stack>
  )
}

interface AddToCartProps {
  readonly selection: Selection
  readonly quantity: number
  readonly disabled: boolean
}

function AddToCart({ selection, quantity, disabled }: AddToCartProps): ReactNode {
  const notifications = useNotifications()
  const color = COLORS.find((one) => one.key === selection.color)?.label ?? ''
  const add = (): void => {
    notifications.show({
      title: 'Added to your cart',
      text: `${quantity} × ${PRODUCT.name} (${color}, ${selection.size ?? ''})`,
      tone: 'success',
    })
  }
  return <Button onPress={add} disabled={disabled}>Add to cart</Button>
}
