import { type ReactNode } from 'react'
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, TextField } from '@mui/material'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import dayjs from 'dayjs'

import { STATUS_OPTIONS, TEXT, isOrderStatus } from '../../apps/shared/orders.js'
import { type OrdersAdmin } from '../shared/state.js'

interface Props {
  readonly orders: OrdersAdmin
}

const FORM_ID = 'new-order'
const TITLE_ID = 'new-order-title'
const DAY_FORMAT = 'YYYY-MM-DD'

function OrderFields({ orders }: Props): ReactNode {
  const { draft, errors, setField } = orders
  return (
    <Box component="form" id={FORM_ID} className="admin-form" noValidate onSubmit={orders.submit} sx={{ pt: 1 }}>
      <TextField label={TEXT.customer} required value={draft.customer} error={errors.customer !== undefined}
        helperText={errors.customer} onChange={(event) => { setField('customer', event.target.value) }} />
      <TextField label={TEXT.email} required type="email" value={draft.email} error={errors.email !== undefined}
        helperText={errors.email} onChange={(event) => { setField('email', event.target.value) }} />
      <TextField label={TEXT.amount} required type="number" value={draft.amount ?? ''}
        error={errors.amount !== undefined} helperText={errors.amount}
        onChange={(event) => { setField('amount', event.target.value === '' ? null : Number(event.target.value)) }} />
      <DatePicker label={TEXT.date} value={draft.date === null ? null : dayjs(draft.date)}
        onChange={(value) => { setField('date', value?.isValid() === true ? value.format(DAY_FORMAT) : null) }}
        slotProps={{ textField: { required: true, error: errors.date !== undefined, helperText: errors.date } }} />
      <TextField select label={TEXT.status} required value={draft.status ?? ''} error={errors.status !== undefined}
        helperText={errors.status}
        onChange={(event) => { setField('status', isOrderStatus(event.target.value) ? event.target.value : null) }}>
        {STATUS_OPTIONS.map((option) => <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>)}
      </TextField>
    </Box>
  )
}

/** The form dialog of the documentation: the form inside the content and the submit button, outside, tied by `form`. */
export function OrderDialog({ orders }: Props): ReactNode {
  return (
    <Dialog open={orders.dialogOpen} onClose={orders.closeDialog} aria-labelledby={TITLE_ID} fullWidth maxWidth="xs">
      <DialogTitle id={TITLE_ID}>{TEXT.formTitle}</DialogTitle>
      <DialogContent>
        <OrderFields orders={orders} />
      </DialogContent>
      <DialogActions>
        <Button onClick={orders.closeDialog}>{TEXT.cancel}</Button>
        <Button type="submit" form={FORM_ID} variant="contained">{TEXT.submit}</Button>
      </DialogActions>
    </Dialog>
  )
}
