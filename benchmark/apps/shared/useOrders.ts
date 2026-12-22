import { useState, type FormEvent } from 'react'

import {
  EMPTY_DRAFT,
  PAGE_SIZE,
  TEXT,
  hasErrors,
  orderFromDraft,
  pageCount,
  seedOrders,
  validateDraft,
  type DraftErrors,
  type Order,
  type OrderDraft,
} from './orders.js'

export interface OrdersScreen {
  readonly draft: OrderDraft
  readonly errors: DraftErrors
  readonly orders: readonly Order[]
  /** The order about to be deleted; while it is set, the dialog is open. */
  readonly pendingRemoval: Order | null
  /** What the live region announces when an order is added or deleted. */
  readonly announcement: string
  /** The visible page (1 is the first), already clamped if deleting left it without rows. */
  readonly page: number
  readonly pageSize: number
  readonly setField: <K extends keyof OrderDraft>(field: K, value: OrderDraft[K]) => void
  readonly submit: (event: FormEvent<HTMLFormElement>) => void
  readonly askRemoval: (order: Order) => void
  readonly cancelRemoval: () => void
  readonly confirmRemoval: () => void
  readonly setPage: (page: number) => void
  readonly setPageSize: (size: number) => void
}

/**
 * The screen state, identical in every app. The only thing that changes between them is how it is rendered.
 * Errors are computed on submit and only on submit: if they were recomputed while typing, each library would clear
 * them at a different moment (some on keystroke, others on leaving the field) and the form would shift under the
 * pointer.
 */
export function useOrders(): OrdersScreen {
  const [draft, setDraft] = useState<OrderDraft>(EMPTY_DRAFT)
  const [errors, setErrors] = useState<DraftErrors>({})
  const [orders, setOrders] = useState<readonly Order[]>(seedOrders)
  const [pendingRemoval, setPendingRemoval] = useState<Order | null>(null)
  const [announcement, setAnnouncement] = useState('')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(PAGE_SIZE)
  const [nextId, setNextId] = useState(1)

  function setField<K extends keyof OrderDraft>(field: K, value: OrderDraft[K]): void {
    setDraft((current) => ({ ...current, [field]: value }))
  }

  function submit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault()
    const found = validateDraft(draft)
    setErrors(found)
    if (hasErrors(found)) return
    setOrders((current) => [orderFromDraft(draft, `n-${String(nextId)}`), ...current])
    setNextId((id) => id + 1)
    setDraft(EMPTY_DRAFT)
    setPage(1)
    setAnnouncement(TEXT.added)
  }

  function confirmRemoval(): void {
    if (pendingRemoval === null) return
    const removedId = pendingRemoval.id
    setOrders((current) => current.filter((order) => order.id !== removedId))
    setPendingRemoval(null)
    setAnnouncement(TEXT.removed)
  }

  return {
    draft,
    errors,
    orders,
    pendingRemoval,
    announcement,
    page: Math.min(page, pageCount(orders.length, pageSize)),
    pageSize,
    setField,
    submit,
    askRemoval: setPendingRemoval,
    cancelRemoval: () => {
      setPendingRemoval(null)
    },
    confirmRemoval,
    setPage,
    setPageSize: (size: number) => {
      setPageSize(size)
      setPage(1)
    },
  }
}
