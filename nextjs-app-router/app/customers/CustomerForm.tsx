'use client'

import { Button, Card, Checkbox, EmptyState, List, Stack, TextField, UsersIcon } from '@amset-ui/react'
import { useState, type FormEvent, type ReactNode } from 'react'

interface Customer {
  readonly id: number
  readonly name: string
  readonly email: string
  readonly newsletter: boolean
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function emailError(email: string): string | undefined {
  if (email.trim() === '') return 'Enter an email address.'
  return EMAIL_PATTERN.test(email.trim()) ? undefined : 'This does not look like an email address.'
}

/**
 * A controlled form: the fields keep their value in React state, the errors are
 * shown on submit and the list below grows with every customer you add. Nothing
 * is sent anywhere; plug your own API into `addCustomer`.
 */
export function CustomerForm(): ReactNode {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [newsletter, setNewsletter] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [customers, setCustomers] = useState<readonly Customer[]>([])

  const nameError = submitted && name.trim() === '' ? 'Enter a name.' : undefined
  const mailError = submitted ? emailError(email) : undefined

  function addCustomer(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault()
    setSubmitted(true)
    if (name.trim() === '' || emailError(email) !== undefined) return
    setCustomers((current) => [...current, { id: current.length + 1, name: name.trim(), email: email.trim(), newsletter }])
    setName('')
    setEmail('')
    setNewsletter(false)
    setSubmitted(false)
  }

  return (
    <Stack gap="lg">
      <Card title="New customer">
        <form noValidate onSubmit={addCustomer}>
          <Stack gap="md">
            <TextField label="Name" required value={name} onChange={setName} error={nameError} autoComplete="name" />
            <TextField
              label="Email"
              type="email"
              required
              value={email}
              onChange={setEmail}
              error={mailError}
              autoComplete="email"
            />
            <Checkbox selected={newsletter} onChange={setNewsletter}>
              Send them the newsletter
            </Checkbox>
            <div>
              <Button variant="solid" type="submit">
                Add customer
              </Button>
            </div>
          </Stack>
        </form>
      </Card>
      {customers.length === 0 ? (
        <EmptyState icon={<UsersIcon />} title="No customers yet" description="The ones you add with the form appear here." />
      ) : (
        <Card title={`Customers (${customers.length})`}>
          <List
            label="Customers"
            items={customers.map((customer) => ({
              key: String(customer.id),
              content: `${customer.name} · ${customer.email}${customer.newsletter ? ' · newsletter' : ''}`,
            }))}
          />
        </Card>
      )}
    </Stack>
  )
}
