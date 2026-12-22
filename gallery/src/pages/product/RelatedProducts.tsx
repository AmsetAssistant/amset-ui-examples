import { Carousel, ProductCard } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { CURRENCY, RELATED } from '../../data/products'

/** Viewport widths (px) where the carousel shows more cards at once. */
const BREAKPOINTS = { 640: { perView: 2 }, 960: { perView: 3 }, 1200: { perView: 4 } } as const

/** "You may also like": product cards in a carousel. The links stay on this page. */
export function RelatedProducts(): ReactNode {
  const slides = RELATED.map((product) => ({
    key: product.key,
    label: product.name,
    content: (
      <ProductCard
        name={product.name}
        href="/product"
        price={product.price}
        priceBefore={product.before}
        currency={CURRENCY}
        photo={product.photo}
        photoRatio="1:1"
        rating={product.rating}
        reviewCount={product.reviews}
        badge={product.badge}
      />
    ),
  }))
  return <Carousel label="You may also like" slides={slides} perView={1} breakpoints={BREAKPOINTS} />
}
