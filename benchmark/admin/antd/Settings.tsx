import { type ReactNode } from 'react'
import { Button, Tabs } from 'antd'

import { type SettingsAdmin } from '../shared/state.js'
import { ADMIN_TEXT } from '../shared/text.js'
import { PageTitle } from './PageTitle.js'
import { AppearancePanel, NotificationsPanel, ProfilePanel } from './SettingsPanels.js'

interface Props {
  readonly admin: SettingsAdmin
}

export function Settings({ admin }: Props): ReactNode {
  const sections = [
    { key: 'profile', label: ADMIN_TEXT.profileTab, children: <ProfilePanel admin={admin} /> },
    { key: 'notifications', label: ADMIN_TEXT.notificationsTab, children: <NotificationsPanel admin={admin} /> },
    { key: 'appearance', label: ADMIN_TEXT.appearanceTab, children: <AppearancePanel admin={admin} /> },
  ]

  return (
    <div className="admin-page">
      <PageTitle title={ADMIN_TEXT.settings} />
      <Tabs items={sections} />
      <div className="admin-actions">
        <Button type="primary" onClick={admin.save}>{ADMIN_TEXT.saveSettings}</Button>
      </div>
    </div>
  )
}
