import { Avatar, Stack, Table, Tag, Text, type TableColumn } from '@amset-ui/react'
import type { ReactNode } from 'react'

import type { Customer } from '../../data/customers'
import { euros, shortDate } from '../../data/today'
import { PLAN_TONE, STATUS_TONE } from './tones'

const PAGE_SIZE = 10
const PAGE_SIZES = [10, 25] as const

function CompanyCell({ customer }: { readonly customer: Customer }): ReactNode {
  return (
    <Stack direction="row" gap="sm" align="center">
      <Avatar name={customer.company} size="sm" shape="square" />
      <Stack gap="none">
        <Text weight="medium">{customer.company}</Text>
        <Text textStyle="caption" ink="secondary">{customer.contact}</Text>
      </Stack>
    </Stack>
  )
}

const COLUMNS: readonly TableColumn<Customer>[] = [
  { key: 'company', title: 'Company', rowHeader: true, sortable: true, fixed: true, render: (row) => <CompanyCell customer={row} /> },
  { key: 'status', title: 'Status', sortable: true, render: (row) => <Tag tone={STATUS_TONE[row.status]} size="sm">{row.status}</Tag> },
  { key: 'plan', title: 'Plan', sortable: true, render: (row) => <Tag tone={PLAN_TONE[row.plan]} variant="outline" size="sm" withoutDot>{row.plan}</Tag> },
  { key: 'owner', title: 'Owner', sortable: true, hideBelow: 'md' },
  { key: 'city', title: 'City', sortable: true, hideBelow: 'lg', render: (row) => `${row.city}, ${row.country}` },
  // `aggregate` adds the total of what is visible to the footer.
  { key: 'mrr', title: 'MRR', numeric: true, sortable: true, render: (row) => euros(row.mrr), aggregate: 'sum', aggregateFormat: euros },
  { key: 'since', title: 'Customer since', sortable: true, hideBelow: 'lg', render: (row) => shortDate(row.since) },
  { key: 'email', title: 'Email', hiddenByDefault: true, copyable: true },
]

interface CustomerTableProps {
  readonly rows: readonly Customer[]
  readonly selected: readonly string[]
  readonly onSelectionChange: (keys: readonly string[]) => void
  readonly onOpen: (customer: Customer) => void
}

/** The customer list: sortable, paged, selectable, and each row opens its detail. */
export function CustomerTable({ rows, selected, onSelectionChange, onOpen }: CustomerTableProps): ReactNode {
  return (
    <Table
      label="Customers"
      columns={COLUMNS}
      rows={rows}
      rowKey={(row) => row.id}
      selection="multiple"
      selectionMenu
      selectedKeys={selected}
      onSelectionChange={onSelectionChange}
      onRowPress={onOpen}
      pagination={{ size: PAGE_SIZE, sizes: PAGE_SIZES, shape: 'full' }}
      exportCsv={{ fileName: 'customers' }}
      emptyMessage="No customer matches these filters."
    />
  )
}
