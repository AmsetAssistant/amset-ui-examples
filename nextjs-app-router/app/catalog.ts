import type { Availability } from '@amset-ui/react/seo'

/*
 * The content of the example store. In a real app this comes from your database or
 * CMS: the pages only need these functions (`allProducts`, `productBySlug`...), so
 * swapping the source does not touch them.
 */

export interface Product {
  readonly slug: string
  readonly sku: string
  readonly name: string
  readonly summary: string
  readonly description: string
  readonly price: number
  readonly priceBefore?: number
  readonly availability: Availability
  readonly rating: number
  readonly reviews: number
  readonly updated: string
}

export interface Post {
  readonly slug: string
  readonly title: string
  readonly summary: string
  readonly author: string
  readonly published: string
  readonly updated: string
  readonly paragraphs: readonly string[]
}

export interface Question {
  readonly key: string
  readonly question: string
  readonly answer: string
}

export const CURRENCY = 'EUR'

const PRODUCTS: readonly Product[] = [
  {
    slug: 'arc-desk-lamp',
    sku: 'NW-LAMP-01',
    name: 'Arc desk lamp',
    summary: 'Dimmable LED lamp with a USB-C port.',
    description: 'A dimmable LED desk lamp in brushed aluminium, with a warm-to-cool light and a USB-C charging port.',
    price: 89,
    priceBefore: 109,
    availability: 'InStock',
    rating: 4.6,
    reviews: 128,
    updated: '2026-12-10',
  },
  {
    slug: 'oak-monitor-stand',
    sku: 'NW-STAND-02',
    name: 'Oak monitor stand',
    summary: 'Solid oak riser with room for a keyboard underneath.',
    description: 'A solid oak riser that lifts the screen to eye level and leaves room for a keyboard underneath.',
    price: 64,
    availability: 'InStock',
    rating: 4.8,
    reviews: 57,
    updated: '2026-12-02',
  },
  {
    slug: 'felt-desk-mat',
    sku: 'NW-MAT-03',
    name: 'Felt desk mat',
    summary: 'Wool felt mat, 90 × 40 cm, quiet under the mouse.',
    description: 'A 90 × 40 cm wool felt mat that keeps the desk quiet and warm under the keyboard and the mouse.',
    price: 39,
    availability: 'PreOrder',
    rating: 4.3,
    reviews: 22,
    updated: '2026-11-28',
  },
]

const POSTS: readonly Post[] = [
  {
    slug: 'light-your-desk',
    title: 'How to light a desk you work at all day',
    summary: 'Where to put the lamp, what colour of light to pick and why the screen should never be the brightest thing in the room.',
    author: 'Amelia Ward',
    published: '2026-11-20',
    updated: '2026-12-01',
    paragraphs: [
      'Put the lamp on the side opposite your writing hand, so your hand never casts a shadow on the page.',
      'Use warm light in the evening and cooler light in the morning: the Arc lamp moves between both with one dial.',
      'Keep the room a little brighter than the screen. A bright screen in a dark room is what tires the eyes.',
    ],
  },
  {
    slug: 'screen-height',
    title: 'The right height for your screen',
    summary: 'The top of the screen at eye level, an arm away: a two-minute check that saves your neck.',
    author: 'Jonas Berg',
    published: '2026-10-08',
    updated: '2026-10-08',
    paragraphs: [
      'Sit back in your chair and stretch an arm: your fingertips should just touch the screen.',
      'The top edge of the screen goes at eye level, so you look slightly down at the middle of it.',
      'If you work on a laptop all day, raise it on a stand and use a separate keyboard.',
    ],
  },
]

export const QUESTIONS: readonly Question[] = [
  { key: 'shipping', question: 'How long does shipping take?', answer: 'Two to four working days in mainland Europe. You get a tracking link by email.' },
  { key: 'returns', question: 'Can I return a product?', answer: 'Yes, within 30 days and free of charge. The product has to be unused and in its box.' },
  { key: 'warranty', question: 'What warranty do the products have?', answer: 'Three years on every product, and five on the Arc lamp electronics.' },
  { key: 'preorder', question: 'When is a pre-order charged?', answer: 'Only when it ships. You can cancel it before that at no cost.' },
]

export function allProducts(): readonly Product[] {
  return PRODUCTS
}

export function productBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((candidate) => candidate.slug === slug)
}

export function allPosts(): readonly Post[] {
  return POSTS
}

export function postBySlug(slug: string): Post | undefined {
  return POSTS.find((candidate) => candidate.slug === slug)
}

export function productPath(item: Product): string {
  return `/products/${item.slug}`
}

export function postPath(item: Post): string {
  return `/blog/${item.slug}`
}

/** The photo shown on the page. A static file in /public, so it is cached by the CDN. */
export function productPhoto(item: Product): string {
  return `/images/${item.slug}.svg`
}
