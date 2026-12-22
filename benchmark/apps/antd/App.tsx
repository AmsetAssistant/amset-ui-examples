import { useState, type ReactNode } from 'react'
import { Button, ConfigProvider, DatePicker, Form, Input, InputNumber, Modal, Select, Table, Typography, type TableProps } from 'antd'
import esES from 'antd/locale/es_ES'
import dayjs from 'dayjs'
import 'dayjs/locale/es'

import {
  PAGE_SIZES,
  STATUS_OPTIONS,
  TEXT,
  formatAmount,
  isOrderStatus,
  removeLabel,
  removeTitle,
  statusLabel,
  type Order,
  type OrderDraft,
  type Sort,
} from '../shared/orders.js'
import { useOrders } from '../shared/useOrders.js'

type Columns = NonNullable<TableProps<Order>['columns']>
type SortOrder = 'ascend' | 'descend'

const SORT_ORDER = { asc: 'ascend', desc: 'descend' } as const
const SORT_DIRECTIONS: SortOrder[] = ['ascend', 'descend']
const SIZE_OPTIONS = PAGE_SIZES.map(String)
const STATUS_DATA = STATUS_OPTIONS.map((option) => ({ value: option.value, label: option.label }))
const DATE_FORMAT = 'DD/MM/YYYY'

dayjs.locale('es')

/**
 * With the default theme, antd fails AA contrast in the placeholder text (#bfbfbf, 1.83:1), the primary button
 * and the danger text (measured with axe). It is fixed with its own tokens: blue 7 and red 7 from its palette and a
 * readable placeholder gray. It is listed in the benchmark's caveats.
 */
const THEME = { token: { colorPrimary: '#0958d9', colorError: '#cf1322', colorTextPlaceholder: 'rgba(0, 0, 0, 0.6)' } }

/** antd does not link the label to the field or flag the error if the `Form.Item` has no `name`: done by hand. */
function fieldProps(field: keyof OrderDraft, error: string | undefined): Record<string, string | boolean> {
  return error === undefined ? { id: field } : { id: field, 'aria-invalid': true, 'aria-describedby': `${field}-help` }
}

function help(field: keyof OrderDraft, error: string | undefined): ReactNode {
  return error === undefined ? undefined : <span id={`${field}-help`}>{error}</span>
}

function toSort(sorter: unknown): Sort | null {
  if (typeof sorter !== 'object' || sorter === null || !('order' in sorter) || !('columnKey' in sorter)) return null
  const { order, columnKey } = sorter
  if ((columnKey !== 'customer' && columnKey !== 'amount') || (order !== 'ascend' && order !== 'descend')) return null
  return { key: columnKey, direction: order === 'ascend' ? 'asc' : 'desc' }
}

