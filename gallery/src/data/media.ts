import type { CropAspect, FileListItem, MediaFolder, MediaItem, VideoChapter } from '@amset-ui/react'

import { dayFromToday } from './today'

/** Everything lives in public/media, so the screen works offline. */
export function mediaUrl(file: string): string {
  return `${import.meta.env.BASE_URL}media/${file}`
}

export const HERO = mediaUrl('campaign-hero.jpg')
export const HERO_RETOUCHED = mediaUrl('campaign-hero-retouched.jpg')
export const STORE_FRONT = mediaUrl('store-front.jpg')
export const TEASER_VIDEO = mediaUrl('store-teaser.webm')
export const JINGLE = mediaUrl('brand-jingle.wav')
export const LOGO = mediaUrl('logo.svg')

/** The teaser is recorded without duration metadata, so we tell the player. */
export const TEASER_SECONDS = 3
export const JINGLE_SECONDS = 6

export const TEASER_CHAPTERS: readonly VideoChapter[] = [
  { start: 0, title: 'The winter palette' },
  { start: 1, title: 'Northwind on the move' },
  { start: 2, title: 'In stores Friday' },
]

export const FOLDERS: readonly MediaFolder[] = [
  { id: 'campaign', name: 'Winter campaign' },
  { id: 'products', name: 'Product shots' },
  { id: 'brand', name: 'Brand' },
]

export const LIBRARY: readonly MediaItem[] = [
  { id: 'm1', name: 'campaign-hero.jpg', type: 'image', url: HERO, width: 1200, height: 800, size: 145_371, title: 'Winter hero', alt: 'Snowy mountains at sunrise', tags: ['hero', 'winter'], folder: 'campaign' },
  { id: 'm2', name: 'campaign-hero-retouched.jpg', type: 'image', url: HERO_RETOUCHED, width: 1200, height: 800, size: 140_322, title: 'Winter hero, retouched', alt: 'The same mountains with a warmer sky', tags: ['hero', 'final'], folder: 'campaign' },
  { id: 'm3', name: 'store-teaser.webm', type: 'video', url: TEASER_VIDEO, thumbnail: HERO, duration: TEASER_SECONDS, size: 16_304, title: 'Store teaser', tags: ['video'], folder: 'campaign' },
  { id: 'm4', name: 'brand-jingle.wav', type: 'audio', url: JINGLE, duration: JINGLE_SECONDS, size: 66_194, title: 'Radio jingle', tags: ['audio'], folder: 'brand' },
  { id: 'm5', name: 'jacket-navy.jpg', type: 'image', url: mediaUrl('jacket-navy.jpg'), width: 900, height: 900, size: 36_309, title: 'Harbor parka, navy', alt: 'Navy parka on a light background', tags: ['outerwear'], folder: 'products' },
  { id: 'm6', name: 'jacket-red.jpg', type: 'image', url: mediaUrl('jacket-red.jpg'), width: 900, height: 900, size: 41_118, title: 'Harbor parka, red', alt: '', tags: ['outerwear'], folder: 'products' },
  { id: 'm7', name: 'boots-brown.jpg', type: 'image', url: mediaUrl('boots-brown.jpg'), width: 900, height: 900, size: 72_579, title: 'Fjord boots', alt: 'Brown leather lace-up boots', tags: ['footwear'], folder: 'products' },
  { id: 'm8', name: 'tote-green.jpg', type: 'image', url: mediaUrl('tote-green.jpg'), width: 900, height: 900, size: 37_117, title: 'Market tote', alt: 'Green canvas tote bag', tags: ['bags'], folder: 'products' },
  { id: 'm9', name: 'logo-mark.svg', type: 'image', url: mediaUrl('logo-mark.svg'), width: 400, height: 400, size: 259, title: 'Northwind logo', alt: 'Northwind logo', tags: ['logo'], folder: 'brand' },
  { id: 'm10', name: 'brand-guidelines.pdf', type: 'document', url: LOGO, size: 2_480_000, title: 'Brand guidelines 2027', tags: ['guidelines'], folder: 'brand' },
]

export interface MoodboardImage {
  readonly key: string
  readonly src: string
  readonly alt: string
  readonly caption: string
  readonly ratio: '1:1' | '4:3' | '3:4' | '16:9'
}

export const MOODBOARD: readonly MoodboardImage[] = [
  { key: 'b1', src: HERO, alt: 'Snowy mountains at sunrise', caption: 'Opening spread', ratio: '3:4' },
  { key: 'b2', src: mediaUrl('jacket-navy.jpg'), alt: 'Navy parka', caption: 'Harbor parka', ratio: '1:1' },
  { key: 'b3', src: STORE_FRONT, alt: 'Warm sunset over red hills', caption: 'Store windows', ratio: '16:9' },
  { key: 'b4', src: mediaUrl('beanie-mustard.jpg'), alt: 'Mustard knitted beanie', caption: 'Knitwear', ratio: '1:1' },
  { key: 'b5', src: HERO_RETOUCHED, alt: 'Mountains with a warm sky', caption: 'Campaign hero', ratio: '4:3' },
  { key: 'b6', src: mediaUrl('boots-brown.jpg'), alt: 'Brown boots', caption: 'Fjord boots', ratio: '3:4' },
  { key: 'b7', src: mediaUrl('tote-green.jpg'), alt: 'Green tote bag', caption: 'Market tote', ratio: '1:1' },
  { key: 'b8', src: mediaUrl('jacket-red.jpg'), alt: 'Red parka', caption: 'Parka in red', ratio: '4:3' },
]

export const PRESS: readonly { readonly key: string; readonly src: string; readonly name: string }[] = [
  { key: 'p1', src: mediaUrl('press-1.svg'), name: 'The Outdoor Review' },
  { key: 'p2', src: mediaUrl('press-2.svg'), name: 'Trail & Town' },
  { key: 'p3', src: mediaUrl('press-3.svg'), name: 'Nordic Living' },
  { key: 'p4', src: mediaUrl('press-4.svg'), name: 'City Journal' },
  { key: 'p5', src: mediaUrl('press-5.svg'), name: 'Gear Weekly' },
]

export const BRAND_KIT: readonly FileListItem[] = [
  { key: 'k1', name: 'northwind-logo.svg', size: 12_000, kind: 'image/svg+xml', url: LOGO, preview: LOGO, date: dayFromToday(-40) },
  { key: 'k2', name: 'brand-guidelines-2027.pdf', size: 2_480_000, kind: 'application/pdf', date: dayFromToday(-12) },
  { key: 'k3', name: 'winter-palette.ase', size: 4_200, kind: 'application/octet-stream', date: dayFromToday(-9) },
  { key: 'k4', name: 'brand-jingle.wav', size: 66_194, kind: 'audio/wav', url: JINGLE, date: dayFromToday(-3) },
]

export const SOCIAL_ASPECTS: readonly CropAspect[] = [
  { key: 'post', label: 'Post 1:1', value: 1 },
  { key: 'portrait', label: 'Portrait 4:5', value: 4 / 5 },
  { key: 'story', label: 'Story 9:16', value: 9 / 16 },
]

export const LOOKBOOK_URL = 'https://northwind.example/lookbook/winter-2026'
