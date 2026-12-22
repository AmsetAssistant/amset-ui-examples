import { Button, EmptyState, Grid, GridItem, PageHeader, PenSquareIcon, Stack, useNotifications } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { MAIL_THREADS, type MailThread } from '../data/mail'
import { InboxAlerts } from './inbox/InboxAlerts'
import { ThreadPicker } from './inbox/ThreadPicker'
import { ThreadReader } from './inbox/ThreadReader'

const FIRST_THREAD = MAIL_THREADS[0]?.key ?? ''

/** A mail-style inbox: threads on the left, the open one on the right, alerts in the header. */
export default function InboxPage(): ReactNode {
  const notifications = useNotifications()
  const [threads, setThreads] = useState<readonly MailThread[]>(MAIL_THREADS)
  const [selectedKey, setSelectedKey] = useState(FIRST_THREAD)
  const open = threads.find((thread) => thread.key === selectedKey)
  const unread = threads.filter((thread) => thread.unread).length

  const replace = (next: MailThread): void => {
    setThreads((old) => old.map((thread) => (thread.key === next.key ? next : thread)))
  }
  // Opening a thread marks it as read.
  const select = (key: string): void => {
    setSelectedKey(key)
    setThreads((old) => old.map((thread) => (thread.key === key ? { ...thread, unread: false } : thread)))
  }

  return (
    <Stack gap="lg">
      <PageHeader
        title="Inbox"
        description={`${unread} unread conversations from customers, vendors and your team.`}
        actions={
          <Stack direction="row" gap="sm" align="center">
            <InboxAlerts />
            <Button startIcon={<PenSquareIcon />}>Compose</Button>
          </Stack>
        }
      />
      <Grid columns={{ base: 1, lg: 12 }} fixed gap="lg">
        <GridItem span={{ base: 1, lg: 5 }}>
          <ThreadPicker threads={threads} selectedKey={selectedKey} onSelect={select} />
        </GridItem>
        <GridItem span={{ base: 1, lg: 7 }}>
          {open === undefined ? (
            <EmptyState title="Pick a conversation" description="Choose a thread on the left to read it here." />
          ) : (
            <ThreadReader thread={open} onChange={replace} onSent={() => notifications.show({ title: 'Reply sent', text: `To ${open.from}`, tone: 'success' })} />
          )}
        </GridItem>
      </Grid>
    </Stack>
  )
}
