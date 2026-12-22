import { AppliedFilters, SavedViewsManager, SmartFilterBar, type SavedView } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { appliedFacets, FIELDS, NO_FACETS, QUICK_FILTERS, withoutFacet, type CustomerView } from './filters'

interface CustomerToolbarProps {
  readonly view: CustomerView
  readonly onViewChange: (view: CustomerView) => void
  readonly resultCount: number
  readonly views: readonly SavedView<CustomerView>[]
  readonly activeViewId: string | null
  readonly onSelectView: (view: SavedView<CustomerView>) => void
  readonly onSaveView: (name: string) => void
  readonly onDeleteView: (id: string) => void
  readonly modified: boolean
}

/** Search, quick filters, the query builder and saved views on one bar; the facet chips below it. */
export function CustomerToolbar(props: CustomerToolbarProps): ReactNode {
  const { view, onViewChange } = props
  return (
    <>
      <SmartFilterBar
        label="Filter customers"
        fields={FIELDS}
        quickFilters={QUICK_FILTERS}
        value={view.filter}
        onChange={(filter) => onViewChange({ ...view, filter })}
        resultCount={props.resultCount}
        views={
          <SavedViewsManager
            label="Customer views"
            views={props.views}
            activeId={props.activeViewId}
            modified={props.modified}
            onSelect={props.onSelectView}
            onSave={props.onSaveView}
            onDelete={props.onDeleteView}
          />
        }
      />
      <AppliedFilters
        label="Filters:"
        filters={appliedFacets(view.facets)}
        onRemove={(key) => onViewChange({ ...view, facets: withoutFacet(view.facets, key) })}
        onClear={() => onViewChange({ ...view, facets: NO_FACETS })}
      />
    </>
  )
}
