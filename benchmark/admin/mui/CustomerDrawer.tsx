import { type ReactNode } from 'react'
import { Box, Button, Checkbox, Drawer, FormControlLabel, TextField, Typography } from '@mui/material'

import { type CustomersAdmin } from '../shared/state.js'
import { ADMIN_TEXT } from '../shared/text.js'

interface Props {
  readonly customers: CustomersAdmin
}

const TITLE_ID = 'edit-customer-title'
const PANEL_WIDTH = 400
const NOTES_ROWS = 3

function CustomerFields({ customers }: Props): ReactNode {
  const { draft, setField } = customers
  return (
    <form className="admin-form" noValidate onSubmit={customers.save}>
      <TextField label={ADMIN_TEXT.name} value={draft.name}
        onChange={(event) => { setField('name', event.target.value) }} />
      <TextField label={ADMIN_TEXT.email} type="email" value={draft.email}
        onChange={(event) => { setField('email', event.target.value) }} />
      <TextField label={ADMIN_TEXT.city} value={draft.city}
        onChange={(event) => { setField('city', event.target.value) }} />
      <FormControlLabel label={ADMIN_TEXT.vipCustomer}
        control={<Checkbox checked={draft.vip} onChange={(_, checked) => { setField('vip', checked) }} />} />
      <TextField label={ADMIN_TEXT.notes} multiline minRows={NOTES_ROWS} value={draft.notes}
        onChange={(event) => { setField('notes', event.target.value) }} />
      <div className="admin-actions">
        <Button onClick={customers.close}>{ADMIN_TEXT.cancel}</Button>
        <Button type="submit" variant="contained">{ADMIN_TEXT.save}</Button>
      </div>
    </form>
  )
}

/** A temporary drawer is already a modal dialog for the library; the title names it. */
export function CustomerDrawer({ customers }: Props): ReactNode {
  return (
    <Drawer anchor="right" open={customers.editing !== null} onClose={customers.close}
      slotProps={{ paper: { 'aria-labelledby': TITLE_ID } }}>
      <Box className="admin-form" sx={{ width: PANEL_WIDTH, p: 3 }}>
        <Typography variant="h6" component="h2" id={TITLE_ID}>{ADMIN_TEXT.editCustomer}</Typography>
        <CustomerFields customers={customers} />
      </Box>
    </Drawer>
  )
}
