import { ImageViewer, PageHeader, Stack } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { Editing } from './media/Editing'
import { Library } from './media/Library'
import { Moodboard } from './media/Moodboard'
import { Playback } from './media/Playback'
import { Sharing } from './media/Sharing'
import { Uploads } from './media/Uploads'

interface Viewed {
  readonly src: string
  readonly alt: string
  readonly name: string
}

/** The marketing team's media: library, campaign pieces, retouching, moodboard, uploads and sharing. */
export default function MediaPage(): ReactNode {
  const [viewed, setViewed] = useState<Viewed | null>(null)
  return (
    <Stack gap="lg">
      <PageHeader title="Media" description="Northwind's winter campaign: the shared library, the finished pieces, retouching, the lookbook and what goes to the press." />
      <Library onOpen={(item) => setViewed({ src: item.url, alt: item.alt ?? item.name, name: item.title ?? item.name })} />
      <Playback />
      <Editing />
      <Moodboard onOpen={(image) => setViewed({ src: image.src, alt: image.alt, name: image.caption })} />
      <Uploads />
      <Sharing />
      <ImageViewer
        open={viewed !== null}
        onOpenChange={(open) => {
          if (!open) setViewed(null)
        }}
        src={viewed?.src ?? ''}
        alt={viewed?.alt ?? ''}
        name={viewed?.name}
        tools
      />
    </Stack>
  )
}
