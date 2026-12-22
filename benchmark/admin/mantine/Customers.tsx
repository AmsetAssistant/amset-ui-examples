import { type ReactNode } from 'react'
import { Avatar, Badge, Button, Paper, Table, Title } from '@mantine/core'

import { type Customer } from '../shared/data.js'
import { type CustomersAdmin } from '../shared/state.js'
import { ADMIN_TEXT, editLabel } from '../shared/text.js'
import { CustomerDrawer } from './CustomerDrawer.js'

interface Props {
  readonly customers: CustomersAdmin
}

interface RowProps {
  readonly customer: Customer
  readonly onEdit: (customer: Customer) => void
}

function HeaderRow(): ReactNode {
  return (
    <Table.Tr>
      <Table.Th>{ADMIN_TEXT.name}</Table.Th>
      <Table.Th>{ADMIN_TEXT.email}</Table.Th>
      <Table.Th>{ADMIN_TEXT.city}</Table.Th>
      <Table.Th ta="right">{ADMIN_TEXT.customerOrders}</Table.Th>
      <Table.Th>{ADMIN_TEXT.vip}</Table.Th>
      <Table.Th>{ADMIN_TEXT.actions}</Table.Th>
    </Table.Tr>
  )
}

/** The initials repeat the name written next to them, so they are hidden from a screen reader. */
function CustomerRow({ customer, onEdit }: RowProps): ReactNode {
  return (
    <Table.Tr>
      <Table.Th scope="row" fw={400}>
        <span className="admin-person">
          <Avatar name={customer.name} size="sm" aria-hidden="true" />
          {customer.name}
        </span>
      </Table.Th>
      <Table.Td>{customer.email}</Table.Td>
      <Table.Td>{customer.city}</Table.Td>
      <Table.Td ta="right">{customer.orders}</Table.Td>
      <Table.Td>{customer.vip ? <Badge>{ADMIN_TEXT.vip}</Badge> : null}</Table.Td>
      <Table.Td>
        <Button size="xs" variant="subtle" aria-label={editLabel(customer.name)} onClick={() => { onEdit(customer) }}>
          {ADMIN_TEXT.edit}
        </Button>
      </Table.Td>
    </Table.Tr>
  )
}

export function Customers({ customers }: Props): ReactNode {
  return (
    <div className="admin-page">
      <Title order={1}>{ADMIN_TEXT.customers}</Title>
      <Paper withBorder radius="md">
        <Table.ScrollContainer minWidth={600}>
          <Table aria-label={ADMIN_TEXT.customersTable} highlightOnHover verticalSpacing="sm">
            <Table.Thead>
              <HeaderRow />
            </Table.Thead>
            <Table.Tbody>
              {customers.customers.map((customer) => (
                <CustomerRow key={customer.id} customer={customer} onEdit={customers.edit} />
              ))}
            </Table.Tbody>
          </Table>
        </Table.ScrollContainer>
      </Paper>
      <CustomerDrawer customers={customers} />
    </div>
  )
}
