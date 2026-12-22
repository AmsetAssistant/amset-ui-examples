import { Amount, Breadcrumbs, Button, Card, Grid, PageHeader, Rating, Stack, Tag, Text, Thumbnail } from '@amset-ui/react'
import { JsonLd, breadcrumbList, jsonLdGraph, product } from '@amset-ui/react/seo'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'

import { CURRENCY, allProducts, productBySlug, productPath, productPhoto, type Product } from '../../catalog'
import { SITE_URL, pageSeo, shareImage } from '../../seo'

interface Props {
  readonly params: Promise<{ readonly slug: string }>
}

/** Every product page is built at build time; any other slug is a 404, not a server render. */
export const dynamicParams = false

export function generateStaticParams(): { slug: string }[] {
  return allProducts().map((item) => ({ slug: item.slug }))
}

async function productFor(params: Props['params']): Promise<Product> {
  const { slug } = await params
  const found = productBySlug(slug)
  if (found === undefined) notFound()
  return found
}

/** The share picture is drawn by opengraph-image.tsx next to this file. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = await productFor(params)
  const path = productPath(item)
  return pageSeo({
    title: item.name,
    description: item.description,
    path,
    image: shareImage(path, `${item.name}: ${item.summary}`),
    modifiedTime: item.updated,
  })
}

function structuredData(item: Product): ReturnType<typeof jsonLdGraph> {
  const path = productPath(item)
  return jsonLdGraph(
    product({
      siteUrl: SITE_URL,
      path,
      name: item.name,
      description: item.description,
      images: [`${SITE_URL}${path}/opengraph-image`],
      sku: item.sku,
      brand: 'Northwind',
      offer: { price: item.price, currency: CURRENCY, availability: item.availability },
      rating: { value: item.rating, count: item.reviews },
    }),
    breadcrumbList(SITE_URL, [
      { label: 'Home', href: '/' },
      { label: 'Products', href: '/products' },
      { label: item.name, href: path },
    ]),
  )
}

/** A Server Component: the metadata and the JSON-LD are in the HTML before any JavaScript runs. */
export default async function ProductPage({ params }: Props): Promise<ReactNode> {
  const item = await productFor(params)
  const preorder = item.availability === 'PreOrder'
  return (
    <Stack gap="lg">
      <JsonLd data={structuredData(item)} />
      <Breadcrumbs
        crumbs={[
          { key: 'home', label: 'Home', href: '/' },
          { key: 'products', label: 'Products', href: '/products' },
          { key: item.slug, label: item.name },
        ]}
      />
      <PageHeader title={item.name} description="Open the page source to see the meta tags and the JSON-LD for this product." />
      <Grid autoFit min="18rem" gap="lg">
        <Thumbnail src={productPhoto(item)} alt={item.summary} ratio="1:1" width="100%" />
        <Card title={<Amount quantity={item.price} currency={CURRENCY} size="lg" {...(item.priceBefore === undefined ? {} : { before: item.priceBefore })} />}>
          <Stack gap="md">
            <Rating value={item.rating} precision={0.5} readOnly hiddenLabel showValue label={`${item.rating} out of 5 from ${item.reviews} reviews`} count={item.reviews} />
            <Text>{item.description}</Text>
            <Stack direction="row" gap="sm" wrap>
              <Tag tone={preorder ? 'warning' : 'success'}>{preorder ? 'Pre-order: ships in January' : 'In stock'}</Tag>
              <Tag>SKU {item.sku}</Tag>
            </Stack>
            <Button variant="solid">{preorder ? 'Pre-order' : 'Add to cart'}</Button>
          </Stack>
        </Card>
      </Grid>
    </Stack>
  )
}
