import { AudioPlayer, Card, FileList, Grid, Stack, VideoPlayer, useNotifications, type FileListItem } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { BRAND_KIT, HERO, JINGLE, JINGLE_SECONDS, TEASER_CHAPTERS, TEASER_SECONDS, TEASER_VIDEO } from '../../data/media'

/** The finished campaign pieces: the store teaser, the radio jingle and the brand kit people download. */
export function Playback(): ReactNode {
  const [kit, setKit] = useState<readonly FileListItem[]>(BRAND_KIT)
  const notifications = useNotifications()
  return (
    <Grid fixed columns={{ base: 1, xl: 2 }} gap="lg">
      <Card title="Store teaser" subtitle="For the screens in the shop windows">
        <VideoPlayer
          src={TEASER_VIDEO}
          poster={HERO}
          title="Northwind winter teaser"
          subtitle="3 seconds, 320 × 180"
          duration={TEASER_SECONDS}
          chapters={TEASER_CHAPTERS}
          loop
          onEnded={() => notifications.show({ title: 'Teaser finished', tone: 'info' })}
        />
      </Card>
      <Stack gap="lg">
        <Card title="Radio jingle">
          <AudioPlayer src={JINGLE} title="Northwind winter jingle" subtitle="Final mix · approved Dec 12" duration={JINGLE_SECONDS} />
        </Card>
        <Card title="Brand kit" subtitle="What agencies download">
          <FileList
            label="Brand kit files"
            files={kit}
            empty="The brand kit is empty."
            onRemove={(key) => {
              setKit((before) => before.filter((file) => file.key !== key))
              notifications.show({ title: 'Removed from the brand kit', tone: 'success' })
            }}
          />
        </Card>
      </Stack>
    </Grid>
  )
}
