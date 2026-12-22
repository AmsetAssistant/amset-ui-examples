import type { GalleryImage, GuideMeasure, GuideSize, ProductVariant, RatingSegment, VariantAxis } from '@amset-ui/react'

export const CURRENCY = 'EUR'
export const PRODUCT = {
  name: 'Harbor Field Jacket',
  brand: 'Northwind Outdoor',
  price: 148,
  before: 185,
  description:
    'Waxed cotton shell, a quilted liner you can zip out, and four pockets that close. Cut to fit over a sweater without looking boxy.',
} as const

/** A flat placeholder photo: a jacket outline on a tinted background, as an inline SVG (no network). */
export function jacketPhoto(color: string, view: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
<rect width="400" height="400" fill="#eef0f2"/>
<path d="M140 90 L200 110 L260 90 L320 140 L300 190 L280 180 L280 320 L120 320 L120 180 L100 190 L80 140 Z" fill="${color}" stroke="#1f2933" stroke-width="3" stroke-linejoin="round"/>
<path d="M200 110 L200 320" stroke="#1f2933" stroke-width="2" stroke-dasharray="6 6"/>
<rect x="140" y="220" width="40" height="34" rx="4" fill="none" stroke="#1f2933" stroke-width="2"/>
<rect x="220" y="220" width="40" height="34" rx="4" fill="none" stroke="#1f2933" stroke-width="2"/>
<text x="200" y="370" font-family="system-ui, sans-serif" font-size="20" text-anchor="middle" fill="#52606d">${view}</text>
</svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

/** A simple object on a plain background, for the related products. */
export function objectPhoto(color: string, shape: 'circle' | 'square' | 'tall'): string {
  const body =
    shape === 'circle'
      ? `<circle cx="200" cy="200" r="110" fill="${color}"/>`
      : shape === 'square'
        ? `<rect x="100" y="110" width="200" height="180" rx="18" fill="${color}"/>`
        : `<rect x="140" y="70" width="120" height="260" rx="40" fill="${color}"/>`
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#eef0f2"/>${body}</svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

export const COLORS = [
  { key: 'olive', label: 'Olive', sample: '#6b7a3a' },
  { key: 'navy', label: 'Navy', sample: '#24344d' },
  { key: 'tan', label: 'Tan', sample: '#b98d5a' },
] as const

const VIEWS = ['Front', 'Back', 'Collar detail', 'Liner'] as const

/** The four photos of one colour. */
export function photosOf(colorKey: string): readonly GalleryImage[] {
  const color = COLORS.find((one) => one.key === colorKey) ?? COLORS[0]
  return VIEWS.map((view) => ({ key: `${color.key}-${view}`, src: jacketPhoto(color.sample, view), alt: `${PRODUCT.name} in ${color.label}, ${view.toLowerCase()}` }))
}

export const AXES: readonly VariantAxis[] = [
  { key: 'color', name: 'Color', kind: 'color', options: COLORS },
  {
    key: 'size',
    name: 'Size',
    kind: 'text',
    options: ['XS', 'S', 'M', 'L', 'XL'].map((size) => ({ key: size, label: size })),
  },
]

/** Stock per colour, size by size (XS to XL). Zero means sold out. */
const STOCK: Readonly<Record<string, readonly number[]>> = {
  olive: [3, 8, 12, 0, 4],
  navy: [0, 5, 9, 7, 2],
  tan: [2, 0, 1, 6, 0],
}
const SIZES = ['XS', 'S', 'M', 'L', 'XL'] as const

export const VARIANTS: readonly ProductVariant[] = Object.entries(STOCK).flatMap(([color, stock]) =>
  SIZES.map((size, index) => ({ key: `${color}-${size}`, values: { color, size }, stock: stock[index] ?? 0 })),
)

export const GUIDE_MEASURES: readonly GuideMeasure[] = [
  { key: 'chest', name: 'Chest' },
  { key: 'waist', name: 'Waist' },
  { key: 'sleeve', name: 'Sleeve' },
]

export const GUIDE_SIZES: readonly GuideSize[] = [
  { key: 'XS', name: 'XS', measures: { chest: { min: 84, max: 89 }, waist: { min: 70, max: 75 }, sleeve: { min: 80, max: 82 } } },
  { key: 'S', name: 'S', measures: { chest: { min: 89, max: 96 }, waist: { min: 75, max: 82 }, sleeve: { min: 82, max: 84 } } },
  { key: 'M', name: 'M', measures: { chest: { min: 96, max: 104 }, waist: { min: 82, max: 90 }, sleeve: { min: 84, max: 86 } } },
  { key: 'L', name: 'L', measures: { chest: { min: 104, max: 112 }, waist: { min: 90, max: 98 }, sleeve: { min: 86, max: 88 } } },
  { key: 'XL', name: 'XL', measures: { chest: { min: 112, max: 122 }, waist: { min: 98, max: 108 }, sleeve: { min: 88, max: 90 } } },
]

export const BREAKDOWN: readonly RatingSegment[] = [
  { stars: 5, count: 212 },
  { stars: 4, count: 64 },
  { stars: 3, count: 18 },
  { stars: 2, count: 7 },
  { stars: 1, count: 5 },
]

export interface Review {
  readonly key: string
  readonly author: string
  readonly stars: number
  readonly title: string
  readonly text: string
  readonly date: string
  readonly variant: string
  readonly helpful: number
}

export const REVIEWS: readonly Review[] = [
  { key: 'r1', author: 'Jonah Pereira', stars: 5, title: 'Survived a week of Scottish rain', text: 'Wore it every day on a hiking trip. Stayed dry, and the liner was warm enough without a fleece.', date: '2026-12-11', variant: 'Olive, M', helpful: 24 },
  { key: 'r2', author: 'Priya Natarajan', stars: 5, title: 'Fits over a chunky sweater', text: 'I usually size up in jackets; here my normal size was right. The pockets are deep enough for a phone and gloves.', date: '2026-12-08', variant: 'Navy, S', helpful: 17 },
  { key: 'r3', author: 'Tom Okafor', stars: 4, title: 'Great, but stiff at first', text: 'The wax makes it feel rigid for the first week. It softens up nicely. Would love a hood.', date: '2026-12-02', variant: 'Tan, L', helpful: 9 },
  { key: 'r4', author: 'Lena Fischer', stars: 3, title: 'Sleeves run long', text: 'Lovely fabric and colour. The sleeves cover half my hands, so check the size guide before ordering.', date: '2026-11-27', variant: 'Olive, XS', helpful: 12 },
  { key: 'r5', author: 'Marcus Bell', stars: 2, title: 'Smell of the wax', text: 'It smelled strongly for days. Airing it outside helped, but it was not what I expected.', date: '2026-11-19', variant: 'Navy, M', helpful: 4 },
  { key: 'r6', author: 'Aiko Tanaka', stars: 1, title: 'Zip broke in a month', text: 'Customer service sent a replacement quickly, but the first one failed early.', date: '2026-11-03', variant: 'Tan, M', helpful: 6 },
]

export interface RelatedProduct {
  readonly key: string
  readonly name: string
  readonly price: number
  readonly before?: number
  readonly photo: string
  readonly rating: number
  readonly reviews: number
  readonly badge?: string
}

export const RELATED: readonly RelatedProduct[] = [
  { key: 'beanie', name: 'Merino rib beanie', price: 34, photo: objectPhoto('#6b7a3a', 'circle'), rating: 4.7, reviews: 188 },
  { key: 'flannel', name: 'Brushed flannel shirt', price: 78, before: 92, photo: objectPhoto('#8c3b2f', 'square'), rating: 4.5, reviews: 96, badge: 'Sale' },
  { key: 'bottle', name: 'Insulated trail bottle', price: 29, photo: objectPhoto('#24344d', 'tall'), rating: 4.8, reviews: 402 },
  { key: 'gloves', name: 'Waxed leather gloves', price: 58, photo: objectPhoto('#b98d5a', 'square'), rating: 4.3, reviews: 51, badge: 'New' },
  { key: 'scarf', name: 'Lambswool scarf', price: 46, photo: objectPhoto('#52606d', 'tall'), rating: 4.6, reviews: 73 },
]
