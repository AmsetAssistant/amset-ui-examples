import { type ReactNode } from 'react'
import { Button, Form, Input, Modal, Select } from 'antd'

import { STATUS_OPTIONS, TEXT, type OrderStatus } from '../../apps/shared/orders.js'
import { type OrdersAdmin } from '../shared/state.js'
import { ADMIN_TEXT, removeQuestion } from '../shared/text.js'
import { Field } from './fields.js'
import { OrderDialog } from './OrderDialog.js'
import { OrdersTable } from './OrdersTable.js'
import { PageTitle } from './PageTitle.js'

interface Props {
  readonly orders: OrdersAdmin
}

type StatusFilter = 'all' | OrderStatus

const SEARCH_ID = 'order-search'
const FILTER_ID = 'order-status-filter'
const FILTER_OPTIONS: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: ADMIN_TEXT.allStatuses },
  ...STATUS_OPTIONS.map((option) => ({ value: option.value, label: option.label })),
]

function RemovalDialog({ orders }: Props): ReactNode {
  return (
    <Modal open={orders.confirmingRemoval} title={ADMIN_TEXT.removeManyTitle} okText={TEXT.remove}
      cancelText={TEXT.cancel} okButtonProps={{ danger: true }} onOk={orders.confirmRemoval}
      onCancel={orders.cancelRemoval}>
      {removeQuestion(orders.selected.length)}
    </Modal>
  )
}

function Toolbar({ orders }: Props): ReactNode {
  return (
    <Form layout="vertical" component={false}>
      <div className="admin-toolbar">
        <Field id={SEARCH_ID} label={ADMIN_TEXT.searchOrder} inline>
          <Input id={SEARCH_ID} value={orders.search} onChange={(event) => { orders.setSearch(event.target.value) }} />
        </Field>
        <Field id={FILTER_ID} label={ADMIN_TEXT.filterByStatus} inline>
          <Select<StatusFilter> id={FILTER_ID} options={FILTER_OPTIONS} value={orders.statusFilter}
            onChange={orders.setStatusFilter} />
        </Field>
        <div className="admin-toolbar-end">
          <Button danger disabled={orders.selected.length === 0} onClick={orders.askRemoval}>
            {ADMIN_TEXT.removeSelected}
          </Button>
        </div>
      </div>
    </Form>
  )
}

export function Orders({ orders }: Props): ReactNode {
  return (
    <div className="admin-page">
      <PageTitle
        title={ADMIN_TEXT.orders}
        action={<Button type="primary" onClick={orders.openDialog}>{ADMIN_TEXT.newOrder}</Button>}
      />
      <Toolbar orders={orders} />
      <OrdersTable orders={orders} />
      <OrderDialog orders={orders} />
      <RemovalDialog orders={orders} />
    </div>
  )
}
