import { Card, Masonry, Thumbnail } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { MOODBOARD, type MoodboardImage } from '../../data/media'

const COLUMN_WIDTH = 200
const GAP = 16

interface MoodboardProps {
  readonly onOpen: (image: MoodboardImage) => void
}

/** The lookbook moodboard: pictures of different shapes packed in columns. Each one opens full screen. */
export function Moodboard({ onOpen }: MoodboardProps): ReactNode {
  return (
    <Card title="Lookbook moodboard" subtitle="Winter 2026 · press a picture to view it full screen">
      <Masonry label="Lookbook moodboard" minColumnWidth={COLUMN_WIDTH} gap={GAP}>
        {MOODBOARD.map((image) => (
          <Thumbnail
            key={image.key}
            src={image.src}
            alt={image.alt}
            caption={image.caption}
            ratio={image.ratio}
            width="100%"
            lazy={false}
            onPress={() => onOpen(image)}
            pressLabel={`Open ${image.caption}`}
          />
        ))}
      </Masonry>
    </Card>
  )
}
