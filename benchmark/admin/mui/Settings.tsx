import { useState, type ReactNode } from 'react'
import { Box, Button, Tab, Tabs } from '@mui/material'

import { type SettingsAdmin } from '../shared/state.js'
import { ADMIN_TEXT } from '../shared/text.js'
import { PageTitle } from './PageTitle.js'
import { AppearancePanel, NotificationsPanel, ProfilePanel } from './SettingsPanels.js'

interface Props {
  readonly admin: SettingsAdmin
}

interface PanelProps {
  readonly name: string
  readonly selected: string
  readonly children: ReactNode
}

const SECTIONS = [
  { key: 'profile', label: ADMIN_TEXT.profileTab },
  { key: 'notifications', label: ADMIN_TEXT.notificationsTab },
  { key: 'appearance', label: ADMIN_TEXT.appearanceTab },
] as const

function tabId(key: string): string {
  return `settings-tab-${key}`
}

function panelId(key: string): string {
  return `settings-panel-${key}`
}

/** The tab panel of the Tabs documentation: every panel is in the page and only the selected one shows its content. */
function TabPanel({ name, selected, children }: PanelProps): ReactNode {
  return (
    <div role="tabpanel" hidden={name !== selected} id={panelId(name)} aria-labelledby={tabId(name)}>
      {name === selected ? children : null}
    </div>
  )
}

export function Settings({ admin }: Props): ReactNode {
  const [selected, setSelected] = useState<string>(SECTIONS[0].key)

  return (
    <div className="admin-page">
      <PageTitle title={ADMIN_TEXT.settings} />
      <div>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={selected} aria-label={ADMIN_TEXT.settingsSections}
            onChange={(_, value: string) => { setSelected(value) }}>
            {SECTIONS.map((section) => (
              <Tab key={section.key} value={section.key} label={section.label} id={tabId(section.key)}
                aria-controls={panelId(section.key)} />
            ))}
          </Tabs>
        </Box>
        <TabPanel name="profile" selected={selected}><ProfilePanel admin={admin} /></TabPanel>
        <TabPanel name="notifications" selected={selected}><NotificationsPanel admin={admin} /></TabPanel>
        <TabPanel name="appearance" selected={selected}><AppearancePanel admin={admin} /></TabPanel>
      </div>
      <div className="admin-actions">
        <Button variant="contained" onClick={admin.save}>{ADMIN_TEXT.saveSettings}</Button>
      </div>
    </div>
  )
}
