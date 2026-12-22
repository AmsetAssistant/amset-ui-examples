import { type ReactNode } from 'react'
import {
  Alert,
  Amount,
  Button,
  Card,
  CodeBlock,
  ColorPicker,
  DENSITIES,
  FormattedDate,
  FormattedNumber,
  Grid,
  LocalePicker,
  PageHeader,
  Progress,
  RADII,
  SegmentedGroup,
  Stack,
  Switch,
  Tag,
  Text,
  TextField,
  ThemeButton,
  ThemeScope,
  type Theme,
} from '@amset-ui/react'
import { DEFAULT_PREFERENCES, updatePreferences, usePreferences, type GalleryLocale, type Preferences } from '../preferences'

const LOCALES: readonly GalleryLocale[] = ['en-US', 'es-ES', 'fr-FR', 'de-DE']
const BRAND_SAMPLES = ['#2563EB', '#7C3AED', '#DB2777', '#EA580C', '#16A34A', '#0F766E']
const SAMPLE_DATE = '2026-12-15'
const SAMPLE_PRICE = 1249.5
const SAMPLE_COUNT = 1234567.891
const SAMPLE_PROGRESS = 64

function pick<T extends string>(options: readonly T[], key: string): T | undefined {
  return options.find((option) => option === key)
}

function capitalize(word: string): string {
  return word.charAt(0).toUpperCase() + word.slice(1)
}

/** The code a developer would write to get exactly what is on screen. */
function providerCode(preferences: Preferences): string {
  return [
    '<AmsetProvider',
    `  locale="${preferences.locale}"`,
    `  density="${preferences.density}"`,
    `  radius="${preferences.radius}"`,
    `  themeConfig={{ palette: { brand: '${preferences.brand}' } }}`,
    '>',
    '  <App />',
    '</AmsetProvider>',
  ].join('\n')
}

function Controls({ preferences }: { readonly preferences: Preferences }): ReactNode {
  const setLocale = (key: string): void => updatePreferences({ locale: pick(LOCALES, key) ?? DEFAULT_PREFERENCES.locale })
  const setDensity = (key: string): void => updatePreferences({ density: pick(DENSITIES, key) ?? DEFAULT_PREFERENCES.density })
  const setRadius = (key: string): void => updatePreferences({ radius: pick(RADII, key) ?? DEFAULT_PREFERENCES.radius })

  return (
    <Card title="Your theme" extra={<ThemeButton />}>
      <Stack gap="md">
        <ColorPicker label="Brand colour" value={preferences.brand} onChange={(brand) => updatePreferences({ brand })} samples={BRAND_SAMPLES} />
        <SegmentedGroup
          label="Density"
          visibleLabel
          fullWidth
          value={preferences.density}
          onChange={setDensity}
          options={DENSITIES.map((key) => ({ key, label: capitalize(key) }))}
        />
        <SegmentedGroup
          label="Corners"
          visibleLabel
          fullWidth
          value={preferences.radius}
          onChange={setRadius}
          options={RADII.map((key) => ({ key, label: key === 'none' ? 'Square' : key.toUpperCase() }))}
        />
        <LocalePicker
          locales={LOCALES.map((key) => ({ key }))}
          locale={preferences.locale}
          onLocaleChange={setLocale}
          withFlags
          localeLabel="Language and formats"
        />
        <Button variant="ghost" onPress={() => updatePreferences(DEFAULT_PREFERENCES)}>
          Reset to defaults
        </Button>
      </Stack>
    </Card>
  )
}

function Preview(): ReactNode {
  return (
    <Card title="Preview" subtitle="Real components, repainted as you change the controls.">
      <Stack gap="md">
        <Stack direction="row" gap="sm" wrap>
          <Button>Save changes</Button>
          <Button variant="outline">Preview</Button>
          <Button variant="ghost">Cancel</Button>
        </Stack>
        <TextField label="Workspace name" defaultValue="Northwind Studio" hint="Shown to your team and in invoices." />
        <Switch defaultSelected description="Send a weekly summary every Monday.">
          Email digest
        </Switch>
        <Stack direction="row" gap="sm">
          <Tag tone="success" variant="soft">
            Paid
          </Tag>
          <Tag tone="warning" variant="soft">
            Due soon
          </Tag>
          <Tag tone="error" variant="soft">
            Overdue
          </Tag>
        </Stack>
        <Progress label="Storage used" value={SAMPLE_PROGRESS} withPercent />
        <Alert tone="info" variant="soft" title="Formats follow the language">
          <Text>
            <FormattedDate value={SAMPLE_DATE} options={{ dateStyle: 'full' }} /> · <FormattedNumber value={SAMPLE_COUNT} /> ·{' '}
            <Amount quantity={SAMPLE_PRICE} currency="EUR" />
          </Text>
        </Alert>
      </Stack>
    </Card>
  )
}

const SCOPED_THEMES: readonly Theme[] = ['light', 'dark']

/** The same few pieces painted in both themes at once, whatever the rest of the page uses. */
function ScopedThemes(): ReactNode {
  return (
    <Card title="One part of the page in its own theme" subtitle="ThemeScope paints what it wraps in light or dark, without touching the rest of the page.">
      <Grid min="16rem" gap="md">
        {SCOPED_THEMES.map((theme) => (
          <ThemeScope key={theme} theme={theme} surface={false}>
            <Card title={capitalize(theme)}>
              <Stack gap="sm">
                <Stack direction="row" gap="sm" wrap>
                  <Button size="sm">Save</Button>
                  <Button size="sm" variant="outline">
                    Cancel
                  </Button>
                </Stack>
                <Stack direction="row" gap="sm">
                  <Tag tone="success" variant="soft">
                    Paid
                  </Tag>
                  <Tag tone="warning" variant="soft">
                    Due soon
                  </Tag>
                </Stack>
              </Stack>
            </Card>
          </ThemeScope>
        ))}
      </Grid>
    </Card>
  )
}

export default function ThemingPage(): ReactNode {
  const preferences = usePreferences()
  return (
    <Stack gap="lg">
      <PageHeader
        title="Theming"
        description="One brand colour, density, corner radius and language for the whole app. Change them here and every screen of the gallery follows."
      />
      <Stack gap="lg">
        <Grid min="22rem" gap="lg">
          <Controls preferences={preferences} />
          <Preview />
        </Grid>
        <ScopedThemes />
        <CodeBlock title="main.tsx" language="tsx" code={providerCode(preferences)} />
      </Stack>
    </Stack>
  )
}
