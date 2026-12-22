import { type ReactNode } from 'react'

import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

import { type Customer } from '../shared/data.js'
import { type CustomersAdmin } from '../shared/state.js'
import { ADMIN_TEXT, editLabel } from '../shared/text.js'
import { CustomerDrawer } from './CustomerDrawer.js'
import { initialsOf } from './initials.js'

interface Props {
  readonly customers: CustomersAdmin
}

interface RowProps {
  readonly customer: Customer
  readonly onEdit: (customer: Customer) => void
}

function HeaderRow(): ReactNode {
  return (
    <TableRow>
      <TableHead>{ADMIN_TEXT.name}</TableHead>
      <TableHead>{ADMIN_TEXT.email}</TableHead>
      <TableHead>{ADMIN_TEXT.city}</TableHead>
      <TableHead className="text-right">{ADMIN_TEXT.customerOrders}</TableHead>
      <TableHead>{ADMIN_TEXT.vip}</TableHead>
      <TableHead>{ADMIN_TEXT.actions}</TableHead>
    </TableRow>
  )
}

/** The initials repeat the name written next to them, so they are hidden from a screen reader. */
function CustomerRow({ customer, onEdit }: RowProps): ReactNode {
  return (
    <TableRow>
      <TableCell className="font-medium">
        <span className="admin-person">
          <Avatar size="sm" aria-hidden="true">
            <AvatarFallback>{initialsOf(customer.name)}</AvatarFallback>
          </Avatar>
          {customer.name}
        </span>
      </TableCell>
      <TableCell>{customer.email}</TableCell>
      <TableCell>{customer.city}</TableCell>
      <TableCell className="text-right">{customer.orders}</TableCell>
      <TableCell>{customer.vip ? <Badge>{ADMIN_TEXT.vip}</Badge> : null}</TableCell>
      <TableCell>
        <Button variant="outline" size="sm" aria-label={editLabel(customer.name)} onClick={() => { onEdit(customer) }}>
          {ADMIN_TEXT.edit}
        </Button>
      </TableCell>
    </TableRow>
  )
}

export function Customers({ customers }: Props): ReactNode {
  return (
    <div className="admin-page">
      <h1 className="text-2xl font-semibold">{ADMIN_TEXT.customers}</h1>
      <div className="rounded-lg border">
        <Table aria-label={ADMIN_TEXT.customersTable}>
          <TableHeader>
            <HeaderRow />
          </TableHeader>
          <TableBody>
            {customers.customers.map((customer) => (
              <CustomerRow key={customer.id} customer={customer} onEdit={customers.edit} />
            ))}
          </TableBody>
        </Table>
      </div>
      <CustomerDrawer customers={customers} />
    </div>
  )
}
