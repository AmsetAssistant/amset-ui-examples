export const SIGN_IN_PATH = '/sign-in'
const RETURN_PARAM = 'next'
const FALLBACK = '/account'

/** `/sign-in?next=/account`: where to come back after signing in. */
export function signInHref(returnTo: string): string {
  return `${SIGN_IN_PATH}?${new URLSearchParams({ [RETURN_PARAM]: returnTo }).toString()}`
}

/**
 * Reads `?next=` and only accepts a path of this same site: `//evil.com` or
 * `https://…` would turn the sign-in page into an open redirect.
 */
export function safeReturnPath(search: string): string {
  const next = new URLSearchParams(search).get(RETURN_PARAM)
  if (next === null || !next.startsWith('/') || next.startsWith('//')) return FALLBACK
  return next
}
