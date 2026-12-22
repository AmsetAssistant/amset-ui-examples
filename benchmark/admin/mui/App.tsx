import { useState, type ReactNode } from 'react'
import { Alert, CssBaseline, Snackbar, ThemeProvider, createTheme, type SnackbarCloseReason } from '@mui/material'
import { esES as coreText } from '@mui/material/locale'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { esES as pickerText } from '@mui/x-date-pickers/locales'
import 'dayjs/locale/es'

import { useRoute, type Route } from '../shared/route.js'
import { useAdmin, type Admin } from '../shared/state.js'
import { Customers } from './Customers.js'
import { Dashboard } from './Dashboard.js'
import { Orders } from './Orders.js'
import { Settings } from './Settings.js'
import { Shell } from './Shell.js'

interface PageProps {
  readonly route: Route
  readonly admin: Admin
}

interface Notice {
  readonly id: number
  readonly text: string
  readonly open: boolean
}

const NO_NOTICE: Notice = { id: 0, text: '', open: false }
const NOTICE_MS = 6000
const AA_CONTRAST = 4.5
const PICKER_TEXT = pickerText.components.MuiLocalizationProvider.defaultProps.localeText

/**
 * The default theme with the Spanish texts of the library (pagination, the close button of an alert) and two changes,
 * both only to pass AA contrast (measured with axe): the white text of the warning and info chips (3.11:1 on
 * #ed6c02) is solved with the contrast threshold that the library documents for AA, and the default avatar (white
 * on #bdbdbd, 1.87:1) gets a darker gray of its own palette. It is listed in the benchmark's caveats.
 */
const THEME = createTheme(
  {
    palette: { contrastThreshold: AA_CONTRAST },
    components: {
      MuiAvatar: { styleOverrides: { colorDefault: ({ theme }) => ({ backgroundColor: theme.palette.grey[700] }) } },
    },
  },
  coreText,
)

function Page({ route, admin }: PageProps): ReactNode {
  if (route === 'orders') return <Orders orders={admin.orders} />
  if (route === 'customers') return <Customers customers={admin.customers} />
  if (route === 'settings') return <Settings admin={admin.settings} />
  return <Dashboard dashboard={admin.dashboard} />
}

function Panel(): ReactNode {
  const [notice, setNotice] = useState<Notice>(NO_NOTICE)
  const admin = useAdmin((text) => {
    setNotice((current) => ({ id: current.id + 1, text, open: true }))
  })
  const route = useRoute()

  function hideNotice(): void {
    setNotice((current) => ({ ...current, open: false }))
  }

  function handleClose(_: unknown, reason: SnackbarCloseReason): void {
    if (reason !== 'clickaway') hideNotice()
  }

  return (
    <Shell route={route} account={admin.account}>
      <Page route={route} admin={admin} />
      <Snackbar key={notice.id} open={notice.open} autoHideDuration={NOTICE_MS} onClose={handleClose}>
        <Alert severity="success" variant="filled" onClose={hideNotice}>{notice.text}</Alert>
      </Snackbar>
    </Shell>
  )
}

export function App(): ReactNode {
  return (
    <ThemeProvider theme={THEME}>
      <CssBaseline />
      <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="es" localeText={PICKER_TEXT}>
        <Panel />
      </LocalizationProvider>
    </ThemeProvider>
  )
}
