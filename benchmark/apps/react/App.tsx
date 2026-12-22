import { type ReactNode } from 'react'

import { TEXT } from '../shared/orders.js'

/** The baseline: React and react-dom hydrating a title. Every other app pays for what this weighs. */
export function App(): ReactNode {
  return (
    <main className="page">
      <h1>{TEXT.title}</h1>
    </main>
  )
}
