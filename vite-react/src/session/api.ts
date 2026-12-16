/*
 * A pretend auth server so the example runs with no backend. Replace `signIn` with
 * a real call (fetch to your API, Auth.js, Clerk, Supabase...) that returns the same
 * shape: the store and the screens do not change.
 */

export interface SessionUser {
  readonly id: string
  readonly name: string
  readonly email: string
  readonly role: 'admin' | 'member'
}

export interface SignInResult {
  readonly user: SessionUser
  /** What you would send as `Authorization: Bearer …`. Here it is only a label. */
  readonly token: string
}

export class InvalidCredentialsError extends Error {
  constructor() {
    super('The email or the password is not right.')
    this.name = 'InvalidCredentialsError'
  }
}

/** The only account the pretend server knows. It is shown on the sign-in page. */
export const DEMO_ACCOUNT = { email: 'demo@example.com', password: 'northwind' } as const

const DEMO_USER: SessionUser = { id: 'u_1', name: 'Amelia Ward', email: DEMO_ACCOUNT.email, role: 'admin' }
const ROUND_TRIP_MS = 600

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}

export async function signIn(email: string, password: string): Promise<SignInResult> {
  await wait(ROUND_TRIP_MS)
  const matches = email.trim().toLowerCase() === DEMO_ACCOUNT.email && password === DEMO_ACCOUNT.password
  if (!matches) throw new InvalidCredentialsError()
  return { user: DEMO_USER, token: `demo-${Date.now().toString(36)}` }
}
