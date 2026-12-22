/**
 * The state of the whole panel, identical in every app: the only thing that changes between them is how it is
 * rendered. It lives above the pages, so what is added on the orders page is still there when the dashboard comes
 * back.
 *
 * `notify` is the one thing each app brings: it shows a text with the notification system of its library.
 */
import { useState, type FormEvent } from 'react'

import {
  EMPTY_DRAFT,
  PAGE_SIZE,
  TEXT,
  hasErrors,
  nextSort,
  orderFromDraft,
  pageCount,
  pageOf,
  seedOrders,
  sortOrders,
  validateDraft,
  type DraftErrors,
  type Order,
  type OrderDraft,
  type OrderStatus,
  type Sort,
  type SortKey,
} from '../../apps/shared/orders.js'
import { dashboardOf, matchesSearch, seedCustomers, type Customer, type Dashboard } from './data.js'
import { navigate } from './route.js'
import { ADMIN_TEXT, removedText, type Density, type Language, type Theme } from './text.js'

export type Notify = (text: string) => void
export type StatusFilter = 'all' | OrderStatus
type Submission = FormEvent<HTMLFormElement>

export interface OrdersAdmin {
  readonly orders: readonly Order[]
  readonly search: string
  readonly statusFilter: StatusFilter
  readonly sort: Sort | null
  /** The visible page (1 is the first), already clamped if filtering or deleting left it without rows. */
  readonly page: number
  readonly pageSize: number
  readonly selected: readonly string[]
  readonly dialogOpen: boolean
  readonly draft: OrderDraft
  readonly errors: DraftErrors
  readonly confirmingRemoval: boolean
  /** What passes the search and the filter, unsorted: for the tables that sort and paginate on their own. */
  readonly filtered: readonly Order[]
  readonly sorted: readonly Order[]
  readonly pageRows: readonly Order[]
  readonly setSearch: (search: string) => void
  readonly setStatusFilter: (filter: StatusFilter) => void
  readonly toggleSort: (key: SortKey) => void
  readonly setPage: (page: number) => void
  readonly setPageSize: (size: number) => void
  readonly setSelected: (ids: readonly string[]) => void
  readonly toggleSelected: (id: string) => void
  readonly togglePage: () => void
  readonly openDialog: () => void
  readonly closeDialog: () => void
  readonly setField: <K extends keyof OrderDraft>(field: K, value: OrderDraft[K]) => void
  readonly submit: (event?: Submission) => void
  readonly askRemoval: () => void
  readonly cancelRemoval: () => void
  readonly confirmRemoval: () => void
}

export interface CustomerDraft {
  readonly name: string
  readonly email: string
  readonly city: string
  readonly vip: boolean
  readonly notes: string
}

export interface CustomersAdmin {
  readonly customers: readonly Customer[]
  /** The customer in the side panel; while it is set, the panel is open. */
  readonly editing: Customer | null
  readonly draft: CustomerDraft
  readonly edit: (customer: Customer) => void
  readonly close: () => void
  readonly setField: <K extends keyof CustomerDraft>(field: K, value: CustomerDraft[K]) => void
  readonly save: (event?: Submission) => void
}

export interface Settings {
  readonly name: string
  readonly email: string
  readonly language: Language
  readonly emailAlerts: boolean
  readonly weeklySummary: boolean
  readonly newOrderAlerts: boolean
  readonly density: Density
  readonly theme: Theme
}

export interface SettingsAdmin {
  readonly settings: Settings
  readonly setField: <K extends keyof Settings>(field: K, value: Settings[K]) => void
  readonly save: () => void
}

export interface AccountMenu {
  readonly openProfile: () => void
  readonly signOut: () => void
}

export interface Admin {
  readonly dashboard: Dashboard
  readonly orders: OrdersAdmin
  readonly customers: CustomersAdmin
  readonly settings: SettingsAdmin
  readonly account: AccountMenu
}

const EMPTY_CUSTOMER: CustomerDraft = { name: '', email: '', city: '', vip: false, notes: '' }

const INITIAL_SETTINGS: Settings = {
  name: ADMIN_TEXT.accountName,
  email: 'marta@ejemplo.es',
  language: 'es',
  emailAlerts: true,
  weeklySummary: false,
  newOrderAlerts: true,
  density: 'comfortable',
  theme: 'light',
}

interface OrderList {
  readonly search: string
  readonly statusFilter: StatusFilter
  readonly sort: Sort | null
  readonly page: number
  readonly pageSize: number
  readonly setSearch: (search: string) => void
  readonly setStatusFilter: (filter: StatusFilter) => void
  readonly toggleSort: (key: SortKey) => void
  readonly setPage: (page: number) => void
  readonly setPageSize: (size: number) => void
}

/** How the list is looked at: any change that can leave the page out of range goes back to the first one. */
function useOrderList(): OrderList {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [sort, setSort] = useState<Sort | null>(null)
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(PAGE_SIZE)

  return {
    search,
    statusFilter,
    sort,
    page,
    pageSize,
    setSearch: (text) => {
      setSearch(text)
      setPage(1)
    },
    setStatusFilter: (filter) => {
      setStatusFilter(filter)
      setPage(1)
    },
    toggleSort: (key) => {
      setSort((current) => nextSort(current, key))
    },
    setPage,
    setPageSize: (size) => {
      setPageSize(size)
      setPage(1)
    },
  }
}

