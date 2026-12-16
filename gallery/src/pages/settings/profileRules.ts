import type { Profile } from '../../data/settings'

export type ProfileErrors = Partial<Record<keyof Profile, string>>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const USERNAME = /^[a-z0-9.]{3,20}$/
const MIN_PASSWORD = 10

/** Plain checks, run when the form is saved. The fields show what comes back. */
export function profileErrors(profile: Profile): ProfileErrors {
  const errors: ProfileErrors = {}
  if (profile.name.trim() === '') errors.name = 'Enter your full name.'
  if (!USERNAME.test(profile.username)) errors.username = 'Use 3 to 20 lowercase letters, numbers or dots.'
  if (!EMAIL.test(profile.email)) errors.email = 'Enter an email like name@company.com.'
  if (profile.phone === '') errors.phone = 'Enter a phone number for urgent alerts.'
  if (profile.password !== '' && profile.password.length < MIN_PASSWORD) {
    errors.password = `Use at least ${MIN_PASSWORD} characters, or leave it empty to keep the current one.`
  }
  return errors
}
