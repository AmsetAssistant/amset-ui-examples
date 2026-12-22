import { type ReactNode } from 'react'
import { Form, Input, Radio, Select, Switch } from 'antd'

import { type Settings, type SettingsAdmin } from '../shared/state.js'
import {
  ADMIN_TEXT,
  DENSITY_OPTIONS,
  LANGUAGE_OPTIONS,
  THEME_OPTIONS,
  isDensity,
  type Language,
  type Theme,
} from '../shared/text.js'
import { Field } from './fields.js'

interface Props {
  readonly admin: SettingsAdmin
}

type SwitchField = 'emailAlerts' | 'weeklySummary' | 'newOrderAlerts'

const DENSITY_LABEL_ID = 'settings-density-label'
const IDS = { name: 'settings-name', email: 'settings-email', language: 'settings-language', theme: 'settings-theme' } as const
const SWITCHES: readonly { readonly field: SwitchField; readonly label: string }[] = [
  { field: 'emailAlerts', label: ADMIN_TEXT.emailAlerts },
  { field: 'weeklySummary', label: ADMIN_TEXT.weeklySummary },
  { field: 'newOrderAlerts', label: ADMIN_TEXT.newOrderAlerts },
]

export function ProfilePanel({ admin }: Props): ReactNode {
  const { settings, setField } = admin
  return (
    <Form layout="vertical" component={false}>
      <div className="admin-settings">
        <Field id={IDS.name} label={ADMIN_TEXT.name} inline>
          <Input id={IDS.name} value={settings.name} onChange={(event) => { setField('name', event.target.value) }} />
        </Field>
        <Field id={IDS.email} label={ADMIN_TEXT.email} inline>
          <Input id={IDS.email} type="email" value={settings.email}
            onChange={(event) => { setField('email', event.target.value) }} />
        </Field>
        <Field id={IDS.language} label={ADMIN_TEXT.language} inline>
          <Select<Language> id={IDS.language} options={[...LANGUAGE_OPTIONS]} value={settings.language}
            onChange={(value) => { setField('language', value) }} />
        </Field>
      </div>
    </Form>
  )
}

export function NotificationsPanel({ admin }: Props): ReactNode {
  const settings: Settings = admin.settings
  return (
    <Form layout="vertical" component={false}>
      <div className="admin-settings">
        {SWITCHES.map(({ field, label }) => (
          <Field key={field} id={`settings-${field}`} label={label} inline>
            <Switch id={`settings-${field}`} checked={settings[field]}
              onChange={(checked) => { admin.setField(field, checked) }} />
          </Field>
        ))}
      </div>
    </Form>
  )
}

export function AppearancePanel({ admin }: Props): ReactNode {
  const { settings, setField } = admin

  function chooseDensity(value: unknown): void {
    if (typeof value === 'string' && isDensity(value)) setField('density', value)
  }

  return (
    <Form layout="vertical" component={false}>
      <div className="admin-settings">
        <Form.Item label={<span id={DENSITY_LABEL_ID}>{ADMIN_TEXT.density}</span>} style={{ marginBottom: 0 }}>
          <Radio.Group aria-labelledby={DENSITY_LABEL_ID} options={[...DENSITY_OPTIONS]} value={settings.density}
            onChange={(event) => { chooseDensity(event.target.value) }} />
        </Form.Item>
        <Field id={IDS.theme} label={ADMIN_TEXT.theme} inline>
          <Select<Theme> id={IDS.theme} options={[...THEME_OPTIONS]} value={settings.theme}
            onChange={(value) => { setField('theme', value) }} />
        </Field>
      </div>
    </Form>
  )
}
