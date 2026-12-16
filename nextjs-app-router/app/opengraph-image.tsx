import type { ImageResponse } from 'next/og'

import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from './og'
import { SITE_DESCRIPTION, SITE_NAME } from './seo'

/** The share picture of every page that does not have its own. */
export const alt = `${SITE_NAME}: ${SITE_DESCRIPTION}`
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image(): ImageResponse {
  return ogImage({ eyebrow: 'northwind.example', title: SITE_NAME, detail: SITE_DESCRIPTION })
}
