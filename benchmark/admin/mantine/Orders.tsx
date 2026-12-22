import { type ReactNode } from 'react'
import { Button, Group, Modal, Pagination, Select, Text, TextInput, Title } from '@mantine/core'

import { STATUS_OPTIONS, TEXT, isOrderStatus, pageCount } from '../../apps/shared/orders.js'
import { type OrdersAdmin } from '../shared/state.js'
import { ADMIN_TEXT, removeQuestion } from '../shared/text.js'
import { OrderDialog } from './OrderDialog.js'
import { OrdersTable } from './OrdersTable.js'

interface Props {
  readonly orders: OrdersAdmin
}

type PageControl = 'first' | 'previous' | 'last' | 'next'

const ALL = 'all'
const FILTER_DATA = [
  { value: ALL, label: ADMIN_TEXT.allStatuses },
  ...STATUS_OPTIONS.map((option) => ({ value: option.value, label: option.label })),
]

/** The arrows of the pagination are icons: Mantine leaves their accessible name to the application. */
function controlProps(control: PageControl): Record<string, string> {
  if (control === 'previous') return { 'aria-label': TEXT.previousPage }
  if (control === 'next') return { 'aria-label': TEXT.nextPage }
  return {}
}

function RemovalDialog({ orders }: Props): ReactNode {
  return (
    <Modal
      opened={orders.confirmingRemoval}
      onClose={orders.cancelRemoval}
      title={ADMIN_TEXT.removeManyTitle}
      withCloseButton={false}
      centered
    >
      <Text>{removeQuestion(orders.selected.length)}</Text>
      <Group justify="flex-end" mt="md">
        <Button variant="default" onClick={orders.cancelRemoval}>{TEXT.cancel}</Button>
        <Button color="red" onClick={orders.confirmRemoval}>{TEXT.remove}</Button>
      </Group>
    </Modal>
  )
}

function Toolbar({ orders }: Props): ReactNode {
  return (
    <div className="admin-toolbar">
      <TextInput label={ADMIN_TEXT.searchOrder} value={orders.search}
        onChange={(event) => { orders.setSearch(event.currentTarget.value) }} />
      <Select label={ADMIN_TEXT.filterByStatus} data={FILTER_DATA} value={orders.statusFilter} allowDeselect={false}
        onChange={(value) => { orders.setStatusFilter(isOrderStatus(value) ? value : ALL) }} />
      <div className="admin-toolbar-end">
        <Button variant="outline" color="red" disabled={orders.selected.length === 0} onClick={orders.askRemoval}>
          {ADMIN_TEXT.removeSelected}
        </Button>
      </div>
    </div>
  )
}

export function Orders({ orders }: Props): ReactNode {
  return (
    <div className="admin-page">
      <Group justify="space-between">
        <Title order={1}>{ADMIN_TEXT.orders}</Title>
        <Button onClick={orders.openDialog}>{ADMIN_TEXT.newOrder}</Button>
      </Group>
      <Toolbar orders={orders} />
      <OrdersTable orders={orders} />
      <Pagination
        total={pageCount(orders.sorted.length, orders.pageSize)}
        value={orders.page}
        onChange={orders.setPage}
        getControlProps={controlProps}
      />
      <OrderDialog orders={orders} />
      <RemovalDialog orders={orders} />
    </div>
  )
}
