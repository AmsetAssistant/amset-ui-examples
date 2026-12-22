import { Card, Copyable, JsonViewer, Stack, Text, useNotifications } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { API_REQUEST, API_RESPONSE } from '../../data/developer'

const OPEN_DEPTH = 1

/** The response the support team asked about: the order as the API returns it, and the request to reproduce it. */
export function ApiResponse(): ReactNode {
  const notifications = useNotifications()
  return (
    <Card title="GET /v2/orders/NW-10428" subtitle="200 OK in 84 ms · customer says free shipping was not applied">
      <Stack gap="md">
        <Stack gap="xs">
          <Text size="sm" ink="secondary">Reproduce it</Text>
          <Copyable
            value={API_REQUEST}
            label="Copy the curl command"
            monospace
            truncate
            onCopy={() => notifications.show({ title: 'curl command copied', text: 'Set NORTHWIND_TOKEN before running it.', tone: 'success' })}
          />
        </Stack>
        <JsonViewer label="Order NW-10428" value={API_RESPONSE} defaultOpenDepth={OPEN_DEPTH} />
      </Stack>
    </Card>
  )
}
