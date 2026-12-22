import { Button, Card, EMPTY_CARD, Stack, Steps, cardErrors, type AddressErrors, type CardData, type CardErrors, type PostalAddress } from '@amset-ui/react'
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'

import { CHECKOUT_NOW, EMPTY_US_ADDRESS } from '../../data/orders'
import { AddressStep, contactErrors, type Contact, type ContactErrors } from './AddressStep'
import { usAddressErrors } from './cart'
import { DeliveryStep } from './DeliveryStep'
import { PaymentStep } from './PaymentStep'

const STEPS = [
  { key: 'address', title: 'Address' },
  { key: 'delivery', title: 'Delivery' },
  { key: 'payment', title: 'Payment' },
] as const
const PAYMENT = STEPS.length - 1
const CARD_TITLES = ['Where should we send it?', 'How fast do you need it?', 'How would you like to pay?'] as const
/** The fake payment round trip. */
const PAY_DELAY_MS = 1200

interface Errors {
  readonly contact: ContactErrors
  readonly address: AddressErrors
  readonly card: CardErrors
}
const NO_ERRORS: Errors = { contact: {}, address: {}, card: {} }

export interface DeliveryChoice {
  readonly method: string
  readonly onMethod: (key: string) => void
  readonly pickupPoint: string | null
  readonly onPickupPoint: (key: string) => void
  readonly subtotal: number
}

interface CheckoutFlowProps {
  readonly delivery: DeliveryChoice
  readonly onPlaced: () => void
}

function hasAny(errors: object): boolean {
  return Object.keys(errors).length > 0
}

/** The three checkout steps. Each "Continue" checks only what is on screen. */
export function CheckoutFlow({ delivery, onPlaced }: CheckoutFlowProps): ReactNode {
  const [step, setStep] = useState(0)
  const [contact, setContact] = useState<Contact>({ name: '', phone: '' })
  const [address, setAddress] = useState<PostalAddress>(EMPTY_US_ADDRESS)
  const [card, setCard] = useState<CardData>(EMPTY_CARD)
  const [billingSame, setBillingSame] = useState(true)
  const [errors, setErrors] = useState<Errors>(NO_ERRORS)
  const [paying, setPaying] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const found = (): Errors => {
    if (step === 0) return { ...NO_ERRORS, contact: contactErrors(contact), address: usAddressErrors(address) }
    if (step === PAYMENT) return { ...NO_ERRORS, card: cardErrors(card, CHECKOUT_NOW) }
    return NO_ERRORS
  }
  const submit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault()
    const next = found()
    setErrors(next)
    if (hasAny(next.contact) || hasAny(next.address) || hasAny(next.card)) return
    if (step < PAYMENT) {
      setStep(step + 1)
      return
    }
    setPaying(true)
    timer.current = window.setTimeout(onPlaced, PAY_DELAY_MS)
  }

  const body = [
    <AddressStep key="address" contact={contact} onContact={setContact} contactErrors={errors.contact} address={address} onAddress={setAddress} addressErrors={errors.address} />,
    <DeliveryStep key="delivery" {...delivery} />,
    <PaymentStep key="payment" card={card} onCard={setCard} errors={errors.card} billingSame={billingSame} onBillingSame={setBillingSame} />,
  ][step]

  return (
    <Stack gap="lg">
      <Steps label="Checkout" steps={STEPS} current={step} numbered onPress={(_key, index) => index < step && setStep(index)} />
      <form onSubmit={submit} noValidate>
        <Card
          title={CARD_TITLES[step]}
          footer={
            <Stack direction="row" justify="between">
              <Button variant="outline" onPress={() => setStep(step - 1)} disabled={step === 0 || paying}>Back</Button>
              <Button type="submit" loading={paying}>{step === PAYMENT ? 'Place order' : 'Continue'}</Button>
            </Stack>
          }
        >
          {body}
        </Card>
      </form>
    </Stack>
  )
}