export function App(): ReactNode {
  const screen = useOrders()
  const { draft, errors } = screen
  const [sort, setSort] = useState<Sort | null>(null)
  const orderOf = (key: Sort['key']): SortOrder | null => (sort?.key === key ? SORT_ORDER[sort.direction] : null)

  const columns: Columns = [
    { key: 'customer', dataIndex: 'customer', title: TEXT.customer, sorter: (a, b) => a.customer.localeCompare(b.customer, 'es'),
      sortOrder: orderOf('customer'), sortDirections: SORT_DIRECTIONS, onCell: () => ({ role: 'rowheader' }) },
    { key: 'amount', dataIndex: 'amount', title: TEXT.amount, align: 'right', sorter: (a, b) => a.amount - b.amount,
      sortOrder: orderOf('amount'), sortDirections: SORT_DIRECTIONS, render: (amount: number) => formatAmount(amount) },
    { key: 'date', dataIndex: 'date', title: TEXT.date },
    { key: 'status', dataIndex: 'status', title: TEXT.status, render: (_, order) => statusLabel(order.status) },
    {
      key: 'actions',
      title: TEXT.actions,
      render: (_, order) => (
        <Button size="small" type="text" danger aria-label={removeLabel(order)} onClick={() => { screen.askRemoval(order) }}>
          {TEXT.remove}
        </Button>
      ),
    },
  ]

  return (
    <ConfigProvider locale={esES} theme={THEME}>
      <main className="page">
        <Typography.Title level={1}>{TEXT.title}</Typography.Title>
        <form className="order-form" noValidate onSubmit={screen.submit} aria-labelledby="form-title">
          <Typography.Title level={2} id="form-title">{TEXT.formTitle}</Typography.Title>
          <Form layout="vertical" component={false}>
            <Form.Item label={TEXT.customer} htmlFor="customer" required validateStatus={errors.customer === undefined ? '' : 'error'}
              help={help('customer', errors.customer)}>
              <Input {...fieldProps('customer', errors.customer)} value={draft.customer}
                onChange={(event) => { screen.setField('customer', event.target.value) }} />
            </Form.Item>
            <Form.Item label={TEXT.email} htmlFor="email" required validateStatus={errors.email === undefined ? '' : 'error'}
              help={help('email', errors.email)}>
              <Input {...fieldProps('email', errors.email)} type="email" value={draft.email}
                onChange={(event) => { screen.setField('email', event.target.value) }} />
            </Form.Item>
            <Form.Item label={TEXT.amount} htmlFor="amount" required validateStatus={errors.amount === undefined ? '' : 'error'}
              help={help('amount', errors.amount)}>
              <InputNumber {...fieldProps('amount', errors.amount)} style={{ width: '100%' }} decimalSeparator=","
                value={draft.amount} onChange={(value) => { screen.setField('amount', value) }} />
            </Form.Item>
            <Form.Item label={TEXT.date} htmlFor="date" required validateStatus={errors.date === undefined ? '' : 'error'}
              help={help('date', errors.date)}>
              <DatePicker {...fieldProps('date', errors.date)} style={{ width: '100%' }} format={DATE_FORMAT}
                value={draft.date === null ? null : dayjs(draft.date)}
                onChange={(value) => { screen.setField('date', value === null ? null : value.format('YYYY-MM-DD')) }} />
            </Form.Item>
            <Form.Item label={TEXT.status} htmlFor="status" required validateStatus={errors.status === undefined ? '' : 'error'}
              help={help('status', errors.status)}>
              <Select {...fieldProps('status', errors.status)} options={STATUS_DATA} value={draft.status}
                placeholder="Elige una opción" onChange={(value: string) => { screen.setField('status', isOrderStatus(value) ? value : null) }} />
            </Form.Item>
          </Form>
          <Button type="primary" htmlType="submit" className="submit">{TEXT.submit}</Button>
        </form>
        <div role="status" className="announcement"><Typography.Text>{screen.announcement}</Typography.Text></div>
        <Table<Order> rowKey="id" columns={columns} dataSource={[...screen.orders]} aria-label={TEXT.tableLabel} size="middle"
          onChange={(_, __, sorter) => { setSort(toSort(sorter)) }}
          pagination={{
            current: screen.page,
            pageSize: screen.pageSize,
            pageSizeOptions: SIZE_OPTIONS,
            showSizeChanger: true,
            onChange: (page, size) => {
              if (size !== screen.pageSize) screen.setPageSize(size)
              else screen.setPage(page)
            },
          }} />
        <Modal open={screen.pendingRemoval !== null} title={TEXT.removeTitle} onCancel={screen.cancelRemoval}
          maskClosable={false} closable={false}
          footer={[
            <Button key="cancel" onClick={screen.cancelRemoval}>{TEXT.cancel}</Button>,
            <Button key="remove" type="primary" danger onClick={screen.confirmRemoval}>{TEXT.remove}</Button>,
          ]}>
          <Typography.Paragraph>{screen.pendingRemoval === null ? '' : removeTitle(screen.pendingRemoval)}</Typography.Paragraph>
        </Modal>
      </main>
    </ConfigProvider>
  )
}
