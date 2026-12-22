import { AmsetProvider } from '@amset-ui/react'
import { StrictMode, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'

import { App } from './App'
import { usePreferences } from './preferences'
import './index.css'

const root = document.getElementById('root')
if (root === null) throw new Error('index.html has no #root element')

/** The provider reads the gallery preferences, so the Theming page can change them live. */
function Root(): ReactNode {
  const { locale, density, radius, brand } = usePreferences()
  return (
    <AmsetProvider locale={locale} density={density} radius={radius} themeConfig={{ palette: { brand } }}>
      <App />
    </AmsetProvider>
  )
}

createRoot(root).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
