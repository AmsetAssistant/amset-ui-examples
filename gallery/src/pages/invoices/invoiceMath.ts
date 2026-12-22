import { calculateInvoice, type Tone } from '@amset-ui/react'

import type { Invoice, InvoiceStatus } from '../../data/invoices'

export const STATUS_TONE: Readonly<Record<InvoiceStatus, Tone>> = {
  Draft: 'neutral',
  Sent: 'info',
  Paid: 'success',
  Overdue: 'error',
}

/** The invoice total with VAT, worked out by the library from its lines. */
export function totalOf(invoice: Invoice): number {
  return calculateInvoice(invoice.lines).total
}

export function sumOf(invoices: readonly Invoice[]): number {
  return invoices.reduce((sum, invoice) => sum + totalOf(invoice), 0)
}
