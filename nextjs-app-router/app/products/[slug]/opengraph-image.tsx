import type { ImageResponse } from 'next/og'

import { CURRENCY, allProducts, productBySlug } from '../../catalog'
import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from '../../og'

interface Props {
  readonly params: Promise<{ readonly slug: string }>
}

export const alt = 'The product name, its price and a one-line summary'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export function generateStaticParams(): { slug: string }[] {
  return allProducts().map((item) => ({ slug: item.slug }))
}

const PRICE = new Intl.NumberFormat('en-US', { style: 'currency', currency: CURRENCY })

/** One share picture per product, built with the rest of the site. */
export default async function Image({ params }: Props): Promise<ImageResponse> {
  const { slug } = await params
  const item = productBySlug(slug)
  if (item === undefined) return ogImage({ eyebrow: 'Products', title: 'Northwind products', detail: 'Lamps, stands and mats.' })
  return ogImage({ eyebrow: PRICE.format(item.price), title: item.name, detail: item.summary })
}
