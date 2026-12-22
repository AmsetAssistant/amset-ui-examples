import { Breadcrumbs, Grid, PageHeader, ProductCard, Stack } from '@amset-ui/react'
import { JsonLd, breadcrumbList, jsonLdGraph, webPage } from '@amset-ui/react/seo'
import type { ReactNode } from 'react'

import { CURRENCY, allProducts, productPath, productPhoto } from '../catalog'
import { SITE_URL, pageSeo, siteImage } from '../seo'

const PATH = '/products'
const TITLE = 'Products'
const DESCRIPTION = 'Every Northwind product for the desk: lamps, monitor stands and desk mats, with prices and reviews.'
const CRUMBS = [
  { label: 'Home', href: '/' },
  { label: TITLE, href: PATH },
] as const

export const metadata = pageSeo({ title: TITLE, description: DESCRIPTION, path: PATH, image: siteImage() })

const STRUCTURED_DATA = jsonLdGraph(
  webPage({ siteUrl: SITE_URL, path: PATH, name: TITLE, description: DESCRIPTION, breadcrumbs: CRUMBS }),
  breadcrumbList(SITE_URL, CRUMBS),
)

/** A static listing: built once, served as plain HTML with real links to every product. */
export default function ProductsPage(): ReactNode {
  return (
    <Stack gap="lg">
      <JsonLd data={STRUCTURED_DATA} />
      <Breadcrumbs crumbs={CRUMBS.map((crumb) => ({ key: crumb.href, label: crumb.label, href: crumb.href }))} />
      <PageHeader title={TITLE} description={DESCRIPTION} />
      <Grid autoFit min="16rem" gap="lg">
        {allProducts().map((item) => (
          <ProductCard
            key={item.slug}
            name={item.name}
            href={productPath(item)}
            price={item.price}
            {...(item.priceBefore === undefined ? {} : { priceBefore: item.priceBefore })}
            currency={CURRENCY}
            photo={productPhoto(item)}
            photoText={item.summary}
            rating={item.rating}
            reviewCount={item.reviews}
            detail={item.summary}
            {...(item.availability === 'PreOrder' ? { badge: 'Pre-order' } : {})}
          />
        ))}
      </Grid>
    </Stack>
  )
}
