import { useState, type ReactNode } from 'react'
import { format, parseISO } from 'date-fns'
import { ArrowDownIcon, ArrowUpDownIcon, ArrowUpIcon, CalendarIcon } from 'lucide-react'
import { es } from 'react-day-picker/locale'

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

import {
  PAGE_SIZES,
  STATUS_OPTIONS,
  TEXT,
  formatAmount,
  isOrderStatus,
  nextSort,
  pageCount,
  pageOf,
  removeLabel,
  removeTitle,
  sortOrders,
  statusLabel,
  type Sort,
  type SortKey,
} from '../shared/orders.js'
import { useOrders } from '../shared/useOrders.js'

/**
 * The screen with shadcn/ui exactly as its installer leaves it today (`shadcn init` and `shadcn add`, see ORIGIN.md):
 * the components in `components/ui` and the `index.css` stylesheet are the ones it generates, untouched. Here they are
 * only used, following the examples in its documentation: `Field` for the fields, `Popover` + `Calendar` for the date,
 * the table with a header button that sorts and `AlertDialog` to confirm.
 */
const STATUS_ITEMS = STATUS_OPTIONS.map((option) => ({ value: option.value, label: option.label }))
const SIZE_ITEMS = PAGE_SIZES.map((size) => ({ value: String(size), label: String(size) }))
const ARIA_SORT = { asc: 'ascending', desc: 'descending' } as const
const SORT_ICON = { asc: ArrowUpIcon, desc: ArrowDownIcon } as const
const STORED_DATE = 'yyyy-MM-dd'
const SHOWN_DATE = 'dd/MM/yyyy'

function amountOf(text: string): number | null {
  return text === '' ? null : Number(text)
}

