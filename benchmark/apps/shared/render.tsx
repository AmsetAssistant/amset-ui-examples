import { type ReactNode } from 'react'
import { renderToString } from 'react-dom/server'

/**
 * What the server renders. `head` is what the library needs in the `<head>` (the styles its CSS-in-JS engine
 * extracts); the ones that use none leave it empty.
 */
export interface ServerRender {
  readonly html: string
  readonly head: string
}

export function renderPlain(app: ReactNode): ServerRender {
  return { html: renderToString(app), head: '' }
}
