import { type Density, type Radius } from '@amset-ui/react'
import { useSyncExternalStore } from 'react'

/*
 * What the Theming page lets you change for the whole gallery: language, density,
 * corner radius and brand colour. A tiny store so that main.tsx can hand them to
 * AmsetProvider and any page can read or change them.
 */

export type GalleryLocale = 'en-US' | 'es-ES' | 'fr-FR' | 'de-DE'

export interface Preferences {
  readonly locale: GalleryLocale
  readonly density: Density
  readonly radius: Radius
  readonly brand: string
}

export const DEFAULT_PREFERENCES: Preferences = {
  locale: 'en-US',
  density: 'comfortable',
  radius: 'md',
  brand: '#2563EB',
}

let current = DEFAULT_PREFERENCES
const listeners = new Set<() => void>()

function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function snapshot(): Preferences {
  return current
}

/** Changes one or more preferences and repaints everything that reads them. */
export function updatePreferences(change: Partial<Preferences>): void {
  current = { ...current, ...change }
  listeners.forEach((listener) => {
    listener()
  })
}

export function usePreferences(): Preferences {
  return useSyncExternalStore(subscribe, snapshot)
}
