import { type ReactNode } from 'react'
import { Button, Dialog, PageHeader, Select, Table, TextField } from '@amset-ui/react'

import { PAGE_SIZES, STATUS_OPTIONS, TEXT, isOrderStatus } from '../../apps/shared/orders.js'
import { type OrdersAdmin } from '../shared/state.js'
import { ADMIN_TEXT, removeQuestion } from '../shared/text.js'
import { OrderDialog } from './OrderDialog.js'
import { orderColumns } from './columns.js'

interface Props {
  readonly orders: OrdersAdmin
}

const ALL = 'all'
const COLUMNS = orderColumns(true)
const FILTER_ITEMS = [
  { key: ALL, label: ADMIN_TEXT.allStatuses },
  ...STATUS_OPTIONS.map((option) => ({ key: option.value, label: option.label })),
]

function RemovalDialog({ orders }: Props): ReactNode {
  return (
    <Dialog
      kind="alert"
      title={ADMIN_TEXT.removeManyTitle}
      description={removeQuestion(orders.selected.length)}
      open={orders.confirmingRemoval}
      onOpenChange={(open) => {
        if (!open) orders.cancelRemoval()
      }}
      actions={() => (
        <>
          <Button variant="outline" onPress={orders.cancelRemoval}>{TEXT.cancel}</Button>
          <Button tone="error" onPress={orders.confirmRemoval}>{TEXT.remove}</Button>
        </>
      )}
    />
  )
}

export function Orders({ orders }: Props): ReactNode {
  return (
    <div className="admin-page">
      <PageHeader
        title={ADMIN_TEXT.orders}
        actions={<Button variant="solid" tone="accent" onPress={orders.openDialog}>{ADMIN_TEXT.newOrder}</Button>}
      />
      <div className="admin-toolbar">
        <TextField label={ADMIN_TEXT.searchOrder} value={orders.search} onChange={orders.setSearch} />
        <Select
          label={ADMIN_TEXT.filterByStatus}
          options={FILTER_ITEMS}
          value={orders.statusFilter}
          onChange={(key) => {
            orders.setStatusFilter(isOrderStatus(key) ? key : ALL)
          }}
        />
      </div>
      <Table
        label={TEXT.tableLabel}
        rows={orders.filtered}
        rowKey={(order) => order.id}
        columns={COLUMNS}
        emptyMessage={ADMIN_TEXT.noOrders}
        selection="multiple"
        selectedKeys={orders.selected}
        onSelectionChange={orders.setSelected}
        selectionActions={() => (
          <Button size="sm" variant="outline" tone="error" onPress={orders.askRemoval}>
            {ADMIN_TEXT.removeSelected}
          </Button>
        )}
        pagination={{
          size: orders.pageSize,
          sizes: PAGE_SIZES,
          page: orders.page,
          onPageChange: orders.setPage,
          onPageSizeChange: orders.setPageSize,
        }}
      />
      <OrderDialog orders={orders} />
      <RemovalDialog orders={orders} />
    </div>
  )
}
