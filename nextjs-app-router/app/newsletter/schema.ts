import { z } from 'zod'

/** The same schema checks the form in the browser and the request on the server. */
export const NEWSLETTER_SCHEMA = z.object({
  email: z.email('This does not look like an email address.'),
  consent: z.literal(true, 'Tick the box to receive the newsletter.'),
})

export type NewsletterValues = z.infer<typeof NEWSLETTER_SCHEMA>
