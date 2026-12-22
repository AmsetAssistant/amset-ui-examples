import {
  AIUsageDashboard,
  Button,
  Card,
  Grid,
  GridItem,
  MessageSquarePlusIcon,
  PageHeader,
  Stack,
  Tabs,
  UsageBadge,
} from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { MONTHLY_LIMITS, USAGE_RECORDS } from '../data/chat'
import { ChatThread } from './chat/ChatThread'
import { Composer } from './chat/Composer'
import { EmailArtifact } from './chat/EmailArtifact'
import { useCannedChat } from './chat/useCannedChat'

const CONTEXT_TOKENS = 200_000
const USED_TOKENS = 61_400
const CONVERSATION_COST = 0.42

/** An AI assistant with canned answers: chat, artifacts, an approval step and the usage dashboard. */
export default function AiChatPage(): ReactNode {
  return (
    <Stack gap="lg">
      <PageHeader
        title="AI assistant"
        description="Atlas answers questions about your shop, drafts emails and asks before it does anything risky."
      />
      <Tabs
        label="Assistant"
        keepMounted
        tabs={[
          { key: 'chat', label: 'Chat', content: <ChatTab /> },
          { key: 'usage', label: 'Usage', content: <UsageTab /> },
        ]}
      />
    </Stack>
  )
}

function ChatTab(): ReactNode {
  const chat = useCannedChat()
  const [artifactOpen, setArtifactOpen] = useState(true)
  const chatSpan = artifactOpen ? 7 : 12

  return (
    <Stack gap="md">
      <Stack direction="row" justify="between" align="center">
        <UsageBadge tokens={USED_TOKENS} maxTokens={CONTEXT_TOKENS} cost={CONVERSATION_COST} currency="EUR" />
        <Button variant="outline" startIcon={<MessageSquarePlusIcon />} onPress={chat.reset}>New chat</Button>
      </Stack>
      <Grid columns={{ base: 1, xl: 12 }} fixed gap="lg" align="start" equalHeight={false}>
        <GridItem span={{ base: 1, xl: chatSpan }}>
          <Stack gap="lg">
            <ChatThread entries={chat.entries} busy={chat.busy} onStarter={(prompt) => chat.send(prompt, [])} onOpenArtifact={() => setArtifactOpen(true)} />
            <Composer busy={chat.busy} onSend={chat.send} onStop={chat.stop} />
          </Stack>
        </GridItem>
        {artifactOpen && (
          <GridItem span={{ base: 1, xl: 5 }}>
            <EmailArtifact onClose={() => setArtifactOpen(false)} />
          </GridItem>
        )}
      </Grid>
    </Stack>
  )
}

function UsageTab(): ReactNode {
  return (
    <Card>
      <AIUsageDashboard label="AI usage for Ember & Oak" records={USAGE_RECORDS} currency="EUR" limits={MONTHLY_LIMITS} defaultPeriod="month" />
    </Card>
  )
}
