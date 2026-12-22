import { organization, siteSeo, webSite, type SeoImage } from '@amset-ui/react/seo'

/*
 * One place for what every page shares: the public address, the site name and the
 * title template. Each page then calls `pageSeo` with only its own title,
 * description and path, and gets back the object Next's Metadata API expects
 * (canonical URL, Open Graph, X card, robots...). `pageSeo` throws at build time
 * if a page has no description or a path that is not a path, so a broken page
 * never reaches production.
 */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://example.com'
export const SITE_NAME = 'Northwind Store'
export const SITE_DESCRIPTION = 'Desk lamps, stands and mats for people who work at a desk all day.'
export const TITLE_TEMPLATE = `%s · ${SITE_NAME}`

export const pageSeo = siteSeo({
  siteUrl: SITE_URL,
  siteName: SITE_NAME,
  titleTemplate: TITLE_TEMPLATE,
  locale: 'en_US',
})

/**
 * The share picture of a page: the `opengraph-image.tsx` of its route, or the
 * site's one. Passing it to `pageSeo` also turns the X card into the large one.
 */
export function shareImage(route: string, alt: string): SeoImage {
  const base = route === '/' ? '' : route
  return { url: `${base}/opengraph-image`, alt, width: 1200, height: 630 }
}

const SITE_IMAGE = shareImage('/', `${SITE_NAME}: ${SITE_DESCRIPTION}`)

/** For pages without a picture of their own. */
export function siteImage(): SeoImage {
  return SITE_IMAGE
}

/** Who publishes the site and the site itself: the root layout adds both to every page. */
export const SITE_ORGANIZATION = organization({
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/icon`,
  sameAs: ['https://www.linkedin.com/company/example'],
})

export const SITE_WEBSITE = webSite({
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: 'en',
})
