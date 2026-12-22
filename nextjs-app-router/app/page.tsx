import { Card, Code, List, PageHeader, Stack } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { SITE_DESCRIPTION, SITE_NAME, pageSeo, siteImage } from './seo'

/** The home page sets the whole title itself: the template would repeat the site name. */
export const metadata = pageSeo({ title: SITE_NAME, absoluteTitle: true, description: SITE_DESCRIPTION, path: '/', image: siteImage() })

const WHAT_TO_LOOK_AT = [
  {
    key: 'products',
    content: (
      <>
        <Code>/products/[slug]</Code>: pages built at build time with <Code>generateStaticParams</Code>, metadata from{' '}
        <Code>generateMetadata</Code>, product and breadcrumb JSON-LD, and a share picture drawn by{' '}
        <Code>opengraph-image.tsx</Code>.
      </>
    ),
  },
  {
    key: 'blog',
    content: (
      <>
        <Code>/blog/[slug]</Code>: <Code>article</Code> JSON-LD and Open Graph with dates and author. The newsletter form
        validates with a <Code>zod</Code> schema in the browser and again in a Server Action.
      </>
    ),
  },
  {
    key: 'faq',
    content: (
      <>
        <Code>/faq</Code>: <Code>faqPage</Code> JSON-LD matching the answers on the page.
      </>
    ),
  },
  {
    key: 'crawling',
    content: (
      <>
        <Code>/sitemap.xml</Code>, <Code>/robots.txt</Code> and <Code>/manifest.webmanifest</Code> are generated from the same
        data; <Code>/customers</Code> is <Code>noindex</Code> and <Code>/product</Code> redirects with a 308.
      </>
    ),
  },
  {
    key: 'theme',
    content: (
      <>
        Set your brand colour in <Code>amset-ui.config.js</Code> and generate the theme with <Code>npm run theme</Code>.
      </>
    ),
  },
]

/** A Server Component: it sends no JavaScript of its own to the browser. */
export default function HomePage(): ReactNode {
  return (
    <Stack gap="lg">
      <PageHeader title={SITE_NAME} description="An SEO-ready store built with @amset-ui/react and the Next.js App Router. Open any page's source." />
      <Card title="What to look at">
        <List items={WHAT_TO_LOOK_AT} marker="number" label="What to look at" />
      </Card>
    </Stack>
  )
}
