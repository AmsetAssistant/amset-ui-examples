import type { SavedView } from '@amset-ui/react'
import { useState } from 'react'

import { INITIAL_VIEWS, type CustomerView } from './filters'

export interface SavedViews {
  readonly views: readonly SavedView<CustomerView>[]
  readonly activeId: string | null
  readonly select: (view: SavedView<CustomerView>) => void
  readonly save: (name: string, value: CustomerView) => void
  readonly remove: (id: string) => void
}

/** Saved views kept in memory: the list and which one is open. */
export function useSavedViews(): SavedViews {
  const [views, setViews] = useState<readonly SavedView<CustomerView>[]>(INITIAL_VIEWS)
  const [activeId, setActiveId] = useState<string | null>(INITIAL_VIEWS[0]?.id ?? null)
  return {
    views,
    activeId,
    select: (view) => setActiveId(view.id),
    save: (name, value) => {
      const id = `view-${views.length + 1}-${name.toLowerCase().replace(/\W+/g, '-')}`
      setViews([...views, { id, name, value }])
      setActiveId(id)
    },
    remove: (id) => {
      setViews(views.filter((view) => view.id !== id))
      if (id === activeId) setActiveId(null)
    },
  }
}
