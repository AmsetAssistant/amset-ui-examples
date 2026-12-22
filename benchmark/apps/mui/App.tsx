import { useState, type ReactNode } from 'react'
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  MenuItem,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TableSortLabel,
  TextField,
  Typography,
} from '@mui/material'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { esES } from '@mui/x-date-pickers/locales'
import dayjs from 'dayjs'
import 'dayjs/locale/es'

import {
  PAGE_SIZES,
  STATUS_OPTIONS,
  TEXT,
  formatAmount,
  isOrderStatus,
  nextSort,
  pageOf,
  removeLabel,
  removeTitle,
  sortOrders,
  statusLabel,
  type Sort,
  type SortKey,
} from '../shared/orders.js'
import { useOrders } from '../shared/useOrders.js'

const PICKER_TEXT = esES.components.MuiLocalizationProvider.defaultProps.localeText
const DIALOG_TITLE_ID = 'remove-title'
const DIALOG_TEXT_ID = 'remove-text'

function pageLabel(type: 'first' | 'last' | 'next' | 'previous'): string {
  return type === 'next' ? TEXT.nextPage : type === 'previous' ? TEXT.previousPage : type
}

export function App(): ReactNode {
  const screen = useOrders()
  const { draft, errors } = screen
  const [sort, setSort] = useState<Sort | null>(null)
  const visible = pageOf(sortOrders(screen.orders, sort), screen.page, screen.pageSize)

  function sortHeader(key: SortKey, title: string, numeric = false): ReactNode {
    const active = sort?.key === key
    return (
      <TableCell align={numeric ? 'right' : 'left'} sortDirection={active ? sort.direction : false}>
        <TableSortLabel active={active} direction={active ? sort.direction : 'asc'}
          onClick={() => { setSort((current) => nextSort(current, key)) }}>
          {title}
        </TableSortLabel>
      </TableCell>
    )
  }

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="es" localeText={PICKER_TEXT}>
      <main className="page">
        <Typography variant="h4" component="h1">{TEXT.title}</Typography>
        <form className="order-form" noValidate onSubmit={screen.submit} aria-labelledby="form-title">
          <Typography variant="h6" component="h2" id="form-title">{TEXT.formTitle}</Typography>
          <TextField label={TEXT.customer} required value={draft.customer} error={errors.customer !== undefined}
            helperText={errors.customer} onChange={(event) => { screen.setField('customer', event.target.value) }} />
          <TextField label={TEXT.email} required type="email" value={draft.email} error={errors.email !== undefined}
            helperText={errors.email} onChange={(event) => { screen.setField('email', event.target.value) }} />
          <TextField label={TEXT.amount} required type="number" value={draft.amount ?? ''}
            error={errors.amount !== undefined} helperText={errors.amount}
            onChange={(event) => { screen.setField('amount', event.target.value === '' ? null : Number(event.target.value)) }} />
          <DatePicker label={TEXT.date} value={draft.date === null ? null : dayjs(draft.date)}
            onChange={(value) => { screen.setField('date', value?.isValid() === true ? value.format('YYYY-MM-DD') : null) }}
            slotProps={{ textField: { required: true, error: errors.date !== undefined, helperText: errors.date } }} />
          <TextField select label={TEXT.status} required value={draft.status ?? ''} error={errors.status !== undefined}
            helperText={errors.status}
            onChange={(event) => { screen.setField('status', isOrderStatus(event.target.value) ? event.target.value : null) }}>
            {STATUS_OPTIONS.map((option) => <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>)}
          </TextField>
          <Button type="submit" variant="contained" className="submit">{TEXT.submit}</Button>
        </form>
        <div role="status" className="announcement"><Typography>{screen.announcement}</Typography></div>
        <Paper>
          <TableContainer>
            <Table aria-label={TEXT.tableLabel} size="small">
              <TableHead>
                <TableRow>
                  {sortHeader('customer', TEXT.customer)}
                  {sortHeader('amount', TEXT.amount, true)}
                  <TableCell>{TEXT.date}</TableCell>
                  <TableCell>{TEXT.status}</TableCell>
                  <TableCell>{TEXT.actions}</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {visible.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell component="th" scope="row">{order.customer}</TableCell>
                    <TableCell align="right">{formatAmount(order.amount)}</TableCell>
                    <TableCell>{order.date}</TableCell>
                    <TableCell>{statusLabel(order.status)}</TableCell>
                    <TableCell>
                      <Button size="small" color="error" aria-label={removeLabel(order)}
                        onClick={() => { screen.askRemoval(order) }}>
                        {TEXT.remove}
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination component="div" count={screen.orders.length} page={screen.page - 1}
            rowsPerPage={screen.pageSize} rowsPerPageOptions={[...PAGE_SIZES]}
            labelRowsPerPage="Filas por página" getItemAriaLabel={pageLabel}
            labelDisplayedRows={({ from, to, count }) => `${String(from)}-${String(to)} de ${String(count)}`}
            onPageChange={(_, page) => { screen.setPage(page + 1) }}
            onRowsPerPageChange={(event) => { screen.setPageSize(Number(event.target.value)) }} />
        </Paper>
        <Dialog open={screen.pendingRemoval !== null} aria-labelledby={DIALOG_TITLE_ID} aria-describedby={DIALOG_TEXT_ID}
          onClose={(_, reason) => { if (reason !== 'backdropClick') screen.cancelRemoval() }}>
          <DialogTitle id={DIALOG_TITLE_ID}>{TEXT.removeTitle}</DialogTitle>
          <DialogContent>
            <DialogContentText id={DIALOG_TEXT_ID}>
              {screen.pendingRemoval === null ? '' : removeTitle(screen.pendingRemoval)}
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={screen.cancelRemoval}>{TEXT.cancel}</Button>
            <Button color="error" variant="contained" onClick={screen.confirmRemoval}>{TEXT.remove}</Button>
          </DialogActions>
        </Dialog>
      </main>
    </LocalizationProvider>
  )
}
