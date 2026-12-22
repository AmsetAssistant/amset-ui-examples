import type { MetadataRoute } from 'next'
import { sitemapEntries } from '@amset-ui/react/seo'

import { allPosts, allProducts, postPath, productPath } from './catalog'
import { SITE_URL } from './seo'

const SITE_UPDATED = '2026-12-15'

/**
 * Served as /sitemap.xml and built from the same data as the pages, so a new
 * product is listed the moment it exists. Repeated addresses or a priority
 * outside 0-1 throw at build time.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapEntries(SITE_URL, [
    { path: '/', lastModified: SITE_UPDATED, priority: 1 },
    { path: '/products', lastModified: SITE_UPDATED, changeFrequency: 'weekly', priority: 0.9 },
    ...allProducts().map((item) => ({
      path: productPath(item),
      lastModified: item.updated,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
      images: [`${SITE_URL}${productPath(item)}/opengraph-image`],
    })),
    { path: '/blog', lastModified: SITE_UPDATED, changeFrequency: 'weekly', priority: 0.6 },
    ...allPosts().map((post) => ({ path: postPath(post), lastModified: post.updated, priority: 0.6 })),
    { path: '/faq', lastModified: SITE_UPDATED, priority: 0.4 },
  ])
}
