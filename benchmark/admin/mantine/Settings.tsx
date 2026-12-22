import { type ReactNode } from 'react'
import { Button, Group, Radio, Select, Switch, Tabs, TextInput, Title } from '@mantine/core'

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

const PROFILE = 'profile'
const NOTIFICATIONS = 'notifications'
const APPEARANCE = 'appearance'
const LANGUAGE_DATA = LANGUAGE_OPTIONS.map((option) => ({ value: option.value, label: option.label }))
const THEME_DATA = THEME_OPTIONS.map((option) => ({ value: option.value, label: option.label }))

function ProfilePanel({ admin }: Props): ReactNode {
  const { settings, setField } = admin
  return (
    <div className="admin-settings">
      <TextInput label={ADMIN_TEXT.name} value={settings.name}
        onChange={(event) => { setField('name', event.currentTarget.value) }} />
      <TextInput label={ADMIN_TEXT.email} type="email" value={settings.email}
        onChange={(event) => { setField('email', event.currentTarget.value) }} />
      <Select label={ADMIN_TEXT.language} data={LANGUAGE_DATA} value={settings.language} allowDeselect={false}
        onChange={(value) => { if (isLanguage(value)) setField('language', value) }} />
    </div>
  )
}

function NotificationsPanel({ admin }: Props): ReactNode {
  const { settings, setField } = admin
  return (
    <div className="admin-settings">
      <Switch label={ADMIN_TEXT.emailAlerts} checked={settings.emailAlerts}
        onChange={(event) => { setField('emailAlerts', event.currentTarget.checked) }} />
      <Switch label={ADMIN_TEXT.weeklySummary} checked={settings.weeklySummary}
        onChange={(event) => { setField('weeklySummary', event.currentTarget.checked) }} />
      <Switch label={ADMIN_TEXT.newOrderAlerts} checked={settings.newOrderAlerts}
        onChange={(event) => { setField('newOrderAlerts', event.currentTarget.checked) }} />
    </div>
  )
}

function AppearancePanel({ admin }: Props): ReactNode {
  const { settings, setField } = admin
  return (
    <div className="admin-settings">
      <Radio.Group label={ADMIN_TEXT.density} value={settings.density}
        onChange={(value) => { if (isDensity(value)) setField('density', value) }}>
        <Group mt="xs">
          {DENSITY_OPTIONS.map((option) => <Radio key={option.value} value={option.value} label={option.label} />)}
        </Group>
      </Radio.Group>
      <Select label={ADMIN_TEXT.theme} data={THEME_DATA} value={settings.theme} allowDeselect={false}
        onChange={(value) => { if (isTheme(value)) setField('theme', value) }} />
    </div>
  )
}

export function Settings({ admin }: Props): ReactNode {
  return (
    <div className="admin-page">
      <Title order={1}>{ADMIN_TEXT.settings}</Title>
      <Tabs defaultValue={PROFILE}>
        <Tabs.List aria-label={ADMIN_TEXT.settingsSections}>
          <Tabs.Tab value={PROFILE}>{ADMIN_TEXT.profileTab}</Tabs.Tab>
          <Tabs.Tab value={NOTIFICATIONS}>{ADMIN_TEXT.notificationsTab}</Tabs.Tab>
          <Tabs.Tab value={APPEARANCE}>{ADMIN_TEXT.appearanceTab}</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value={PROFILE}><ProfilePanel admin={admin} /></Tabs.Panel>
        <Tabs.Panel value={NOTIFICATIONS}><NotificationsPanel admin={admin} /></Tabs.Panel>
        <Tabs.Panel value={APPEARANCE}><AppearancePanel admin={admin} /></Tabs.Panel>
      </Tabs>
      <div className="admin-actions">
        <Button onClick={admin.save}>{ADMIN_TEXT.saveSettings}</Button>
      </div>
    </div>
  )
}
