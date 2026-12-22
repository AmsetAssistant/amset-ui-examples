import {
  AutosaveIndicator,
  Avatar,
  Button,
  Card,
  Grid,
  PasswordField,
  PhoneField,
  Select,
  Stack,
  Switch,
  TextField,
  useNotifications,
  type AutosaveStatus,
} from '@amset-ui/react'
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'

import { INITIAL_PROFILE, JOB_TITLES, TIME_ZONES, type Profile } from '../../data/settings'
import { profileErrors, type ProfileErrors } from './profileRules'
import { UsernameField } from './UsernameField'

/** The fake round trip to a server: long enough to see the "Saving" state. */
const SAVE_DELAY_MS = 900

/** The profile form: validated on save, and the indicator says whether your changes are safe. */
export function ProfileTab(): ReactNode {
  const notifications = useNotifications()
  const [profile, setProfile] = useState<Profile>(INITIAL_PROFILE)
  const [errors, setErrors] = useState<ProfileErrors>({})
  const [status, setStatus] = useState<AutosaveStatus>('idle')
  const [savedAt, setSavedAt] = useState<Date | null>(null)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const set = <K extends keyof Profile>(key: K) => (value: Profile[K]): void => {
    setProfile((old) => ({ ...old, [key]: value }))
    setStatus('dirty')
  }
  const save = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault()
    const found = profileErrors(profile)
    setErrors(found)
    if (Object.keys(found).length > 0) return
    setStatus('saving')
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      setStatus('saved')
      setSavedAt(new Date())
      notifications.show({ title: 'Profile saved', tone: 'success' })
    }, SAVE_DELAY_MS)
  }

  return (
    <form onSubmit={save} noValidate>
      <Card
        title="Profile"
        subtitle="How your team sees you, and how we reach you."
        extra={<Avatar name={profile.name || '?'} size="lg" />}
        footer={
          <Stack direction="row" justify="between" align="center">
            <AutosaveIndicator status={status} savedAt={savedAt} />
            <Button type="submit" loading={status === 'saving'}>Save changes</Button>
          </Stack>
        }
      >
        <ProfileFields profile={profile} errors={errors} set={set} />
      </Card>
    </form>
  )
}

type Setter = <K extends keyof Profile>(key: K) => (value: Profile[K]) => void

interface ProfileFieldsProps {
  readonly profile: Profile
  readonly errors: ProfileErrors
  readonly set: Setter
}

function ProfileFields({ profile, errors, set }: ProfileFieldsProps): ReactNode {
  return (
    <Stack gap="md">
      <Grid min="16rem" gap="md">
        <TextField label="Full name" required value={profile.name} onChange={set('name')} error={errors.name} autoComplete="name" />
        <UsernameField value={profile.username} onChange={set('username')} error={errors.username} />
        <TextField label="Email" type="email" required value={profile.email} onChange={set('email')} error={errors.email} autoComplete="email" />
        <PhoneField label="Phone" required value={profile.phone} onChange={set('phone')} error={errors.phone} initialCountry="SE" />
        <Select label="Job title" options={JOB_TITLES} value={profile.jobTitle} onChange={(key) => set('jobTitle')(key ?? '')} />
        <Select label="Time zone" options={TIME_ZONES} value={profile.timeZone} onChange={(key) => set('timeZone')(key ?? '')} searchable />
        <PasswordField
          label="New password"
          hint="Leave it empty to keep your current password."
          newPassword
          showStrength
          value={profile.password}
          onChange={set('password')}
          error={errors.password}
        />
      </Grid>
      <Switch selected={profile.publicProfile} onChange={set('publicProfile')} description="Customers see your name and photo on replies.">
        Public profile
      </Switch>
    </Stack>
  )
}
