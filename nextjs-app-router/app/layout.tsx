import { AmsetProvider, INITIAL_THEME_SCRIPT } from '@amset-ui/react'
import { NextRouterProvider } from '@amset-ui/react/next'
import { JsonLd, jsonLdGraph } from '@amset-ui/react/seo'
import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'

import { AppFrame } from './AppFrame'
import { SITE_DESCRIPTION, SITE_NAME, SITE_ORGANIZATION, SITE_URL, SITE_WEBSITE } from './seo'
import './globals.css'

/*
 * What every page inherits. `metadataBase` turns the relative addresses of the
 * generated images (opengraph-image, icon) into absolute ones, which is what
 * social networks need. There is no title template here: `pageSeo` already
 * applies it, and a second one would repeat the site name.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
}

/** The browser bar takes the colour of the theme in use. */
export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#111418' },
  ],
}

const SITE_GRAPH = jsonLdGraph(SITE_ORGANIZATION, SITE_WEBSITE)

interface Props {
  readonly children: ReactNode
}

/*
 * The saved theme is applied in <head>, BEFORE the first paint: without the script,
 * someone who picked dark would see a light flash on every load.
 * `suppressHydrationWarning` covers the `data-theme` the script sets on <html>
 * before React hydrates. Without a provider the library speaks English (en-US);
 * the locale is still set explicitly.
 */
export default function RootLayout({ children }: Props): ReactNode {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: INITIAL_THEME_SCRIPT }} />
      </head>
      <body className="amset-canvas">
        <JsonLd data={SITE_GRAPH} />
        <AmsetProvider locale="en-US">
          <NextRouterProvider>
            <AppFrame>{children}</AppFrame>
          </NextRouterProvider>
        </AmsetProvider>
      </body>
    </html>
  )
}