export function App(): ReactNode {
  const screen = useOrders()
  const { draft, errors } = screen
  const [sort, setSort] = useState<Sort | null>(null)
  const [calendarOpen, setCalendarOpen] = useState(false)
  const visible = pageOf(sortOrders(screen.orders, sort), screen.page, screen.pageSize)
  const pages = pageCount(screen.orders.length, screen.pageSize)
  const chosenDate = draft.date === null ? undefined : parseISO(draft.date)

  function sortHeader(key: SortKey, title: string, numeric = false): ReactNode {
    const active = sort?.key === key
    const Icon = active ? SORT_ICON[sort.direction] : ArrowUpDownIcon
    return (
      <TableHead aria-sort={active ? ARIA_SORT[sort.direction] : 'none'} className={numeric ? 'text-right' : undefined}>
        <Button variant="ghost" size="sm" onClick={() => { setSort((current) => nextSort(current, key)) }}>
          {title} <Icon aria-hidden="true" />
        </Button>
      </TableHead>
    )
  }

  return (
    <main className="page">
      <h1 className="text-2xl font-semibold">{TEXT.title}</h1>
      <form className="order-form" noValidate onSubmit={screen.submit} aria-labelledby="form-title">
        <h2 id="form-title" className="text-lg font-medium">{TEXT.formTitle}</h2>
        <Field data-invalid={errors.customer !== undefined}>
          <FieldLabel htmlFor="customer">{TEXT.customer}</FieldLabel>
          <Input id="customer" required value={draft.customer} aria-invalid={errors.customer !== undefined}
            onChange={(event) => { screen.setField('customer', event.currentTarget.value) }} />
          <FieldError>{errors.customer}</FieldError>
        </Field>
        <Field data-invalid={errors.email !== undefined}>
          <FieldLabel htmlFor="email">{TEXT.email}</FieldLabel>
          <Input id="email" type="email" required value={draft.email} aria-invalid={errors.email !== undefined}
            onChange={(event) => { screen.setField('email', event.currentTarget.value) }} />
          <FieldError>{errors.email}</FieldError>
        </Field>
        <Field data-invalid={errors.amount !== undefined}>
          <FieldLabel htmlFor="amount">{TEXT.amount}</FieldLabel>
          <Input id="amount" type="number" inputMode="decimal" step="0.01" required value={draft.amount ?? ''}
            aria-invalid={errors.amount !== undefined}
            onChange={(event) => { screen.setField('amount', amountOf(event.currentTarget.value)) }} />
          <FieldError>{errors.amount}</FieldError>
        </Field>
        <Field data-invalid={errors.date !== undefined}>
          <FieldLabel htmlFor="date">{TEXT.date}</FieldLabel>
          <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
            <PopoverTrigger render={<Button id="date" variant="outline" className="justify-start font-normal"
              aria-invalid={errors.date !== undefined} />}>
              <CalendarIcon aria-hidden="true" />
              {chosenDate === undefined ? 'Elige una fecha' : format(chosenDate, SHOWN_DATE)}
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar mode="single" locale={es} selected={chosenDate} defaultMonth={chosenDate}
                onSelect={(day) => {
                  screen.setField('date', day === undefined ? null : format(day, STORED_DATE))
                  setCalendarOpen(false)
                }} />
            </PopoverContent>
          </Popover>
          <FieldError>{errors.date}</FieldError>
        </Field>
        <Field data-invalid={errors.status !== undefined}>
          <FieldLabel htmlFor="status">{TEXT.status}</FieldLabel>
          <Select items={STATUS_ITEMS} value={draft.status}
            onValueChange={(value) => { screen.setField('status', isOrderStatus(value) ? value : null) }}>
            <SelectTrigger id="status" className="w-full" aria-invalid={errors.status !== undefined}>
              <SelectValue placeholder="Elige una opción" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {STATUS_ITEMS.map((item) => <SelectItem key={item.value} value={item.value}>{item.label}</SelectItem>)}
              </SelectGroup>
            </SelectContent>
          </Select>
          <FieldError>{errors.status}</FieldError>
        </Field>
        <Button type="submit" className="submit">{TEXT.submit}</Button>
      </form>
      <div role="status" className="announcement">{screen.announcement}</div>
      <div className="rounded-lg border">
        <Table aria-label={TEXT.tableLabel}>
          <TableHeader>
            <TableRow>
              {sortHeader('customer', TEXT.customer)}
              {sortHeader('amount', TEXT.amount, true)}
              <TableHead>{TEXT.date}</TableHead>
              <TableHead>{TEXT.status}</TableHead>
              <TableHead>{TEXT.actions}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {visible.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-medium">{order.customer}</TableCell>
                <TableCell className="text-right">{formatAmount(order.amount)}</TableCell>
                <TableCell>{order.date}</TableCell>
                <TableCell>{statusLabel(order.status)}</TableCell>
                <TableCell>
                  <Button variant="destructive" size="sm" aria-label={removeLabel(order)}
                    onClick={() => { screen.askRemoval(order) }}>
                    {TEXT.remove}
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <nav className="pagination flex items-center gap-4 border-t p-2" aria-label={TEXT.pagination}>
          <Label htmlFor="page-size">Filas por página</Label>
          <Select items={SIZE_ITEMS} value={String(screen.pageSize)}
            onValueChange={(value) => { if (value !== null) screen.setPageSize(Number(value)) }}>
            <SelectTrigger id="page-size" size="sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {SIZE_ITEMS.map((item) => <SelectItem key={item.value} value={item.value}>{item.label}</SelectItem>)}
              </SelectGroup>
            </SelectContent>
          </Select>
          <span className="text-sm">{`Página ${String(screen.page)} de ${String(pages)}`}</span>
          <Button variant="outline" size="sm" disabled={screen.page <= 1} onClick={() => { screen.setPage(screen.page - 1) }}>
            {TEXT.previousPage}
          </Button>
          <Button variant="outline" size="sm" disabled={screen.page >= pages} onClick={() => { screen.setPage(screen.page + 1) }}>
            {TEXT.nextPage}
          </Button>
        </nav>
      </div>
      <AlertDialog open={screen.pendingRemoval !== null} onOpenChange={(open) => { if (!open) screen.cancelRemoval() }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{TEXT.removeTitle}</AlertDialogTitle>
            <AlertDialogDescription>
              {screen.pendingRemoval === null ? '' : removeTitle(screen.pendingRemoval)}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{TEXT.cancel}</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={screen.confirmRemoval}>{TEXT.remove}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </main>
  )
}
