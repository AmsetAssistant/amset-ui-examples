import {
  Avatar,
  Badge,
  FormattedDate,
  RecentSearchList,
  SearchField,
  SelectableList,
  Stack,
  Text,
  withRecent,
  type ListOption,
  type SearchScope,
} from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { RECENT_SEARCHES, type MailThread } from '../../data/mail'

const MAX_RECENT = 6
const LIST_HEIGHT = '32rem'
const SHORT_DATE: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' }

/** `#customers order` searches only inside that label. */
const SCOPES: readonly SearchScope[] = [
  { key: 'customers', label: 'Customers' },
  { key: 'billing', label: 'Billing' },
  { key: 'team', label: 'Team' },
]

interface ThreadPickerProps {
  readonly threads: readonly MailThread[]
  readonly selectedKey: string
  readonly onSelect: (key: string) => void
}

function matches(thread: MailThread, query: string): boolean {
  const text = `${thread.subject} ${thread.from} #${thread.label}`.toLowerCase()
  return query.toLowerCase().split(/\s+/).every((word) => text.includes(word))
}

/** The search box, the recent searches under it while it is empty, and the list of threads. */
export function ThreadPicker({ threads, selectedKey, onSelect }: ThreadPickerProps): ReactNode {
  const [query, setQuery] = useState('')
  const [recent, setRecent] = useState(RECENT_SEARCHES)
  const visible = threads.filter((thread) => matches(thread, query.trim()))
  const byKey = new Map(threads.map((thread) => [thread.key, thread]))

  const remember = (text: string): void => {
    if (text.trim() !== '') setRecent((items) => withRecent(items, text.trim(), MAX_RECENT))
  }

  return (
    <Stack gap="sm">
      <SearchField
        label="Search mail"
        hiddenLabel
        placeholder="Search mail, or #customers order"
        options={[]}
        allowsCustomValue
        menuTrigger="manual"
        clearable
        inputValue={query}
        onInputChange={setQuery}
        onSubmit={remember}
      />
      {query === '' && (
        <RecentSearchList
          items={recent}
          onSelect={setQuery}
          onRemove={(item) => setRecent((items) => items.filter((other) => other !== item))}
          onClear={() => setRecent([])}
          scopes={SCOPES}
          onScope={(scope) => setQuery(`#${scope.key} `)}
        />
      )}
      <SelectableList
        label="Conversations"
        options={visible.map(toOption)}
        value={selectedKey}
        onChange={(key) => { if (key !== null) onSelect(key) }}
        maxHeight={LIST_HEIGHT}
        size="lg"
        empty="No conversation matches your search."
        renderOption={(option) => <ThreadRow option={option} thread={byKey.get(option.key)} />}
      />
    </Stack>
  )
}

function toOption(thread: MailThread): ListOption {
  return { key: thread.key, label: `${thread.from}: ${thread.subject}`, description: thread.unread ? 'Unread' : undefined }
}

interface ThreadRowProps {
  readonly option: ListOption
  readonly thread: MailThread | undefined
}

/** What one row shows. The list still reads `label` aloud. */
function ThreadRow({ option, thread }: ThreadRowProps): ReactNode {
  if (thread === undefined) return option.label
  const weight = thread.unread ? 'bold' : 'normal'
  return (
    <Stack direction="row" gap="sm" align="center">
      <Avatar name={thread.from} size="sm" decorative />
      <Stack gap="none" style={{ minWidth: 0, flex: 1 }}>
        <Stack direction="row" justify="between" gap="sm">
          <Text weight={weight} truncate>{thread.from}</Text>
          <Text textStyle="caption" ink="secondary" nowrap><FormattedDate value={thread.date} options={SHORT_DATE} /></Text>
        </Stack>
        <Text textStyle="detail" ink={thread.unread ? 'primary' : 'secondary'} weight={weight} truncate>{thread.subject}</Text>
      </Stack>
      {thread.unread && <Badge dot tone="accent" label="Unread" />}
    </Stack>
  )
}
