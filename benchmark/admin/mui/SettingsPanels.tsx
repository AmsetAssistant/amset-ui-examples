import { type ReactNode } from 'react'
import {
  FormControl,
  FormControlLabel,
  FormGroup,
  FormLabel,
  MenuItem,
  Radio,
  RadioGroup,
  Switch,
  TextField,
} from '@mui/material'

import { type Settings, type SettingsAdmin } from '../shared/state.js'
import {
  ADMIN_TEXT,
  DENSITY_OPTIONS,
  LANGUAGE_OPTIONS,
  THEME_OPTIONS,
  isDensity,
  isLanguage,
  isTheme,
} from '../shared/text.js'

interface Props {
  readonly admin: SettingsAdmin
}

type SwitchField = 'emailAlerts' | 'weeklySummary' | 'newOrderAlerts'

const DENSITY_LABEL_ID = 'density-label'
const SWITCHES: readonly { readonly field: SwitchField; readonly label: string }[] = [
  { field: 'emailAlerts', label: ADMIN_TEXT.emailAlerts },
  { field: 'weeklySummary', label: ADMIN_TEXT.weeklySummary },
  { field: 'newOrderAlerts', label: ADMIN_TEXT.newOrderAlerts },
]

export function ProfilePanel({ admin }: Props): ReactNode {
  const { settings, setField } = admin
  return (
    <div className="admin-settings">
      <TextField label={ADMIN_TEXT.name} value={settings.name}
        onChange={(event) => { setField('name', event.target.value) }} />
      <TextField label={ADMIN_TEXT.email} type="email" value={settings.email}
        onChange={(event) => { setField('email', event.target.value) }} />
      <TextField select label={ADMIN_TEXT.language} value={settings.language}
        onChange={(event) => { if (isLanguage(event.target.value)) setField('language', event.target.value) }}>
        {LANGUAGE_OPTIONS.map((option) => <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>)}
      </TextField>
    </div>
  )
}

export function NotificationsPanel({ admin }: Props): ReactNode {
  const settings: Settings = admin.settings
  return (
    <FormGroup className="admin-settings">
      {SWITCHES.map(({ field, label }) => (
        <FormControlLabel key={field} label={label}
          control={<Switch checked={settings[field]} onChange={(_, checked) => { admin.setField(field, checked) }} />} />
      ))}
    </FormGroup>
  )
}

export function AppearancePanel({ admin }: Props): ReactNode {
  const { settings, setField } = admin
  return (
    <div className="admin-settings">
      <FormControl>
        <FormLabel id={DENSITY_LABEL_ID}>{ADMIN_TEXT.density}</FormLabel>
        <RadioGroup aria-labelledby={DENSITY_LABEL_ID} value={settings.density}
          onChange={(_, value) => { if (isDensity(value)) setField('density', value) }}>
          {DENSITY_OPTIONS.map((option) => (
            <FormControlLabel key={option.value} value={option.value} control={<Radio />} label={option.label} />
          ))}
        </RadioGroup>
      </FormControl>
      <TextField select label={ADMIN_TEXT.theme} value={settings.theme}
        onChange={(event) => { if (isTheme(event.target.value)) setField('theme', event.target.value) }}>
        {THEME_OPTIONS.map((option) => <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>)}
      </TextField>
    </div>
  )
}
