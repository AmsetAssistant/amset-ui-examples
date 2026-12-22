import {
  Button, ConfirmAction, FileTextIcon, IconButton, InlineConfirmation, Item, ItemGroup, LoadMoreButton, Pagination, Stack, Text, Title,
  Trash2Icon, useNotifications,
} from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { ACTIVITY, RECENT_DOCS, type RecentDoc } from '../../data/workspace'
import { shortDate } from '../../data/today'

const PAGE_SIZE = 5
const ACTIVITY_STEP = 4

function RecentItem({ doc, onOpen, onForget }: { readonly doc: RecentDoc; readonly onOpen: () => void; readonly onForget: () => void }): ReactNode {
  const forget = (
    <ConfirmAction
      question={`Remove "${doc.title}" from recent?`} detail="The document stays in Files." confirmText="Remove" onConfirm={onForget}
      trigger={<IconButton aria-label={`Remove ${doc.title} from recent`} size="sm"><Trash2Icon /></IconButton>}
    />
  )
  return <Item title={doc.title} description={`Edited ${shortDate(doc.edited)} by ${doc.editedBy}`} media={<FileTextIcon />} actions={forget} onPress={onOpen} />
}

/** The documents opened lately, five per page. */
export function RecentDocs(): ReactNode {
  const notifications = useNotifications()
  const [docs, setDocs] = useState(RECENT_DOCS)
  const [page, setPage] = useState(1)
  const lastPage = Math.max(1, Math.ceil(docs.length / PAGE_SIZE))
  const shown = docs.slice((Math.min(page, lastPage) - 1) * PAGE_SIZE, Math.min(page, lastPage) * PAGE_SIZE)
  const forget = (doc: RecentDoc): void => {
    setDocs(docs.filter((item) => item.key !== doc.key))
    notifications.show({ title: `Removed "${doc.title}" from recent`, tone: 'info' })
  }
  return (
    <Stack gap="sm" id="workspace-recent">
      <Title level={3}>Recent documents</Title>
      <ItemGroup label="Recent documents">
        {shown.map((doc) => <RecentItem key={doc.key} doc={doc} onForget={() => forget(doc)} onOpen={() => notifications.show({ title: `Opened ${doc.title}`, tone: 'info' })} />)}
      </ItemGroup>
      <Pagination page={Math.min(page, lastPage)} total={docs.length} size={PAGE_SIZE} onPageChange={setPage} showCount itemNames={{ singular: 'document', plural: 'documents' }} />
    </Stack>
  )
}

function ClearActivity({ onClear }: { readonly onClear: () => void }): ReactNode {
  const notifications = useNotifications()
  const [asking, setAsking] = useState(false)
  if (!asking) return <Button size="sm" variant="ghost" tone="error" onPress={() => setAsking(true)}>Clear activity…</Button>
  return (
    <InlineConfirmation
      title="Clear the activity log for everyone?" description="Comments and versions are kept; only this feed is emptied." risk="medium"
      approveLabel="Clear the log" rejectLabel="Keep it"
      onApprove={() => { onClear(); setAsking(false) }}
      onReject={() => { setAsking(false); notifications.show({ title: 'Activity kept', tone: 'info' }) }}
    />
  )
}

/** What the team did in the workspace, loaded a few at a time. */
export function ActivityFeed(): ReactNode {
  const notifications = useNotifications()
  const [entries, setEntries] = useState(ACTIVITY)
  const [loaded, setLoaded] = useState(ACTIVITY_STEP)
  const clear = (): void => {
    setEntries([])
    notifications.show({ title: 'Activity log cleared', tone: 'warning' })
  }
  return (
    <Stack gap="sm">
      <Stack direction="row" justify="between" align="center"><Title level={3}>Activity</Title><ClearActivity onClear={clear} /></Stack>
      {entries.length === 0 && <Text ink="secondary">Nothing new since the log was cleared.</Text>}
      <ItemGroup label="Workspace activity">
        {entries.slice(0, loaded).map((entry) => <Item key={entry.key} title={entry.text} description={entry.when} variant="flat" />)}
      </ItemGroup>
      {entries.length > 0 && <LoadMoreButton loaded={Math.min(loaded, entries.length)} total={entries.length} name="events" onLoad={() => setLoaded(loaded + ACTIVITY_STEP)} />}
    </Stack>
  )
}
