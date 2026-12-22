import { Button, PageHeader, PlusIcon, Stack } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { INVOICES, type Invoice } from '../data/invoices'
import { dayFromToday } from '../data/today'
import { InvoiceEditor } from './invoices/InvoiceEditor'
import { InvoiceList } from './invoices/InvoiceList'
import { InvoiceSummary } from './invoices/InvoiceSummary'

const PAYMENT_TERMS_DAYS = 30
const FIRST_NUMBER = 422
const DEFAULT_VAT = 21

function blankInvoice(sequence: number): Invoice {
  const number = `INV-2026-0${sequence}`
  return {
    id: `new-${sequence}`, number, customer: '', taxId: '', city: '',
    issued: dayFromToday(0), due: dayFromToday(PAYMENT_TERMS_DAYS), status: 'Draft',
    lines: [{ id: 'l1', description: '', quantity: 1, unitPrice: null, discount: 0, vatRate: DEFAULT_VAT, withholding: 0 }],
  }
}

/** Invoices from draft to paid: totals on top, the list, and the open invoice with its lines and VAT. */
export default function InvoicesPage(): ReactNode {
  const [invoices, setInvoices] = useState<readonly Invoice[]>(INVOICES)
  const [openId, setOpenId] = useState(INVOICES[0]?.id)
  const [nextNumber, setNextNumber] = useState(FIRST_NUMBER)
  const open = invoices.find((invoice) => invoice.id === openId)

  const update = (changed: Invoice): void => setInvoices(invoices.map((invoice) => (invoice.id === changed.id ? changed : invoice)))
  const create = (): void => {
    const invoice = blankInvoice(nextNumber)
    setInvoices([invoice, ...invoices])
    setOpenId(invoice.id)
    setNextNumber(nextNumber + 1)
  }

  return (
    <Stack gap="lg">
      <PageHeader
        title="Invoices"
        description="What you have billed, what is still owed and what is late. Drafts can be edited; VAT is worked out line by line."
        actions={<Button startIcon={<PlusIcon />} onPress={create}>New invoice</Button>}
      />
      <InvoiceSummary invoices={invoices} />
      <InvoiceList invoices={invoices} onOpen={(invoice) => setOpenId(invoice.id)} />
      {open === undefined ? null : <InvoiceEditor invoice={open} onChange={update} />}
    </Stack>
  )
}
