import { Avatar, Button, ClockIcon, Flag, HoverCard, Link, NoPrint, PrinterIcon, ShareButton, Stack, Text, Tooltip, useNotifications } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { ARTICLE, AUTHORS, type Author } from '../../data/article'
import { shortDate } from '../../data/today'

const AUTHOR_FLAGS: Readonly<Record<string, string>> = { Madrid: 'ES', Berlin: 'DE' }

/** The author's name; resting on it (or focusing it) shows who they are. */
function AuthorLink({ author }: { readonly author: Author }): ReactNode {
  return (
    <HoverCard label={`About ${author.name}`} trigger={<Link href="/team">{author.name}</Link>}>
      <Stack gap="sm">
        <Stack direction="row" gap="sm" align="center">
          <Avatar name={author.name} size="lg" />
          <Stack gap="xs">
            <Text weight="bold">{author.name}</Text>
            <Text textStyle="caption" ink="secondary">{author.role}</Text>
          </Stack>
        </Stack>
        <Text size="sm">{author.bio}</Text>
        <Stack direction="row" gap="xs" align="center">
          <Flag code={AUTHOR_FLAGS[author.office] ?? 'ES'} />
          <Text textStyle="caption" ink="secondary">{`${author.office} office · ${String(author.articles)} articles`}</Text>
        </Stack>
      </Stack>
    </HoverCard>
  )
}

/** Who wrote it, when, how long it takes, and the share and print buttons (which never go to paper). */
export function ArticleByline(): ReactNode {
  const notifications = useNotifications()
  const [first, second] = AUTHORS
  return (
    <Stack direction={{ base: 'column', md: 'row' }} justify="between" align="start" gap="md">
      <Stack gap="xs">
        <Text size="sm">
          {'By '}
          {first === undefined ? null : <AuthorLink author={first} />}
          {' and '}
          {second === undefined ? null : <AuthorLink author={second} />}
        </Text>
        <Stack direction="row" gap="sm" align="center">
          <Text textStyle="caption" ink="secondary">{`Published ${shortDate(ARTICLE.published)}`}</Text>
          <Tooltip trigger={<Button size="xs" variant="ghost" startIcon={<ClockIcon />}>{`${String(ARTICLE.readingMinutes)} min read`}</Button>}>
            Based on 230 words a minute, without the FAQ.
          </Tooltip>
        </Stack>
      </Stack>
      <NoPrint>
        <Stack direction="row" gap="sm">
          <ShareButton
            title={ARTICLE.title}
            url={ARTICLE.url}
            text={ARTICLE.summary}
            networks={['email', 'x', 'whatsapp', 'telegram']}
            variant="outline"
            onError={() => notifications.show({ title: 'Could not share the article', tone: 'error' })}
          />
          <Button startIcon={<PrinterIcon />} onPress={() => window.print()}>Print</Button>
        </Stack>
      </NoPrint>
    </Stack>
  )
}
