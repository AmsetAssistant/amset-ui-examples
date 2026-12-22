import { Card, MediaManager, useNotifications, type MediaDetails, type MediaItem, type MediaType } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { FOLDERS, LIBRARY } from '../../data/media'
import { fakeUpload } from './fakeUpload'
import { useObjectUrls } from './useObjectUrls'

function typeOf(file: File): MediaType {
  if (file.type.startsWith('image/')) return 'image'
  if (file.type.startsWith('video/')) return 'video'
  if (file.type.startsWith('audio/')) return 'audio'
  return 'document'
}

interface LibraryProps {
  /** Opens a chosen image full screen. */
  readonly onOpen: (item: MediaItem) => void
}

function useLibrary(): {
  readonly items: readonly MediaItem[]
  readonly upload: (files: readonly File[], onProgress: (percent: number) => void) => Promise<void>
  readonly update: (id: string, details: MediaDetails) => void
  readonly remove: (id: string) => void
  readonly move: (ids: readonly string[], folder: string | null) => void
} {
  const [items, setItems] = useState<readonly MediaItem[]>(LIBRARY)
  const toUrl = useObjectUrls()
  const upload = async (files: readonly File[], onProgress: (percent: number) => void): Promise<void> => {
    await fakeUpload(onProgress)
    const added = files.map((file, index): MediaItem => ({ id: `up-${Date.now()}-${index}`, name: file.name, type: typeOf(file), url: toUrl(file), size: file.size, title: file.name }))
    setItems((before) => [...added, ...before])
  }
  const update = (id: string, details: MediaDetails): void => setItems((before) => before.map((item) => (item.id === id ? { ...item, ...details } : item)))
  const remove = (id: string): void => setItems((before) => before.filter((item) => item.id !== id))
  const move = (ids: readonly string[], folder: string | null): void =>
    setItems((before) => before.map((item) => (ids.includes(item.id) ? { ...item, folder: folder ?? undefined } : item)))
  return { items, upload, update, remove, move }
}

/** The shared library of the marketing team: folders, search, alt text, upload, move and delete. */
export function Library({ onOpen }: LibraryProps): ReactNode {
  const library = useLibrary()
  const [folder, setFolder] = useState<string | null>(null)
  const notifications = useNotifications()
  const choose = (chosen: readonly MediaItem[]): void => {
    const first = chosen[0]
    if (!first) return
    if (first.type === 'image') onOpen(first)
    else notifications.show({ title: `${first.title ?? first.name} selected`, text: 'Only images open in the viewer.', tone: 'info' })
  }
  return (
    <Card title="Media library" subtitle="Everything for the winter campaign. Images missing alt text are flagged.">
      <MediaManager
        label="Northwind media library"
        items={library.items}
        folders={FOLDERS}
        folder={folder}
        onFolderChange={setFolder}
        selection="single"
        onChoose={choose}
        onUpload={library.upload}
        onUpdate={library.update}
        onDelete={(id) => {
          library.remove(id)
          notifications.show({ title: 'Moved to the trash', tone: 'success' })
        }}
        onMove={library.move}
      />
    </Card>
  )
}
