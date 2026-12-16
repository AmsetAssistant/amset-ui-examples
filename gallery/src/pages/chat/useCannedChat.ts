import { useEffect, useRef, useState } from 'react'

import { CANNED_REPLIES } from '../../data/chat'

/** One block of the conversation. `seed` and `approval` are the rich sample answers. */
export type ChatEntry =
  | { readonly kind: 'user'; readonly key: string; readonly text: string; readonly files: readonly string[] }
  | { readonly kind: 'reply'; readonly key: string; readonly text: string }
  | { readonly kind: 'seed'; readonly key: string }
  | { readonly kind: 'approval'; readonly key: string }

const SAMPLE: readonly ChatEntry[] = [
  { kind: 'user', key: 'u1', text: 'Summarise our Q4 sales and draft a price update email for wholesale customers.', files: ['q4-sales.csv'] },
  { kind: 'seed', key: 'a1' },
  { kind: 'user', key: 'u2', text: 'Looks good. Send it to all wholesale customers.', files: [] },
  { kind: 'approval', key: 'a2' },
]

/** How long the fake model "thinks" before it answers. */
const REPLY_DELAY_MS = 1_600

export interface CannedChat {
  readonly entries: readonly ChatEntry[]
  readonly busy: boolean
  readonly send: (text: string, files: readonly string[]) => void
  readonly stop: () => void
  readonly reset: () => void
}

/** A chat without a network: every message gets one of the canned replies after a short pause. */
export function useCannedChat(): CannedChat {
  const [entries, setEntries] = useState<readonly ChatEntry[]>(SAMPLE)
  const [busy, setBusy] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  const counter = useRef(0)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const send = (text: string, files: readonly string[]): void => {
    counter.current += 1
    const turn = counter.current
    setEntries((old) => [...old, { kind: 'user', key: `u-${turn}`, text, files }])
    setBusy(true)
    timer.current = window.setTimeout(() => {
      const reply = CANNED_REPLIES[turn % CANNED_REPLIES.length] ?? ''
      setEntries((old) => [...old, { kind: 'reply', key: `r-${turn}`, text: reply }])
      setBusy(false)
    }, REPLY_DELAY_MS)
  }
  const stop = (): void => {
    window.clearTimeout(timer.current)
    setBusy(false)
  }
  const reset = (): void => {
    stop()
    setEntries([])
  }
  return { entries, busy, send, stop, reset }
}
