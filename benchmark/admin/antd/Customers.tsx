import { type ReactNode } from 'react'
import { Button, Table, Tag, type TableProps } from 'antd'

import { type Customer } from '../shared/data.js'
import { type CustomersAdmin } from '../shared/state.js'
import { ADMIN_TEXT, editLabel } from '../shared/text.js'
import { CustomerDrawer } from './CustomerDrawer.js'
import { PageTitle } from './PageTitle.js'
import { PersonAvatar } from './PersonAvatar.js'

interface Props {
  readonly customers: CustomersAdmin
}

type Columns = NonNullable<TableProps<Customer>['columns']>

function columnsOf(onEdit: (customer: Customer) => void): Columns {
  return [
    {
      key: 'name',
      title: ADMIN_TEXT.name,
      rowScope: 'row',
      render: (_, customer) => (
        <span className="admin-person">
          <PersonAvatar name={customer.name} />
          {customer.name}
        </span>
      ),
    },
    { key: 'email', dataIndex: 'email', title: ADMIN_TEXT.email },
    { key: 'city', dataIndex: 'city', title: ADMIN_TEXT.city },
    { key: 'orders', dataIndex: 'orders', title: ADMIN_TEXT.customerOrders, align: 'right' },
    { key: 'vip', title: ADMIN_TEXT.vip, render: (_, customer) => (customer.vip ? <Tag color="blue">{ADMIN_TEXT.vip}</Tag> : null) },
    {
      key: 'actions',
      title: ADMIN_TEXT.actions,
      render: (_, customer) => (
        <Button type="link" size="small" aria-label={editLabel(customer.name)} onClick={() => { onEdit(customer) }}>
          {ADMIN_TEXT.edit}
        </Button>
      ),
    },
  ]
}

export function Customers({ customers }: Props): ReactNode {
  return (
    <div className="admin-page">
      <PageTitle title={ADMIN_TEXT.customers} />
      <Table<Customer> rowKey="id" size="middle" columns={columnsOf(customers.edit)} dataSource={[...customers.customers]}
        pagination={false} aria-label={ADMIN_TEXT.customersTable} />
      <CustomerDrawer customers={customers} />
    </div>
  )
}
