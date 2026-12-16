import type { MetadataRoute } from 'next'

import { SITE_DESCRIPTION, SITE_NAME } from './seo'

/** Served as /manifest.webmanifest: lets people install the site as an app. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: 'Northwind',
    description: SITE_DESCRIPTION,
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#0f172a',
    icons: [{ src: '/icon', sizes: '512x512', type: 'image/png' }],
  }
}
