import { AuditLogViewer, Card, useNotifications, type AuditEntry } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { AUDIT_LOG } from '../../data/developer'

const CURRENT_USER = 'You'

function revertOf(entry: AuditEntry): AuditEntry {
  return {
    id: `${entry.id}-revert`,
    actor: { name: CURRENT_USER },
    at: new Date().toISOString(),
    action: 'reverted',
    kind: entry.kind,
    target: entry.target,
    changes: entry.changes?.map((change) => ({ ...change, before: change.after, after: change.before })),
  }
}

/** Who changed what in the admin: settings that broke something can be put back from here. */
export function AuditTrail(): ReactNode {
  const notifications = useNotifications()
  const [entries, setEntries] = useState<readonly AuditEntry[]>(AUDIT_LOG)
  const revert = (entry: AuditEntry): void => {
    setEntries((now) => [revertOf(entry), ...now.map((item) => (item.id === entry.id ? { ...item, revertible: false } : item))])
    notifications.show({ title: `${entry.target ?? 'Change'} reverted`, text: 'The previous value is live again.', tone: 'success' })
  }
  return (
    <Card title="Audit log" subtitle="Admin changes in the storefront, newest first">
      <AuditLogViewer label="Storefront audit log" entries={entries} searchable groupByDay filterByAction timeZone="UTC" exportable exportFileName="northwind-audit" onRevert={revert} />
    </Card>
  )
}
