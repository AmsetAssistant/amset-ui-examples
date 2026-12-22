import { Card, ResizablePanels, Stack, Text, useNotifications, type ResizablePanel } from '@amset-ui/react'
import type { ReactNode } from 'react'

const VERSION_13 = 'Northwind closed Q4 with revenue of €4.1M, 17% above Q4 2025. Growth came mostly from Iberia.'
const VERSION_14 = 'Northwind closed Q4 with revenue of €4.2M, 18% above Q4 2025. Growth came mostly from Iberia, where the new invoicing flow shortened payment times by nine days.'

function Version({ title, text }: { readonly title: string; readonly text: string }): ReactNode {
  return (
    <Stack gap="xs">
      <Text weight="medium">{title}</Text>
      <Text>{text}</Text>
    </Stack>
  )
}

const PANELS: readonly ResizablePanel[] = [
  { key: 'v13', label: 'Version 13', content: <Version title="Version 13 · Dec 11, Tom Becker" text={VERSION_13} />, min: 25, collapsible: true },
  { key: 'v14', label: 'Version 14', content: <Version title="Version 14 · Dec 14, Lucía Romero" text={VERSION_14} />, min: 25 },
]

/** Two versions side by side; drag the handle (or use the arrow keys) to give one more room. */
export function WorkspaceCompare(): ReactNode {
  const notifications = useNotifications()
  return (
    <Card>
      <ResizablePanels
        label="Compare versions" panels={PANELS} size="sm"
        onCollapse={() => notifications.show({ title: 'Version 13 hidden', text: 'Drag the handle back to show it.', tone: 'info' })}
      />
    </Card>
  )
}
