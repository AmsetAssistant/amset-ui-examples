import type { MetadataRoute } from 'next'
import { robotsRules } from '@amset-ui/react/seo'

import { SITE_URL } from './seo'

/** Served as /robots.txt. The sitemap address is added for you. The customers screen is private. */
export default function robots(): MetadataRoute.Robots {
  return robotsRules({ siteUrl: SITE_URL, disallow: ['/customers'] })
}