interface OrderForm {
  readonly dialogOpen: boolean
  readonly draft: OrderDraft
  readonly errors: DraftErrors
  readonly openDialog: () => void
  readonly closeDialog: () => void
  readonly setField: <K extends keyof OrderDraft>(field: K, value: OrderDraft[K]) => void
  /** Validates and, if the draft is right, closes the dialog and hands the new order over. */
  readonly submit: (event: Submission | undefined, onValid: (order: Order) => void) => void
}

/** Errors are computed on submit and only on submit, like on the orders screen. */
function useOrderForm(): OrderForm {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [draft, setDraft] = useState<OrderDraft>(EMPTY_DRAFT)
  const [errors, setErrors] = useState<DraftErrors>({})
  const [nextId, setNextId] = useState(1)

  function reset(): void {
    setDraft(EMPTY_DRAFT)
    setErrors({})
  }

  return {
    dialogOpen,
    draft,
    errors,
    openDialog: () => {
      reset()
      setDialogOpen(true)
    },
    closeDialog: () => {
      setDialogOpen(false)
    },
    setField: (field, value) => {
      setDraft((current) => ({ ...current, [field]: value }))
    },
    submit: (event, onValid) => {
      event?.preventDefault()
      const found = validateDraft(draft)
      setErrors(found)
      if (hasErrors(found)) return
      onValid(orderFromDraft(draft, `n-${String(nextId)}`))
      setNextId((id) => id + 1)
      setDialogOpen(false)
    },
  }
}

function withToggled(ids: readonly string[], id: string): readonly string[] {
  return ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id]
}

/** Ticking the header: if the whole page is selected it is cleared, and otherwise it is completed. */
function withPageToggled(ids: readonly string[], pageIds: readonly string[]): readonly string[] {
  const allSelected = pageIds.length > 0 && pageIds.every((id) => ids.includes(id))
  if (allSelected) return ids.filter((id) => !pageIds.includes(id))
  return [...new Set([...ids, ...pageIds])]
}

function useOrdersAdmin(notify: Notify): OrdersAdmin {
  const [orders, setOrders] = useState<readonly Order[]>(seedOrders)
  const [selected, setSelected] = useState<readonly string[]>([])
  const [confirmingRemoval, setConfirmingRemoval] = useState(false)
  const list = useOrderList()
  const form = useOrderForm()

  const filtered = orders.filter(
    (order) => matchesSearch(order, list.search) && (list.statusFilter === 'all' || order.status === list.statusFilter),
  )
  const sorted = sortOrders(filtered, list.sort)
  const page = Math.min(list.page, pageCount(filtered.length, list.pageSize))
  const pageRows = pageOf(sorted, page, list.pageSize)

  function confirmRemoval(): void {
    setOrders((current) => current.filter((order) => !selected.includes(order.id)))
    setSelected([])
    setConfirmingRemoval(false)
    notify(removedText(selected.length))
  }

  return {
    ...list,
    ...form,
    orders,
    page,
    selected,
    confirmingRemoval,
    filtered,
    sorted,
    pageRows,
    setSelected,
    toggleSelected: (id) => {
      setSelected((current) => withToggled(current, id))
    },
    togglePage: () => {
      setSelected((current) => withPageToggled(current, pageRows.map((order) => order.id)))
    },
    submit: (event) => {
      form.submit(event, (order) => {
        setOrders((current) => [order, ...current])
        list.setPage(1)
        notify(TEXT.added)
      })
    },
    askRemoval: () => {
      setConfirmingRemoval(selected.length > 0)
    },
    cancelRemoval: () => {
      setConfirmingRemoval(false)
    },
    confirmRemoval,
  }
}

function useCustomersAdmin(notify: Notify): CustomersAdmin {
  const [customers, setCustomers] = useState<readonly Customer[]>(seedCustomers)
  const [editing, setEditing] = useState<Customer | null>(null)
  const [draft, setDraft] = useState<CustomerDraft>(EMPTY_CUSTOMER)

  function save(event?: Submission): void {
    event?.preventDefault()
    if (editing === null) return
    const editedId = editing.id
    setCustomers((current) => current.map((customer) => (customer.id === editedId ? { ...customer, ...draft } : customer)))
    setEditing(null)
    notify(ADMIN_TEXT.customerSaved)
  }

  return {
    customers,
    editing,
    draft,
    edit: (customer) => {
      setDraft({
        name: customer.name,
        email: customer.email,
        city: customer.city,
        vip: customer.vip,
        notes: customer.notes,
      })
      setEditing(customer)
    },
    close: () => {
      setEditing(null)
    },
    setField: (field, value) => {
      setDraft((current) => ({ ...current, [field]: value }))
    },
    save,
  }
}

function useSettingsAdmin(notify: Notify): SettingsAdmin {
  const [settings, setSettings] = useState<Settings>(INITIAL_SETTINGS)
  return {
    settings,
    setField: (field, value) => {
      setSettings((current) => ({ ...current, [field]: value }))
    },
    save: () => {
      notify(ADMIN_TEXT.settingsSaved)
    },
  }
}

export function useAdmin(notify: Notify): Admin {
  const orders = useOrdersAdmin(notify)
  const customers = useCustomersAdmin(notify)
  const settings = useSettingsAdmin(notify)
  return {
    dashboard: dashboardOf(orders.orders),
    orders,
    customers,
    settings,
    account: {
      openProfile: () => {
        navigate('settings')
      },
      signOut: () => {
        notify(ADMIN_TEXT.signedOut)
      },
    },
  }
}
