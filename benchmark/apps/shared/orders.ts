/**
 * What every app shares: the data, the validation, the sorting and the texts.
 *
 * Everything that does not belong to the library lives here and is the same code for all of them, so it weighs the
 * same in each bundle and the difference left is the library's alone. No app validates or sorts "its own way".
 */

export type OrderStatus = 'pending' | 'paid' | 'shipped'

export interface Order {
  readonly id: string
  readonly customer: string
  readonly email: string
  readonly amount: number
  /** YYYY-MM-DD: a calendar day, with no time or zone. */
  readonly date: string
  readonly status: OrderStatus
}

export interface OrderDraft {
  readonly customer: string
  readonly email: string
  /** What was typed in the field; `null` if it is empty. */
  readonly amount: number | null
  readonly date: string | null
  readonly status: OrderStatus | null
}

export type DraftErrors = Readonly<Partial<Record<keyof OrderDraft, string>>>

export type SortKey = 'customer' | 'amount'
export type SortDirection = 'asc' | 'desc'

export interface Sort {
  readonly key: SortKey
  readonly direction: SortDirection
}

export const PAGE_SIZE = 5
/** The same "rows per page" options in every app that ships that selector. */
export const PAGE_SIZES: readonly number[] = [5, 10, 25]
export const DEFAULT_DATE = '2026-10-18'
const MIN_CUSTOMER_LENGTH = 2
const SEED_COUNT = 23
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const STATUS_OPTIONS: readonly { readonly value: OrderStatus; readonly label: string }[] = [
  { value: 'pending', label: 'Pendiente' },
  { value: 'paid', label: 'Pagado' },
  { value: 'shipped', label: 'Enviado' },
]

export const TEXT = {
  title: 'Pedidos',
  formTitle: 'Nuevo pedido',
  customer: 'Cliente',
  email: 'Correo electrónico',
  amount: 'Importe (€)',
  date: 'Fecha',
  status: 'Estado',
  submit: 'Añadir pedido',
  tableLabel: 'Pedidos registrados',
  actions: 'Acciones',
  remove: 'Eliminar',
  removeTitle: 'Eliminar pedido',
  cancel: 'Cancelar',
  previousPage: 'Página anterior',
  nextPage: 'Página siguiente',
  pagination: 'Paginación de pedidos',
  added: 'Pedido añadido.',
  removed: 'Pedido eliminado.',
} as const

export const EMPTY_DRAFT: OrderDraft = { customer: '', email: '', amount: null, date: DEFAULT_DATE, status: null }

const NAMES = ['Lucía', 'Hugo', 'Martina', 'Mateo', 'Sofía', 'Leo', 'Paula', 'Daniel', 'Valeria', 'Pablo', 'Julia', 'Álvaro']
const SURNAMES = ['García', 'Martín', 'López', 'Sánchez', 'Romero', 'Navarro', 'Torres', 'Ruiz', 'Díaz', 'Moreno']
const AMOUNT_STEP = 37.45
const AMOUNT_MODULE = 900
const AMOUNT_FLOOR = 15
const DAYS_IN_MONTH = 28

/** Always the same 23 orders: no `Math.random`, so that server and client render the same thing. */
export function seedOrders(): readonly Order[] {
  return Array.from({ length: SEED_COUNT }, (_, index): Order => {
    const name = NAMES[index % NAMES.length] ?? ''
    const surname = SURNAMES[(index * 3) % SURNAMES.length] ?? ''
    const day = String((index % DAYS_IN_MONTH) + 1).padStart(2, '0')
    return {
      id: `p-${String(index + 1)}`,
      customer: `${name} ${surname}`,
      email: `${name.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')}@ejemplo.es`,
      amount: Math.round(((index * AMOUNT_STEP) % AMOUNT_MODULE + AMOUNT_FLOOR) * 100) / 100,
      date: `2026-09-${day}`,
      status: STATUS_OPTIONS[index % STATUS_OPTIONS.length]?.value ?? 'pending',
    }
  })
}

export function validateDraft(draft: OrderDraft): DraftErrors {
  const errors: Partial<Record<keyof OrderDraft, string>> = {}
  if (draft.customer.trim().length < MIN_CUSTOMER_LENGTH) errors.customer = 'Escribe el nombre del cliente (2 letras como mínimo).'
  if (!EMAIL_PATTERN.test(draft.email.trim())) errors.email = 'Escribe un correo válido, por ejemplo ana@ejemplo.es.'
  if (draft.amount === null || !(draft.amount > 0)) errors.amount = 'El importe tiene que ser mayor que cero.'
  if (draft.date === null) errors.date = 'Elige la fecha del pedido.'
  if (draft.status === null) errors.status = 'Elige el estado del pedido.'
  return errors
}

export function hasErrors(errors: DraftErrors): boolean {
  return Object.keys(errors).length > 0
}

/** Only called with a draft that has already been validated. */
export function orderFromDraft(draft: OrderDraft, id: string): Order {
  return {
    id,
    customer: draft.customer.trim(),
    email: draft.email.trim(),
    amount: draft.amount ?? 0,
    date: draft.date ?? DEFAULT_DATE,
    status: draft.status ?? 'pending',
  }
}

export function sortOrders(orders: readonly Order[], sort: Sort | null): readonly Order[] {
  if (sort === null) return orders
  const factor = sort.direction === 'asc' ? 1 : -1
  return [...orders].sort((a, b) =>
    sort.key === 'amount' ? (a.amount - b.amount) * factor : a.customer.localeCompare(b.customer, 'es') * factor,
  )
}

/** Clicking the header: ascending, descending and back to ascending. */
export function nextSort(current: Sort | null, key: SortKey): Sort {
  if (current?.key === key && current.direction === 'asc') return { key, direction: 'desc' }
  return { key, direction: 'asc' }
}

export function pageOf<T>(rows: readonly T[], page: number, size: number): readonly T[] {
  return rows.slice((page - 1) * size, page * size)
}

export function pageCount(total: number, size: number): number {
  return Math.max(1, Math.ceil(total / size))
}

const MONEY = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' })

export function formatAmount(amount: number): string {
  return MONEY.format(amount)
}

export function statusLabel(status: OrderStatus): string {
  return STATUS_OPTIONS.find((option) => option.value === status)?.label ?? status
}

export function isOrderStatus(value: string | null): value is OrderStatus {
  return STATUS_OPTIONS.some((option) => option.value === value)
}

/** The accessible name of each row's button: it starts with the visible text ("Eliminar"), WCAG 2.5.3. */
export function removeLabel(order: Order): string {
  return `${TEXT.remove} el pedido de ${order.customer}`
}

export function removeTitle(order: Order): string {
  return `¿Eliminar el pedido de ${order.customer}?`
}
