import { useState, type ReactNode } from 'react'
import {
  Button,
  Group,
  MantineProvider,
  Modal,
  NumberInput,
  Pagination,
  Paper,
  Select,
  Table,
  Text,
  TextInput,
  Title,
  UnstyledButton,
  createTheme,
  type CSSVariablesResolver,
} from '@mantine/core'
import { DatePickerInput, DatesProvider } from '@mantine/dates'
import 'dayjs/locale/es'

import {
  PAGE_SIZES,
  STATUS_OPTIONS,
  TEXT,
  formatAmount,
  isOrderStatus,
  nextSort,
  pageCount,
  pageOf,
  removeLabel,
  removeTitle,
  sortOrders,
  statusLabel,
  type Sort,
  type SortKey,
} from '../shared/orders.js'
import { useOrders } from '../shared/useOrders.js'

type PaginationControl = 'first' | 'previous' | 'last' | 'next'

/**
 * With the default theme, Mantine fails AA contrast: white text on blue 6 (3.55:1) and the red 6 of the errors on
 * white (3.28:1), measured with axe. Shade 8 puts them above 4.5:1: `primaryShade` for the fills and the error
 * variable through `cssVariablesResolver`, the theme's own two routes, with no hand-written CSS. It is listed in the
 * benchmark's caveats.
 */
const THEME = createTheme({ primaryShade: 8 })
const READABLE_ERROR: CSSVariablesResolver = () => ({
  variables: {},
  light: { '--mantine-color-error': 'var(--mantine-color-red-8)' },
  dark: {},
})
const STATUS_DATA = STATUS_OPTIONS.map((option) => ({ value: option.value, label: option.label }))
const SIZE_DATA = PAGE_SIZES.map(String)
const ARIA_SORT = { asc: 'ascending', desc: 'descending' } as const
const SORT_ARROW = { asc: '▲', desc: '▼' } as const

function controlProps(control: PaginationControl): Record<string, string> {
  if (control === 'next') return { 'aria-label': TEXT.nextPage }
  if (control === 'previous') return { 'aria-label': TEXT.previousPage }
  return {}
}

export function App(): ReactNode {
  const screen = useOrders()
  const { draft, errors } = screen
  const [sort, setSort] = useState<Sort | null>(null)
  const visible = pageOf(sortOrders(screen.orders, sort), screen.page, screen.pageSize)

  function sortHeader(key: SortKey, title: string, numeric = false): ReactNode {
    const active = sort?.key === key
    return (
      <Table.Th aria-sort={active ? ARIA_SORT[sort.direction] : 'none'} style={numeric ? { textAlign: 'right' } : undefined}>
        <UnstyledButton fw={700} onClick={() => { setSort((current) => nextSort(current, key)) }}>
          {title} <span aria-hidden="true">{active ? SORT_ARROW[sort.direction] : '↕'}</span>
        </UnstyledButton>
      </Table.Th>
    )
  }

  return (
    <MantineProvider theme={THEME} cssVariablesResolver={READABLE_ERROR} defaultColorScheme="light">
      <DatesProvider settings={{ locale: 'es' }}>
        <main className="page">
          <Title order={1}>{TEXT.title}</Title>
          <form className="order-form" noValidate onSubmit={screen.submit} aria-labelledby="form-title">
            <Title order={2} id="form-title">{TEXT.formTitle}</Title>
            <TextInput label={TEXT.customer} required value={draft.customer} error={errors.customer}
              onChange={(event) => { screen.setField('customer', event.currentTarget.value) }} />
            <TextInput label={TEXT.email} required type="email" value={draft.email} error={errors.email}
              onChange={(event) => { screen.setField('email', event.currentTarget.value) }} />
            <NumberInput label={TEXT.amount} required value={draft.amount ?? ''} error={errors.amount} decimalSeparator=","
              onChange={(value) => { screen.setField('amount', typeof value === 'number' ? value : null) }} />
            <DatePickerInput label={TEXT.date} required value={draft.date} error={errors.date} valueFormat="DD/MM/YYYY"
              onChange={(value) => { screen.setField('date', value) }} />
            <Select label={TEXT.status} required data={STATUS_DATA} value={draft.status} error={errors.status}
              placeholder="Elige una opción" onChange={(value) => { screen.setField('status', isOrderStatus(value) ? value : null) }} />
            <Button type="submit" className="submit">{TEXT.submit}</Button>
          </form>
          <div role="status" className="announcement"><Text>{screen.announcement}</Text></div>
          <Paper withBorder>
            <Table.ScrollContainer minWidth={600}>
              <Table aria-label={TEXT.tableLabel} highlightOnHover>
                <Table.Thead>
                  <Table.Tr>
                    {sortHeader('customer', TEXT.customer)}
                    {sortHeader('amount', TEXT.amount, true)}
                    <Table.Th>{TEXT.date}</Table.Th>
                    <Table.Th>{TEXT.status}</Table.Th>
                    <Table.Th>{TEXT.actions}</Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {visible.map((order) => (
                    <Table.Tr key={order.id}>
                      <Table.Th scope="row" fw={400}>{order.customer}</Table.Th>
                      <Table.Td style={{ textAlign: 'right' }}>{formatAmount(order.amount)}</Table.Td>
                      <Table.Td>{order.date}</Table.Td>
                      <Table.Td>{statusLabel(order.status)}</Table.Td>
                      <Table.Td>
                        <Button size="xs" variant="subtle" color="red" aria-label={removeLabel(order)}
                          onClick={() => { screen.askRemoval(order) }}>
                          {TEXT.remove}
                        </Button>
                      </Table.Td>
                    </Table.Tr>
                  ))}
                </Table.Tbody>
              </Table>
            </Table.ScrollContainer>
            <Group justify="flex-end" p="sm" gap="md">
              <Select label="Filas por página" data={SIZE_DATA} value={String(screen.pageSize)} allowDeselect={false} w={110}
                size="xs" onChange={(value) => { if (value !== null) screen.setPageSize(Number(value)) }} />
              <Pagination total={pageCount(screen.orders.length, screen.pageSize)} value={screen.page} size="sm"
                onChange={screen.setPage} getControlProps={controlProps}
                getItemProps={(page) => ({ 'aria-label': `Página ${String(page)}` })} />
            </Group>
          </Paper>
          <Modal opened={screen.pendingRemoval !== null} onClose={screen.cancelRemoval} title={TEXT.removeTitle}
            closeOnClickOutside={false} withCloseButton={false} centered>
            <Text>{screen.pendingRemoval === null ? '' : removeTitle(screen.pendingRemoval)}</Text>
            <Group justify="flex-end" mt="md">
              <Button variant="default" onClick={screen.cancelRemoval}>{TEXT.cancel}</Button>
              <Button color="red" onClick={screen.confirmRemoval}>{TEXT.remove}</Button>
            </Group>
          </Modal>
        </main>
      </DatesProvider>
    </MantineProvider>
  )
}
