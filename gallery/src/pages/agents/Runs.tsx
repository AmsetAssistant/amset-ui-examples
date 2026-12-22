import { Card, ThreadList, useNotifications, type ThreadSummary } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { THREADS } from '../../data/agents'

type Patch = Partial<Pick<ThreadSummary, 'title' | 'archived' | 'unread'>>

function patched(threads: readonly ThreadSummary[], key: string, patch: Patch): readonly ThreadSummary[] {
  return threads.map((thread) => (thread.key === key ? { ...thread, ...patch } : thread))
}

interface RunsProps {
  readonly selected: string
  readonly onSelect: (key: string) => void
}

/** Every job the agent has been given. The open one is on the right; old ones can be renamed, archived or deleted. */
export function Runs({ selected, onSelect }: RunsProps): ReactNode {
  const notifications = useNotifications()
  const [threads, setThreads] = useState<readonly ThreadSummary[]>(THREADS)
  const select = (key: string): void => {
    setThreads((now) => patched(now, key, { unread: false }))
    onSelect(key)
  }
  const create = (): void => {
    const key = `t${String(Date.now())}`
    setThreads((now) => [{ key, title: 'New run', updatedAt: new Date(), preview: 'Tell the agent what to do' }, ...now])
    onSelect(key)
    notifications.show({ title: 'New run started', text: 'The agent is waiting for instructions.', tone: 'info' })
  }
  const remove = (key: string): void => {
    setThreads((now) => now.filter((thread) => thread.key !== key))
    notifications.show({ title: 'Run deleted', text: 'Its tool calls and files are gone too.', tone: 'warning' })
  }
  return (
    <Card title="Runs" subtitle={`${String(threads.filter((thread) => thread.archived !== true).length)} active`}>
      <ThreadList
        label="Agent runs"
        threads={threads}
        selectedKey={selected}
        onSelect={select}
        onNew={create}
        onRename={(key, title) => setThreads((now) => patched(now, key, { title }))}
        onArchive={(key) => setThreads((now) => patched(now, key, { archived: true }))}
        onRestore={(key) => setThreads((now) => patched(now, key, { archived: false }))}
        onDelete={remove}
        groupByDate
      />
    </Card>
  )
}
