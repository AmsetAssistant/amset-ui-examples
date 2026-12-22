import { type ReactNode } from 'react'

import { Button } from '@/components/ui/button'
import { Field, FieldLabel, FieldLegend, FieldSet } from '@/components/ui/field'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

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
import { SelectField } from './SelectField.js'
import { TextField } from './TextField.js'

interface Props {
  readonly admin: SettingsAdmin
}

interface ToggleProps {
  readonly id: string
  readonly label: string
  readonly checked: boolean
  readonly onChange: (checked: boolean) => void
}

const PROFILE = 'profile'
const NOTIFICATIONS = 'notifications'
const APPEARANCE = 'appearance'
const LANGUAGE_ITEMS = LANGUAGE_OPTIONS.map((option) => ({ value: option.value, label: option.label }))
const THEME_ITEMS = THEME_OPTIONS.map((option) => ({ value: option.value, label: option.label }))

function ProfilePanel({ admin }: Props): ReactNode {
  const { settings, setField } = admin
  return (
    <div className="admin-settings">
      <TextField id="settings-name" label={ADMIN_TEXT.name} value={settings.name}
        onChange={(value) => { setField('name', value) }} />
      <TextField id="settings-email" label={ADMIN_TEXT.email} type="email" value={settings.email}
        onChange={(value) => { setField('email', value) }} />
      <SelectField id="settings-language" label={ADMIN_TEXT.language} items={LANGUAGE_ITEMS} value={settings.language}
        onChange={(value) => { if (isLanguage(value)) setField('language', value) }} />
    </div>
  )
}

function Toggle({ id, label, checked, onChange }: ToggleProps): ReactNode {
  return (
    <Field orientation="horizontal">
      <Switch id={id} checked={checked} onCheckedChange={onChange} />
      <FieldLabel htmlFor={id} className="font-normal">{label}</FieldLabel>
    </Field>
  )
}

function NotificationsPanel({ admin }: Props): ReactNode {
  const { settings, setField } = admin
  return (
    <div className="admin-settings">
      <Toggle id="settings-email-alerts" label={ADMIN_TEXT.emailAlerts} checked={settings.emailAlerts}
        onChange={(checked) => { setField('emailAlerts', checked) }} />
      <Toggle id="settings-weekly-summary" label={ADMIN_TEXT.weeklySummary} checked={settings.weeklySummary}
        onChange={(checked) => { setField('weeklySummary', checked) }} />
      <Toggle id="settings-new-orders" label={ADMIN_TEXT.newOrderAlerts} checked={settings.newOrderAlerts}
        onChange={(checked) => { setField('newOrderAlerts', checked) }} />
    </div>
  )
}

function AppearancePanel({ admin }: Props): ReactNode {
  const { settings, setField } = admin
  return (
    <div className="admin-settings">
      <FieldSet>
        <FieldLegend variant="label">{ADMIN_TEXT.density}</FieldLegend>
        <RadioGroup value={settings.density}
          onValueChange={(value) => { if (typeof value === 'string' && isDensity(value)) setField('density', value) }}>
          {DENSITY_OPTIONS.map((option) => (
            <Field key={option.value} orientation="horizontal">
              <RadioGroupItem id={`settings-density-${option.value}`} value={option.value} />
              <FieldLabel htmlFor={`settings-density-${option.value}`} className="font-normal">{option.label}</FieldLabel>
            </Field>
          ))}
        </RadioGroup>
      </FieldSet>
      <SelectField id="settings-theme" label={ADMIN_TEXT.theme} items={THEME_ITEMS} value={settings.theme}
        onChange={(value) => { if (isTheme(value)) setField('theme', value) }} />
    </div>
  )
}

export function Settings({ admin }: Props): ReactNode {
  return (
    <div className="admin-page">
      <h1 className="text-2xl font-semibold">{ADMIN_TEXT.settings}</h1>
      <Tabs defaultValue={PROFILE}>
        <TabsList aria-label={ADMIN_TEXT.settingsSections}>
          <TabsTrigger value={PROFILE}>{ADMIN_TEXT.profileTab}</TabsTrigger>
          <TabsTrigger value={NOTIFICATIONS}>{ADMIN_TEXT.notificationsTab}</TabsTrigger>
          <TabsTrigger value={APPEARANCE}>{ADMIN_TEXT.appearanceTab}</TabsTrigger>
        </TabsList>
        <TabsContent value={PROFILE}><ProfilePanel admin={admin} /></TabsContent>
        <TabsContent value={NOTIFICATIONS}><NotificationsPanel admin={admin} /></TabsContent>
        <TabsContent value={APPEARANCE}><AppearancePanel admin={admin} /></TabsContent>
      </Tabs>
      <div className="admin-actions">
        <Button onClick={admin.save}>{ADMIN_TEXT.saveSettings}</Button>
      </div>
    </div>
  )
}
