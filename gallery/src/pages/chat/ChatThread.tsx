import { Attachment, Avatar, BotIcon, ChatMessage, ChatWelcome, Stack, TextShimmer, type ChatMessageRatingValue } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { ASSISTANT_NAME, STARTERS } from '../../data/chat'
import { SeedAnswer } from './SeedAnswer'
import { SendApproval } from './SendApproval'
import type { ChatEntry } from './useCannedChat'

const SAMPLE_FILE_BYTES = 48_200

type Ratings = Readonly<Record<string, ChatMessageRatingValue | null>>

interface ChatThreadProps {
  readonly entries: readonly ChatEntry[]
  readonly busy: boolean
  readonly onStarter: (prompt: string) => void
  readonly onOpenArtifact: () => void
}

/** The messages, or the welcome screen with starters when the chat is empty. */
export function ChatThread({ entries, busy, onStarter, onOpenArtifact }: ChatThreadProps): ReactNode {
  const [ratings, setRatings] = useState<Ratings>({})

  if (entries.length === 0) {
    return (
      <ChatWelcome
        title="What can I help you with today?"
        description={`${ASSISTANT_NAME} can read your sales, stock and customers, and drafts emails for you. It never sends anything without asking.`}
        icon={<BotIcon />}
        headingLevel={2}
        starters={STARTERS}
        onStarter={(starter) => onStarter(starter.prompt ?? starter.title)}
        footer="Answers can be wrong: check anything important."
      />
    )
  }

  const rating = (key: string) => ({
    value: ratings[key] ?? null,
    onChange: (next: ChatMessageRatingValue | null) => setRatings((old) => ({ ...old, [key]: next })),
  })

  return (
    <Stack gap="lg">
      {entries.map((entry) => (
        <Entry key={entry.key} entry={entry} rating={rating(entry.key)} onOpenArtifact={onOpenArtifact} />
      ))}
      {busy && (
        <ChatMessage from="assistant" author={ASSISTANT_NAME} streaming avatar={<Avatar name={ASSISTANT_NAME} size="sm" decorative />}>
          <TextShimmer>Thinking…</TextShimmer>
        </ChatMessage>
      )}
    </Stack>
  )
}

interface EntryProps {
  readonly entry: ChatEntry
  readonly rating: { readonly value: ChatMessageRatingValue | null; readonly onChange: (next: ChatMessageRatingValue | null) => void }
  readonly onOpenArtifact: () => void
}

function Entry({ entry, rating, onOpenArtifact }: EntryProps): ReactNode {
  if (entry.kind === 'user') {
    const files = entry.files.map((name) => <Attachment key={name} name={name} size={SAMPLE_FILE_BYTES} layout="inline" compact />)
    return <ChatMessage from="user" author="You" attachments={files.length > 0 ? files : undefined}>{entry.text}</ChatMessage>
  }
  const avatar = <Avatar name={ASSISTANT_NAME} size="sm" decorative />
  const body = entry.kind === 'reply' ? entry.text : entry.kind === 'seed' ? <SeedAnswer onOpenArtifact={onOpenArtifact} /> : <SendApproval />
  const copyText = entry.kind === 'reply' ? entry.text : undefined
  return (
    <ChatMessage from="assistant" author={ASSISTANT_NAME} avatar={avatar} rating={rating} copyText={copyText}>
      {body}
    </ChatMessage>
  )
}
