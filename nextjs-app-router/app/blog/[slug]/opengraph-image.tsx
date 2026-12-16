import type { ImageResponse } from 'next/og'

import { allPosts, postBySlug } from '../../catalog'
import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from '../../og'

interface Props {
  readonly params: Promise<{ readonly slug: string }>
}

export const alt = 'The title of the article and who wrote it'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export function generateStaticParams(): { slug: string }[] {
  return allPosts().map((post) => ({ slug: post.slug }))
}

export default async function Image({ params }: Props): Promise<ImageResponse> {
  const { slug } = await params
  const post = postBySlug(slug)
  if (post === undefined) return ogImage({ eyebrow: 'Blog', title: 'Northwind blog', detail: 'Guides for a better desk.' })
  return ogImage({ eyebrow: 'Blog', title: post.title, detail: `By ${post.author}` })
}
