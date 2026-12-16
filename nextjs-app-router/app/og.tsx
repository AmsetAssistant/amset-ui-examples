import { ImageResponse } from 'next/og'

import { SITE_NAME } from './seo'

/*
 * The picture that shows up when a page is shared on LinkedIn, WhatsApp, Slack or X.
 * Next renders it at build time (or on first request for dynamic routes) and links
 * it from the page's <head> on its own: no image file to keep up to date. The
 * colours are written out because this runs outside the browser, where the
 * library's CSS variables do not exist.
 */

export const OG_SIZE = { width: 1200, height: 630 } as const
export const OG_CONTENT_TYPE = 'image/png'

const BACKGROUND = '#0f172a'
const ACCENT = '#f5b942'
const INK = '#f8fafc'
const MUTED = '#cbd5e1'

interface OgCard {
  readonly eyebrow: string
  readonly title: string
  readonly detail: string
}

export function ogImage({ eyebrow, title, detail }: OgCard): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: BACKGROUND,
          color: INK,
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', fontSize: 30, color: ACCENT }}>{eyebrow}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ display: 'flex', fontSize: 72, fontWeight: 700, lineHeight: 1.1 }}>{title}</div>
          <div style={{ display: 'flex', fontSize: 32, color: MUTED }}>{detail}</div>
        </div>
        <div style={{ display: 'flex', fontSize: 28, color: MUTED }}>{SITE_NAME}</div>
      </div>
    ),
    OG_SIZE,
  )
}
