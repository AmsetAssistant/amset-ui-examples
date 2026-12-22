import {
  Button,
  Card,
  Comments,
  Conversation,
  MessageEditor,
  SendIcon,
  Stack,
  Tag,
  TextArea,
  TextButton,
  withAnswer,
  type Comment,
  type Message,
} from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { ME, type MailThread } from '../../data/mail'

const THREAD_HEIGHT = '22rem'
const LABEL_TONES = { Customers: 'accent', Billing: 'warning', Team: 'info', Vendors: 'tertiary' } as const

interface ThreadReaderProps {
  readonly thread: MailThread
  readonly onChange: (thread: MailThread) => void
  readonly onSent: () => void
}

/** The reading pane: the messages, the reply box and the team's internal notes. */
export function ThreadReader({ thread, onChange, onSent }: ThreadReaderProps): ReactNode {
  const [editingKey, setEditingKey] = useState<string | null>(null)

  const send = (text: string): void => {
    const message: Message = { key: `m-${thread.messages.length + 1}`, author: ME, side: 'custom', date: new Date(), text }
    onChange({ ...thread, messages: [...thread.messages, message] })
    onSent()
  }
  const edit = (key: string, text: string): void => {
    onChange({ ...thread, messages: thread.messages.map((m) => (m.key === key ? { ...m, text, state: 'Edited' } : m)) })
    setEditingKey(null)
  }
  const reply = (key: string, text: string): void => {
    const answer: Comment = { key: `n-${Date.now()}`, author: ME, custom: true, date: new Date(), text }
    onChange({ ...thread, notes: withAnswer(thread.notes, key, answer) })
  }

  const messages = withEditing(thread.messages, {
    editingKey,
    onStart: setEditingKey,
    onSave: edit,
    onCancel: () => setEditingKey(null),
  })

  return (
    <Card
      title={thread.subject}
      subtitle={`From ${thread.from}`}
      extra={<Tag tone={LABEL_TONES[thread.label]} variant="soft">{thread.label}</Tag>}
    >
      <Stack gap="lg">
        <Conversation label={thread.subject} messages={messages} customName={ME} maxHeight={THREAD_HEIGHT} stickToBottom />
        <ReplyBox key={thread.key} onSend={send} />
        <Comments label="Internal notes" comments={thread.notes} onReply={reply} empty="No internal notes yet. Only your team sees them." size="sm" />
      </Stack>
    </Card>
  )
}

interface Editing {
  readonly editingKey: string | null
  readonly onStart: (key: string) => void
  readonly onSave: (key: string, text: string) => void
  readonly onCancel: () => void
}

/** Your last message gets an "Edit" link; the one being edited turns into a MessageEditor. */
function withEditing(list: readonly Message[], editing: Editing): readonly Message[] {
  const lastOwn = [...list].reverse().find((m) => m.side === 'custom')
  return list.map((m) => {
    if (m.key === editing.editingKey && typeof m.text === 'string') {
      const editor = <MessageEditor defaultValue={m.text} saveLabel="Save" onSave={(text) => editing.onSave(m.key, text)} onCancel={editing.onCancel} />
      return { ...m, text: editor }
    }
    if (m === lastOwn && editing.editingKey === null) {
      return { ...m, extra: <TextButton onPress={() => editing.onStart(m.key)}>Edit</TextButton> }
    }
    return m
  })
}

interface ReplyBoxProps {
  readonly onSend: (text: string) => void
}

function ReplyBox({ onSend }: ReplyBoxProps): ReactNode {
  const [draft, setDraft] = useState('')
  const empty = draft.trim() === ''
  const send = (): void => {
    onSend(draft.trim())
    setDraft('')
  }
  return (
    <Stack gap="sm">
      <TextArea label="Reply" placeholder="Write a reply…" rows={3} value={draft} onChange={setDraft} />
      <Stack direction="row" justify="end">
        <Button startIcon={<SendIcon />} disabled={empty} onPress={send}>Send reply</Button>
      </Stack>
    </Stack>
  )
}
