import { Button, Card, DocumentField, Grid, InvoiceLinesEditor, SendIcon, Stack, Tag, TextField, type InvoiceLine } from '@amset-ui/react'
import type { ReactNode } from 'react'

import type { Invoice } from '../../data/invoices'
import { shortDate } from '../../data/today'
import { STATUS_TONE, totalOf } from './invoiceMath'
import { PaymentPanel } from './PaymentPanel'

interface InvoiceEditorProps {
  readonly invoice: Invoice
  readonly onChange: (invoice: Invoice) => void
}

function InvoiceFields({ invoice, onChange }: InvoiceEditorProps): ReactNode {
  const draft = invoice.status === 'Draft'
  return (
    <Grid columns={3} min="12rem" gap="md">
      <TextField label="Customer" value={invoice.customer} onChange={(customer) => onChange({ ...invoice, customer })} readOnly={!draft} />
      {/* DocumentField checks the check digit of a Spanish NIF, NIE or CIF; `euVat` also accepts EU VAT numbers. */}
      <DocumentField label="Tax ID" value={invoice.taxId} onChange={(taxId) => onChange({ ...invoice, taxId })} disabled={!draft} euVat />
      <TextField label="Due date" value={shortDate(invoice.due)} readOnly />
    </Grid>
  )
}

/** One invoice: its customer, its lines with VAT and, below, how it gets paid. */
export function InvoiceEditor({ invoice, onChange }: InvoiceEditorProps): ReactNode {
  const draft = invoice.status === 'Draft'
  const setLines = (lines: readonly InvoiceLine[]): void => onChange({ ...invoice, lines })
  return (
    <Stack gap="lg">
      <Card
        title={invoice.number}
        subtitle={`Issued ${shortDate(invoice.issued)}`}
        extra={<Tag tone={STATUS_TONE[invoice.status]}>{invoice.status}</Tag>}
        footer={
          <Stack direction="row" justify="end">
            <Button startIcon={<SendIcon />} disabled={!draft} onPress={() => onChange({ ...invoice, status: 'Sent' })}>Send invoice</Button>
          </Stack>
        }
      >
        <Stack gap="lg">
          <InvoiceFields invoice={invoice} onChange={onChange} />
          <InvoiceLinesEditor label="Invoice lines" value={invoice.lines} onChange={setLines} withWithholding={false} readOnly={!draft} />
        </Stack>
      </Card>
      <PaymentPanel
        key={invoice.id}
        total={totalOf(invoice)}
        canRecord={invoice.status === 'Sent' || invoice.status === 'Overdue'}
        onPaid={() => onChange({ ...invoice, status: 'Paid' })}
      />
    </Stack>
  )
}
