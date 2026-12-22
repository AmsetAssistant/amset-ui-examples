import { type ReactNode } from 'react'
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  MenuItem,
  TextField,
} from '@mui/material'

import { STATUS_OPTIONS, TEXT, isOrderStatus } from '../../apps/shared/orders.js'
import { type OrdersAdmin } from '../shared/state.js'
import { ADMIN_TEXT, removeQuestion } from '../shared/text.js'
import { OrderDialog } from './OrderDialog.js'
import { OrdersTable } from './OrdersTable.js'
import { PageTitle } from './PageTitle.js'

interface Props {
  readonly orders: OrdersAdmin
}

const ALL = 'all'
const REMOVAL_TITLE_ID = 'removal-title'
const REMOVAL_TEXT_ID = 'removal-text'

function RemovalDialog({ orders }: Props): ReactNode {
  return (
    <Dialog open={orders.confirmingRemoval} onClose={orders.cancelRemoval} aria-labelledby={REMOVAL_TITLE_ID}
      aria-describedby={REMOVAL_TEXT_ID}>
      <DialogTitle id={REMOVAL_TITLE_ID}>{ADMIN_TEXT.removeManyTitle}</DialogTitle>
      <DialogContent>
        <DialogContentText id={REMOVAL_TEXT_ID}>{removeQuestion(orders.selected.length)}</DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={orders.cancelRemoval}>{TEXT.cancel}</Button>
        <Button color="error" variant="contained" onClick={orders.confirmRemoval}>{TEXT.remove}</Button>
      </DialogActions>
    </Dialog>
  )
}

function Toolbar({ orders }: Props): ReactNode {
  return (
    <div className="admin-toolbar">
      <TextField label={ADMIN_TEXT.searchOrder} size="small" value={orders.search}
        onChange={(event) => { orders.setSearch(event.target.value) }} />
      <TextField select label={ADMIN_TEXT.filterByStatus} size="small" value={orders.statusFilter}
        onChange={(event) => { orders.setStatusFilter(isOrderStatus(event.target.value) ? event.target.value : ALL) }}>
        <MenuItem value={ALL}>{ADMIN_TEXT.allStatuses}</MenuItem>
        {STATUS_OPTIONS.map((option) => <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>)}
      </TextField>
      <div className="admin-toolbar-end">
        <Button color="error" variant="outlined" disabled={orders.selected.length === 0} onClick={orders.askRemoval}>
          {ADMIN_TEXT.removeSelected}
        </Button>
      </div>
    </div>
  )
}

export function Orders({ orders }: Props): ReactNode {
  return (
    <div className="admin-page">
      <PageTitle
        title={ADMIN_TEXT.orders}
        action={<Button variant="contained" onClick={orders.openDialog}>{ADMIN_TEXT.newOrder}</Button>}
      />
      <Toolbar orders={orders} />
      <OrdersTable orders={orders} />
      <OrderDialog orders={orders} />
      <RemovalDialog orders={orders} />
    </div>
  )
}
