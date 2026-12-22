import { type ReactNode } from 'react'

import { ADMIN_TEXT } from '../shared/text.js'

/** The baseline of the admin suite: what React alone costs, with nothing of the panel on top. */
export function App(): ReactNode {
  return (
    <main className="admin-page">
      <h1>{ADMIN_TEXT.dashboard}</h1>
    </main>
  )
}
