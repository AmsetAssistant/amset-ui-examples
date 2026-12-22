import { ArtifactCard, hostOf, InlineCitation, Reasoning, Sources, Stack, Text, ToolCall, sourceAnchor } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { Q4_SOURCES } from '../../data/chat'

const SOURCES_ID = 'q4-sources'
const THINKING_MS = 6_400
const QUERY_MS = 1_200
const EMAIL_SIZE = 1_480

interface CiteProps {
  readonly index: number
}

/** A numbered link to one of the sources listed under the answer. */
function Cite({ index }: CiteProps): ReactNode {
  const source = Q4_SOURCES[index - 1]
  if (source === undefined) return null
  return (
    <InlineCitation
      number={index}
      href={`#${sourceAnchor(SOURCES_ID, index)}`}
      title={source.title}
      source={{ host: hostOf(source.url), snippet: source.description }}
    />
  )
}

interface SeedAnswerProps {
  readonly onOpenArtifact: () => void
}

/** The first answer of the sample chat: thinking, a tool call, cited text, sources and an artifact. */
export function SeedAnswer({ onOpenArtifact }: SeedAnswerProps): ReactNode {
  return (
    <Stack gap="md">
      <Reasoning durationMs={THINKING_MS}>
        The user wants Q4 totals and a price email. I will query the sales export first, compare it with the green coffee
        index, and only then suggest a price change. The email must keep the brand tone and mention the 31 December cut-off.
      </Reasoning>
      <ToolCall
        name="query_sales"
        status="success"
        durationMs={QUERY_MS}
        input={{ from: '2026-10-01', to: '2026-12-14', groupBy: 'product' }}
        output={{ orders: 1_284, revenue: 214_380, topProduct: 'House Espresso 1 kg' }}
      />
      <Text as="p">
        Q4 revenue so far is <strong>€214,380</strong> from 1,284 orders, 12% more than Q3 <Cite index={1} />. Green
        coffee costs rose 18% in the same period <Cite index={2} />, so a 6% average increase on the wholesale list keeps
        your margin where it was in September <Cite index={3} />.
      </Text>
      <Text as="p">I drafted the email for your 48 wholesale customers:</Text>
      <ArtifactCard
        name="price-update-email.md"
        mimeType="text/markdown"
        size={EMAIL_SIZE}
        detail="Draft, version 2"
        onOpen={onOpenArtifact}
      />
      <Sources id={SOURCES_ID} sources={Q4_SOURCES} />
    </Stack>
  )
}
