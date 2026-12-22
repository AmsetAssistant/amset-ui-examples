import { Card, LocalePicker, RadioGroup, RadioOption, SegmentedGroup, Stack, Text } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { CURRENCIES, LOCALES } from '../../data/settings'

const SAMPLE_DATE = '2026-12-15T09:30:00'
const SAMPLE_AMOUNT = 1234.5

const START_PAGES = [
  { key: 'inbox', label: 'Inbox' },
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'orders', label: 'Orders' },
] as const

/** How a date and an amount would look with the chosen language and currency. */
function formatPreview(locale: string, currency: string): string {
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'full' }).format(new Date(SAMPLE_DATE))
  const amount = new Intl.NumberFormat(locale, { style: 'currency', currency }).format(SAMPLE_AMOUNT)
  return `${date} · ${amount}`
}

/**
 * Regional and display preferences. They are only kept in this page's state:
 * the gallery's real language switch is on the Theming screen.
 */
export function PreferencesTab(): ReactNode {
  const [locale, setLocale] = useState('en-GB')
  const [currency, setCurrency] = useState('EUR')
  const [weekStart, setWeekStart] = useState('monday')
  const [startPage, setStartPage] = useState('inbox')

  return (
    <Card title="Preferences" subtitle="Language, formats and where the app opens.">
      <Stack gap="lg">
        <LocalePicker locales={LOCALES} locale={locale} onLocaleChange={setLocale} currencies={CURRENCIES} currency={currency} onCurrencyChange={setCurrency} withFlags />
        <Text ink="secondary">
          Preview: {formatPreview(locale, currency)}
        </Text>
        <RadioGroup label="First day of the week" orientation="horizontal" value={weekStart} onChange={setWeekStart}>
          <RadioOption value="monday">Monday</RadioOption>
          <RadioOption value="sunday">Sunday</RadioOption>
          <RadioOption value="saturday">Saturday</RadioOption>
        </RadioGroup>
        <SegmentedGroup label="Open the app on" visibleLabel options={START_PAGES} value={startPage} onChange={setStartPage} />
      </Stack>
    </Card>
  )
}
