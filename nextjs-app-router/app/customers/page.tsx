import { PageHeader, Stack } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { pageSeo } from '../seo'
import { CustomerForm } from './CustomerForm'

/** A back-office screen: kept out of search results (`noindex`) and out of the sitemap. */
export const metadata = pageSeo({
  title: 'Customers',
  description: 'Add a customer with the form.',
  path: '/customers',
  noindex: true,
})

/** The page is a Server Component; only the form is a client component. */
export default function CustomersPage(): ReactNode {
  return (
    <Stack gap="lg">
      <PageHeader title="Customers" description="Add a customer with the form; the list lives in memory." />
      <CustomerForm />
    </Stack>
  )
}
