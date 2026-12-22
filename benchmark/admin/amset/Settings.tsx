import { type ReactNode } from 'react'
import { Button, PageHeader, RadioGroup, RadioOption, Select, Switch, Tabs, TextField, type Tab } from '@amset-ui/react'

import { type SettingsAdmin } from '../shared/state.js'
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

const LANGUAGE_ITEMS = LANGUAGE_OPTIONS.map((option) => ({ key: option.value, label: option.label }))
const THEME_ITEMS = THEME_OPTIONS.map((option) => ({ key: option.value, label: option.label }))

function ProfilePanel({ admin }: Props): ReactNode {
  const { settings, setField } = admin
  return (
    <div className="admin-settings">
      <TextField label={ADMIN_TEXT.name} value={settings.name}
        onChange={(value) => { setField('name', value) }} />
      <TextField label={ADMIN_TEXT.email} value={settings.email}
        onChange={(value) => { setField('email', value) }} />
      <Select label={ADMIN_TEXT.language} options={LANGUAGE_ITEMS} value={settings.language}
        onChange={(key) => { if (isLanguage(key)) setField('language', key) }} />
    </div>
  )
}

function NotificationsPanel({ admin }: Props): ReactNode {
  const { settings, setField } = admin
  return (
    <div className="admin-settings">
      <Switch selected={settings.emailAlerts} onChange={(selected) => { setField('emailAlerts', selected) }}>
        {ADMIN_TEXT.emailAlerts}
      </Switch>
      <Switch selected={settings.weeklySummary} onChange={(selected) => { setField('weeklySummary', selected) }}>
        {ADMIN_TEXT.weeklySummary}
      </Switch>
      <Switch selected={settings.newOrderAlerts} onChange={(selected) => { setField('newOrderAlerts', selected) }}>
        {ADMIN_TEXT.newOrderAlerts}
      </Switch>
    </div>
  )
}

function AppearancePanel({ admin }: Props): ReactNode {
  const { settings, setField } = admin
  return (
    <div className="admin-settings">
      <RadioGroup label={ADMIN_TEXT.density} value={settings.density}
        onChange={(value) => { if (isDensity(value)) setField('density', value) }}>
        {DENSITY_OPTIONS.map((option) => (
          <RadioOption key={option.value} value={option.value}>{option.label}</RadioOption>
        ))}
      </RadioGroup>
      <Select label={ADMIN_TEXT.theme} options={THEME_ITEMS} value={settings.theme}
        onChange={(key) => { if (isTheme(key)) setField('theme', key) }} />
    </div>
  )
}

export function Settings({ admin }: Props): ReactNode {
  const tabs: readonly Tab[] = [
    { key: 'profile', label: ADMIN_TEXT.profileTab, content: <ProfilePanel admin={admin} /> },
    { key: 'notifications', label: ADMIN_TEXT.notificationsTab, content: <NotificationsPanel admin={admin} /> },
    { key: 'appearance', label: ADMIN_TEXT.appearanceTab, content: <AppearancePanel admin={admin} /> },
  ]

  return (
    <div className="admin-page">
      <PageHeader title={ADMIN_TEXT.settings} />
      <Tabs label={ADMIN_TEXT.settingsSections} tabs={tabs} defaultSelectedKey="profile" />
      <div className="admin-actions">
        <Button variant="solid" tone="accent" onPress={admin.save}>{ADMIN_TEXT.saveSettings}</Button>
      </div>
    </div>
  )
}
