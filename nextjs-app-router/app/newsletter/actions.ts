'use server'

import type { SubmitResponse } from '@amset-ui/react/form'

import { NEWSLETTER_SCHEMA } from './schema'

/*
 * A pretend mailing list kept in the server's memory (it empties on restart). It
 * starts with one address so you can see a server-side field error. Swap these two
 * functions for your provider: Resend, Mailchimp, your database...
 */
const SUBSCRIBERS = new Set<string>(['taken@example.com'])

async function isSubscribed(email: string): Promise<boolean> {
  return Promise.resolve(SUBSCRIBERS.has(email))
}

async function saveSubscriber(email: string): Promise<void> {
  SUBSCRIBERS.add(email)
  await Promise.resolve()
}

/*
 * A Server Action: runs on the server, never in the browser. It validates again
 * with the same schema (the browser check is a convenience, not security) and
 * answers in the shape `Form` understands: `errors` lands on each field, `error`
 * on the summary at the top.
 */
export async function subscribe(input: unknown): Promise<SubmitResponse> {
  const parsed = NEWSLETTER_SCHEMA.safeParse(input)
  if (!parsed.success) {
    const errors: Record<string, string> = {}
    for (const issue of parsed.error.issues) errors[issue.path.join('.')] = issue.message
    return { errors }
  }
  const email = parsed.data.email.toLowerCase()
  if (await isSubscribed(email)) return { errors: { email: 'This address is already subscribed.' } }
  await saveSubscriber(email)
  return {}
}
