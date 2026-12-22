import { Amount, SegmentedGroup, Stack, Table, Tag, type TableColumn } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { INVOICE_STATUSES, type Invoice } from '../../data/invoices'
import { shortDate } from '../../data/today'
import { STATUS_TONE, totalOf } from './invoiceMath'

const ALL = 'all'
const FILTERS = [{ key: ALL, label: 'All' }, ...INVOICE_STATUSES.map((status) => ({ key: status, label: status }))]

const COLUMNS: readonly TableColumn<Invoice>[] = [
  { key: 'number', title: 'Number', rowHeader: true, sortable: true },
  { key: 'customer', title: 'Customer', sortable: true },
  { key: 'issued', title: 'Issued', sortable: true, hideBelow: 'md', render: (row) => shortDate(row.issued) },
  { key: 'due', title: 'Due', sortable: true, render: (row) => shortDate(row.due) },
  { key: 'status', title: 'Status', render: (row) => <Tag tone={STATUS_TONE[row.status]} size="sm">{row.status}</Tag> },
  { key: 'total', title: 'Total', numeric: true, sortable: true, value: totalOf, render: (row) => <Amount quantity={totalOf(row)} currency="EUR" size="sm" withDecimals /> },
]

interface InvoiceListProps {
  readonly invoices: readonly Invoice[]
  readonly onOpen: (invoice: Invoice) => void
}

/** The invoices, filtered by status with a segmented control. A row opens the invoice below. */
export function InvoiceList({ invoices, onOpen }: InvoiceListProps): ReactNode {
  const [status, setStatus] = useState<string>(ALL)
  const rows = status === ALL ? invoices : invoices.filter((invoice) => invoice.status === status)
  return (
    <Stack gap="md">
      <SegmentedGroup label="Show invoices" options={FILTERS} value={status} onChange={setStatus} />
      <Table label="Invoices" columns={COLUMNS} rows={rows} rowKey={(row) => row.id} onRowPress={onOpen} pagination={false} emptyMessage="No invoices with this status." />
    </Stack>
  )
}
