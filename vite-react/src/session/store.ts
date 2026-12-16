import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

import { signIn, type SessionUser } from './api'

/*
 * The session, in a zustand store. Optional: the library does not need it, it is
 * here because most apps end up with "who is signed in" shared across screens.
 *
 * It persists in sessionStorage, so it survives a reload but ends when the tab is
 * closed. Use localStorage for "keep me signed in", or drop `persist` if your
 * server already keeps the session in an httpOnly cookie (the safest option: the
 * token never reaches JavaScript).
 */

export interface SessionState {
  readonly user: SessionUser | null
  readonly token: string | null
  /** Throws `InvalidCredentialsError` when the pair is wrong; the form shows it. */
  readonly signIn: (email: string, password: string) => Promise<void>
  readonly signOut: () => void
}

const STORAGE_KEY = 'example-session'

export const useSession = create<SessionState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      signIn: async (email, password) => {
        const result = await signIn(email, password)
        set({ user: result.user, token: result.token })
      },
      signOut: () => {
        set({ user: null, token: null })
      },
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({ user: state.user, token: state.token }),
    },
  ),
)

/** The signed-in person, or `null`. Re-renders only when it changes. */
export function useUser(): SessionUser | null {
  return useSession((state) => state.user)
}
