import { MIN_PASSWORD } from '../../data/auth'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** What is wrong with an email, or `undefined` if it looks fine. */
export function emailError(email: string): string | undefined {
  if (email.trim() === '') return 'Enter your email.'
  return EMAIL.test(email) ? undefined : 'Enter an email like name@company.com.'
}

/** What is wrong with a password, or `undefined` if it is long enough. */
export function passwordError(password: string): string | undefined {
  if (password === '') return 'Enter a password.'
  return password.length >= MIN_PASSWORD ? undefined : `Use at least ${MIN_PASSWORD} characters.`
}

/** What is wrong with a required text, or `undefined` if it has something in it. */
export function requiredError(value: string, message: string): string | undefined {
  return value.trim() === '' ? message : undefined
}

/** Keeps only the keys that really have an error, so "no keys" means "valid". */
export function onlyErrors<K extends string>(found: Readonly<Record<K, string | undefined>>): Partial<Record<K, string>> {
  const errors: Partial<Record<K, string>> = {}
  for (const [key, message] of Object.entries<string | undefined>(found)) {
    if (message !== undefined) Object.assign(errors, { [key]: message })
  }
  return errors
}
