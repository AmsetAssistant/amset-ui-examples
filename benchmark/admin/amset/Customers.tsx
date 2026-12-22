import { type ReactNode } from 'react'
import { Avatar, Button, PageHeader, Table, Tag, type TableColumn } from '@amset-ui/react'

import { type Customer } from '../shared/data.js'
import { type CustomersAdmin } from '../shared/state.js'
import { ADMIN_TEXT, editLabel } from '../shared/text.js'
import { CustomerDrawer } from './CustomerDrawer.js'

interface Props {
  readonly customers: CustomersAdmin
}

function columnsFor(onEdit: (customer: Customer) => void): readonly TableColumn<Customer>[] {
  return [
    {
      key: 'name',
      title: ADMIN_TEXT.name,
      rowHeader: true,
      render: (customer) => (
        <span className="admin-person">
          <Avatar name={customer.name} size="sm" decorative />
          {customer.name}
        </span>
      ),
    },
    { key: 'email', title: ADMIN_TEXT.email },
    { key: 'city', title: ADMIN_TEXT.city },
    { key: 'orders', title: ADMIN_TEXT.customerOrders, numeric: true },
    {
      key: 'vip',
      title: ADMIN_TEXT.vip,
      render: (customer) => (customer.vip ? <Tag tone="accent">{ADMIN_TEXT.vip}</Tag> : null),
    },
    {
      key: 'actions',
      title: ADMIN_TEXT.actions,
      render: (customer) => (
        <Button size="sm" variant="ghost" aria-label={editLabel(customer.name)} onPress={() => { onEdit(customer) }}>
          {ADMIN_TEXT.edit}
        </Button>
      ),
    },
  ]
}

export function Customers({ customers }: Props): ReactNode {
  return (
    <div className="admin-page">
      <PageHeader title={ADMIN_TEXT.customers} />
      <Table
        label={ADMIN_TEXT.customersTable}
        rows={customers.customers}
        rowKey={(customer) => customer.id}
        columns={columnsFor(customers.edit)}
        pagination={false}
      />
      <CustomerDrawer customers={customers} />
    </div>
  )
}
