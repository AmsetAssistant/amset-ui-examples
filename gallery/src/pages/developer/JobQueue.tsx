import { Button, Card, TaskQueue, useMediaQuery, useNotifications, type QueueItem, type QueueSection } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { JOB_QUEUE } from '../../data/developer'

function withoutItem(sections: readonly QueueSection[], sectionKey: string, itemKey: string): readonly QueueSection[] {
  return sections.map((section) => (section.key === sectionKey ? { ...section, items: section.items.filter((item) => item.key !== itemKey) } : section))
}

function requeued(sections: readonly QueueSection[], itemKey: string): readonly QueueSection[] {
  const item = sections.find((section) => section.key === 'finished')?.items.find((job) => job.key === itemKey)
  if (item === undefined) return sections
  const cleared = withoutItem(sections, 'finished', itemKey)
  return cleared.map((section) => (section.key === 'queued' ? { ...section, items: [...section.items, { ...item, status: 'pending', detail: 'Retry requested' }] } : section))
}

/** On a phone the detail column squeezes the job name, so the detail rides along in the name instead. */
const NARROW = '(max-width: 39.99rem)'

function inline(sections: readonly QueueSection[]): readonly QueueSection[] {
  return sections.map((section) => ({
    ...section,
    items: section.items.map((item) => (typeof item.detail === 'string' ? { ...item, label: `${item.label} · ${item.detail}`, detail: undefined } : item)),
  }))
}

/** Background jobs on the workers: queued ones can be cancelled and a failed one sent back to the queue. */
export function JobQueue(): ReactNode {
  const notifications = useNotifications()
  const [sections, setSections] = useState<readonly QueueSection[]>(JOB_QUEUE)
  const narrow = useMediaQuery(NARROW)
  const cancel = (sectionKey: string, itemKey: string): void => {
    const label = sections.find((section) => section.key === sectionKey)?.items.find((item) => item.key === itemKey)?.label ?? 'Job'
    setSections((now) => withoutItem(now, sectionKey, itemKey))
    notifications.show({ title: 'Job removed', text: label, tone: 'info' })
  }
  const retry = (item: QueueItem): void => {
    setSections((now) => requeued(now, item.key))
    notifications.show({ title: 'Back in the queue', text: 'The job will run again when a worker is free.', tone: 'success' })
  }
  const actions = (item: QueueItem): ReactNode =>
    item.status === 'failed' ? <Button size="sm" variant="ghost" onClick={() => retry(item)}>Retry</Button> : null
  return (
    <Card title="Background jobs" subtitle="Worker pool eu-west-1 · 2 of 4 workers busy">
      <TaskQueue label="Background jobs" sections={narrow ? inline(sections) : sections} onRemove={cancel} itemActions={actions} />
    </Card>
  )
}
