import { AmsetProvider } from '@amset-ui/react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { App } from './App'
import './index.css'

const root = document.getElementById('root')
if (root === null) throw new Error('index.html has no #root element')

// Without a provider the library speaks English (en-US); set the locale you need.
createRoot(root).render(
  <StrictMode>
    <AmsetProvider locale="en-US">
      <App />
    </AmsetProvider>
  </StrictMode>,
)
