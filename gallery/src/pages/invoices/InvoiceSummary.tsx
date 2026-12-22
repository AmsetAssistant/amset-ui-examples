import { Card, Grid, Stat } from '@amset-ui/react'
import type { ReactNode } from 'react'

import type { Invoice } from '../../data/invoices'
import { euros } from '../../data/today'
import { sumOf } from './invoiceMath'

function withStatus(invoices: readonly Invoice[], ...statuses: readonly Invoice['status'][]): readonly Invoice[] {
  return invoices.filter((invoice) => statuses.includes(invoice.status))
}

/** Four numbers over the invoices: what is owed, what is late, what came in and what is not sent yet. */
export function InvoiceSummary({ invoices }: { readonly invoices: readonly Invoice[] }): ReactNode {
  const outstanding = withStatus(invoices, 'Sent', 'Overdue')
  const overdue = withStatus(invoices, 'Overdue')
  const paid = withStatus(invoices, 'Paid')
  const drafts = withStatus(invoices, 'Draft')
  return (
    <Grid fixed columns={{ base: 1, md: 2, xl: 4 }} gap="md">
      <Card><Stat label="Outstanding" value={euros(sumOf(outstanding))} detail={`${outstanding.length} invoices`} /></Card>
      <Card><Stat label="Overdue" value={euros(sumOf(overdue))} detail={`${overdue.length} invoices`} tone="error" /></Card>
      <Card><Stat label="Paid" value={euros(sumOf(paid))} detail={`${paid.length} invoices`} tone="success" /></Card>
      <Card><Stat label="Drafts" value={drafts.length} detail={euros(sumOf(drafts))} /></Card>
    </Grid>
  )
}
