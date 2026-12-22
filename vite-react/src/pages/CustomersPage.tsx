import { PageHeader, Stack } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { CustomerForm } from './CustomerForm'

/** A second route: Vite splits it into its own file, downloaded only when you open it or hover its link. */
export default function CustomersPage(): ReactNode {
  return (
    <Stack gap="lg">
      <PageHeader title="Customers" description="Add a customer with the form; the list lives in memory." />
      <CustomerForm />
    </Stack>
  )
}
