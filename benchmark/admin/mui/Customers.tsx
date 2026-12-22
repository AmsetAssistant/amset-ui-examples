import { type ReactNode } from 'react'
import { Button, Chip, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'

import { type Customer } from '../shared/data.js'
import { type CustomersAdmin } from '../shared/state.js'
import { ADMIN_TEXT, editLabel } from '../shared/text.js'
import { CustomerDrawer } from './CustomerDrawer.js'
import { PageTitle } from './PageTitle.js'
import { PersonAvatar } from './PersonAvatar.js'

interface Props {
  readonly customers: CustomersAdmin
}

interface RowProps {
  readonly customer: Customer
  readonly onEdit: (customer: Customer) => void
}

function HeadRow(): ReactNode {
  return (
    <TableRow>
      <TableCell>{ADMIN_TEXT.name}</TableCell>
      <TableCell>{ADMIN_TEXT.email}</TableCell>
      <TableCell>{ADMIN_TEXT.city}</TableCell>
      <TableCell align="right">{ADMIN_TEXT.customerOrders}</TableCell>
      <TableCell>{ADMIN_TEXT.vip}</TableCell>
      <TableCell>{ADMIN_TEXT.actions}</TableCell>
    </TableRow>
  )
}

function CustomerRow({ customer, onEdit }: RowProps): ReactNode {
  return (
    <TableRow hover>
      <TableCell component="th" scope="row">
        <span className="admin-person">
          <PersonAvatar name={customer.name} />
          {customer.name}
        </span>
      </TableCell>
      <TableCell>{customer.email}</TableCell>
      <TableCell>{customer.city}</TableCell>
      <TableCell align="right">{customer.orders}</TableCell>
      <TableCell>{customer.vip ? <Chip size="small" color="primary" label={ADMIN_TEXT.vip} /> : null}</TableCell>
      <TableCell>
        <Button size="small" aria-label={editLabel(customer.name)} onClick={() => { onEdit(customer) }}>
          {ADMIN_TEXT.edit}
        </Button>
      </TableCell>
    </TableRow>
  )
}

export function Customers({ customers }: Props): ReactNode {
  return (
    <div className="admin-page">
      <PageTitle title={ADMIN_TEXT.customers} />
      <TableContainer component={Paper}>
        <Table size="small" aria-label={ADMIN_TEXT.customersTable}>
          <TableHead>
            <HeadRow />
          </TableHead>
          <TableBody>
            {customers.customers.map((customer) => (
              <CustomerRow key={customer.id} customer={customer} onEdit={customers.edit} />
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <CustomerDrawer customers={customers} />
    </div>
  )
}
