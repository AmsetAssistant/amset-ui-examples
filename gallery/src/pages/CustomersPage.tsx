import { Button, EMPTY_SMART_FILTER, Grid, GridItem, PageHeader, PencilIcon, PlusIcon, SelectionBar, Stack, useMediaQuery, type SavedView } from '@amset-ui/react'
import { useMemo, useState, type ReactNode } from 'react'

import { CUSTOMERS, type Customer, type Owner } from '../data/customers'
import { applyBulk } from './customers/bulkEdit'
import { BulkEditDialog } from './customers/BulkEditDialog'
import { CustomerDrawer } from './customers/CustomerDrawer'
import { CustomerFacets } from './customers/CustomerFacets'
import { CustomerTable } from './customers/CustomerTable'
import { CustomerToolbar } from './customers/CustomerToolbar'
import { applyFilters, INITIAL_VIEWS, NO_FACETS, type CustomerView } from './customers/filters'
import { useSavedViews } from './customers/useSavedViews'

const CUSTOMER_NOUN = { singular: 'customer', plural: 'customers', gender: 'male' } as const
/** Wide enough for the filters to sit beside the table; below it they fold above it. */
const FILTERS_BESIDE_TABLE = '(min-width: 80rem)'
const FIRST_VIEW: CustomerView = INITIAL_VIEWS[0]?.value ?? { filter: EMPTY_SMART_FILTER, facets: NO_FACETS }

/** A CRM list: search and facets, saved views, bulk edit of the selection and a detail drawer. */
export default function CustomersPage(): ReactNode {
  const [customers, setCustomers] = useState<readonly Customer[]>(CUSTOMERS)
  const [view, setView] = useState<CustomerView>(FIRST_VIEW)
  const [selected, setSelected] = useState<readonly string[]>([])
  const [openId, setOpenId] = useState<string | null>(null)
  const [bulkOpen, setBulkOpen] = useState(false)
  const saved = useSavedViews()
  const filtersBeside = useMediaQuery(FILTERS_BESIDE_TABLE)

  const searched = useMemo(() => applyFilters(customers, { ...view, facets: NO_FACETS }), [customers, view])
  const rows = useMemo(() => applyFilters(customers, view), [customers, view])
  const activeView = saved.views.find((item) => item.id === saved.activeId)

  const selectView = (item: SavedView<CustomerView>): void => {
    saved.select(item)
    setView(item.value)
  }
  const changeOwner = (id: string, owner: Owner): void => {
    setCustomers(customers.map((customer) => (customer.id === id ? { ...customer, owner } : customer)))
  }

  const facets = (
    <CustomerFacets rows={searched} facets={view.facets} onChange={(next) => setView({ ...view, facets: next })} collapsible={!filtersBeside} />
  )
  const table = <CustomerTable rows={rows} selected={selected} onSelectionChange={setSelected} onOpen={(customer) => setOpenId(customer.id)} />

  return (
    <Stack gap="lg">
      <PageHeader
        title="Customers"
        description="Every account, its plan and who looks after it. Open a row for the detail, or select several to edit them at once."
        actions={<Button startIcon={<PlusIcon />}>Add customer</Button>}
      />
      <CustomerToolbar
        view={view}
        onViewChange={setView}
        resultCount={rows.length}
        views={saved.views}
        activeViewId={saved.activeId}
        modified={activeView !== undefined && activeView.value !== view}
        onSelectView={selectView}
        onSaveView={(name) => saved.save(name, view)}
        onDeleteView={saved.remove}
      />
      {filtersBeside ? (
        <Grid fixed columns={12} gap="lg" align="start">
          <GridItem span={3}>{facets}</GridItem>
          <GridItem span={9}>{table}</GridItem>
        </Grid>
      ) : (
        <Stack gap="md">
          {facets}
          {table}
        </Stack>
      )}
      <SelectionBar
        count={selected.length}
        total={rows.length}
        name={CUSTOMER_NOUN}
        onDeselect={() => setSelected([])}
        onSelectAll={() => setSelected(rows.map((row) => row.id))}
        actions={<Button size="sm" startIcon={<PencilIcon />} onPress={() => setBulkOpen(true)}>Edit fields</Button>}
      />
      <BulkEditDialog
        open={bulkOpen}
        count={selected.length}
        onOpenChange={setBulkOpen}
        onApply={(changes) => setCustomers(applyBulk(customers, selected, changes))}
      />
      <CustomerDrawer customer={customers.find((customer) => customer.id === openId)} onClose={() => setOpenId(null)} onOwnerChange={changeOwner} />
    </Stack>
  )
}
