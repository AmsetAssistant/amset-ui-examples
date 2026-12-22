import { Card, Grid, KeyCombo, List, PageHeader, Stack, Text, Title, type ListItem } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { GROUPS, SCREENS } from '../catalog'

/** Size of the thumbnails in public/thumbnails: the screen without the menu, scaled to 640 px. */
const THUMBNAIL_WIDTH = 640
const THUMBNAIL_HEIGHT = 400

/** The shortcuts the gallery registers in ShellExtras.tsx, so nobody has to find them by chance. */
const SHORTCUTS: readonly ListItem[] = [
  { key: 'next', content: <>Next screen: <KeyCombo keys="j" size="xs" /></> },
  { key: 'previous', content: <>Previous screen: <KeyCombo keys="k" size="xs" /></> },
  { key: 'home', content: <>Back to this overview: <KeyCombo keys="g h" size="xs" /></> },
  { key: 'help', content: <>Every shortcut: <KeyCombo keys="shift+?" size="xs" /></> },
]

/** The overview: every screen of the gallery, grouped, with a real thumbnail and one line on what it shows. */
export default function HomePage(): ReactNode {
  return (
    <Stack gap="lg">
      <PageHeader
        title="@amset-ui/react gallery"
        description={`${SCREENS.length} screens you would build in a real product, made only with @amset-ui/react components and sample data that lives in memory.`}
      />
      <Card title="Get around with the keyboard">
        <List label="Keyboard shortcuts" items={SHORTCUTS} spacing="tight" />
      </Card>
      {GROUPS.map((group) => (
        <Stack key={group} gap="md">
          <Title level={2}>{group}</Title>
          <Grid min="18rem" gap="md">
            {SCREENS.filter((screen) => screen.group === group).map((screen) => (
              <Card
                key={screen.path}
                href={screen.path}
                title={screen.title}
                media={
                  <img
                    src={`/thumbnails${screen.path}.jpg`}
                    alt=""
                    width={THUMBNAIL_WIDTH}
                    height={THUMBNAIL_HEIGHT}
                    loading="lazy"
                    decoding="async"
                  />
                }
              >
                <Text ink="secondary">{screen.summary}</Text>
              </Card>
            ))}
          </Grid>
        </Stack>
      ))}
    </Stack>
  )
}
