import { Amount, Avatar, Button, Drawer, Grid, MailIcon, Select, Stack, Tag, Text } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { OWNERS, type Customer, type Owner } from '../../data/customers'
import { shortDate } from '../../data/today'
import { isOwner } from './bulkEdit'
import { PLAN_TONE, STATUS_TONE } from './tones'

const OWNER_OPTIONS = OWNERS.map((owner) => ({ key: owner, label: owner }))

function Detail({ label, children }: { readonly label: string; readonly children: ReactNode }): ReactNode {
  return (
    <Stack gap="xs">
      <Text textStyle="caption" ink="secondary">{label}</Text>
      <Text>{children}</Text>
    </Stack>
  )
}

function CustomerSummary({ customer }: { readonly customer: Customer }): ReactNode {
  return (
    <Stack direction="row" gap="md" align="center">
      <Avatar name={customer.company} size="lg" shape="square" />
      <Stack gap="xs">
        <Text weight="medium">{customer.contact}</Text>
        <Stack direction="row" gap="xs">
          <Tag tone={STATUS_TONE[customer.status]} size="sm">{customer.status}</Tag>
          <Tag tone={PLAN_TONE[customer.plan]} variant="outline" size="sm" withoutDot>{customer.plan}</Tag>
        </Stack>
      </Stack>
    </Stack>
  )
}

interface CustomerDrawerProps {
  readonly customer: Customer | undefined
  readonly onClose: () => void
  readonly onOwnerChange: (id: string, owner: Owner) => void
}

/** The detail of one customer, in a panel that slides in from the side. */
export function CustomerDrawer({ customer, onClose, onOwnerChange }: CustomerDrawerProps): ReactNode {
  return (
    <Drawer
      title={customer?.company ?? 'Customer'}
      description={customer?.id}
      open={customer !== undefined}
      onOpenChange={(open) => open || onClose()}
      actions={(close) => (
        <Stack direction="row" gap="sm" justify="end">
          <Button variant="ghost" onPress={close}>Close</Button>
          <Button startIcon={<MailIcon />} onPress={close}>Email {customer?.contact.split(' ')[0]}</Button>
        </Stack>
      )}
    >
      {customer === undefined ? null : (
        <Stack gap="lg">
          <CustomerSummary customer={customer} />
          <Grid columns={2} gap="md">
            <Detail label="Monthly revenue"><Amount quantity={customer.mrr} currency="EUR" /></Detail>
            <Detail label="Seats">{customer.seats}</Detail>
            <Detail label="Email">{customer.email}</Detail>
            <Detail label="Location">{customer.city}, {customer.country}</Detail>
            <Detail label="Customer since">{shortDate(customer.since)}</Detail>
            <Detail label="Last contact">{shortDate(customer.lastContact)}</Detail>
          </Grid>
          <Select
            label="Account owner"
            options={OWNER_OPTIONS}
            value={customer.owner}
            onChange={(key) => isOwner(key) && onOwnerChange(customer.id, key)}
          />
        </Stack>
      )}
    </Drawer>
  )
}
