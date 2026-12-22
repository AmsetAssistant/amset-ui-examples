'use client'

import { Alert, Card, Stack } from '@amset-ui/react'
import { Form, FormCheckbox, FormTextField, SubmitButton, type SubmitResponse } from '@amset-ui/react/form'
import { useState, type ReactNode } from 'react'

import { subscribe } from './actions'
import { NEWSLETTER_SCHEMA, type NewsletterValues } from './schema'

/**
 * `Form` from `@amset-ui/react/form` checks the schema in the browser, then calls the
 * Server Action; whatever the server rejects comes back on its field.
 * Try `taken@example.com` to see a server-side error. A short form shows each
 * error under its field only; `summary` is for long forms.
 */
export function NewsletterForm(): ReactNode {
  const [subscribed, setSubscribed] = useState<string | null>(null)

  async function submit(values: NewsletterValues): Promise<SubmitResponse | undefined> {
    const response = await subscribe(values)
    if (response.error !== undefined || response.errors !== undefined) return response
    setSubscribed(values.email)
    return undefined
  }

  return (
    <Card title="Get the next guide by email">
      {subscribed === null ? (
        <Form<NewsletterValues> schema={NEWSLETTER_SCHEMA} onSubmit={submit} summary={false}>
          <Stack gap="md">
            <FormTextField<NewsletterValues> name="email" label="Email" type="email" autoComplete="email" required />
            <FormCheckbox<NewsletterValues> name="consent">I want one email a month. I can unsubscribe at any time.</FormCheckbox>
            <SubmitButton>Subscribe</SubmitButton>
          </Stack>
        </Form>
      ) : (
        <Alert tone="success" title="You are subscribed">
          The next guide goes to {subscribed}.
        </Alert>
      )}
    </Card>
  )
}
