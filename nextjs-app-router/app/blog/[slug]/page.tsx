import { Breadcrumbs, FormattedDate, PageHeader, Prose, Stack, Text } from '@amset-ui/react'
import { JsonLd, article, breadcrumbList, jsonLdGraph } from '@amset-ui/react/seo'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'

import { allPosts, postBySlug, postPath, type Post } from '../../catalog'
import { SITE_URL, pageSeo, shareImage } from '../../seo'

interface Props {
  readonly params: Promise<{ readonly slug: string }>
}

export const dynamicParams = false

export function generateStaticParams(): { slug: string }[] {
  return allPosts().map((post) => ({ slug: post.slug }))
}

async function postFor(params: Props['params']): Promise<Post> {
  const { slug } = await params
  const found = postBySlug(slug)
  if (found === undefined) notFound()
  return found
}

/** `type: 'article'` adds the publication dates and the author to Open Graph. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await postFor(params)
  return pageSeo({
    title: post.title,
    description: post.summary,
    path: postPath(post),
    image: shareImage(postPath(post), `${post.title}, by ${post.author}`),
    type: 'article',
    publishedTime: post.published,
    modifiedTime: post.updated,
    authors: [post.author],
  })
}

function structuredData(post: Post): ReturnType<typeof jsonLdGraph> {
  const path = postPath(post)
  return jsonLdGraph(
    article({
      siteUrl: SITE_URL,
      path,
      headline: post.title,
      description: post.summary,
      images: [`${SITE_URL}${path}/opengraph-image`],
      datePublished: post.published,
      dateModified: post.updated,
      authors: [{ name: post.author }],
    }),
    breadcrumbList(SITE_URL, [
      { label: 'Home', href: '/' },
      { label: 'Blog', href: '/blog' },
      { label: post.title, href: path },
    ]),
  )
}

export default async function PostPage({ params }: Props): Promise<ReactNode> {
  const post = await postFor(params)
  return (
    <Stack gap="lg">
      <JsonLd data={structuredData(post)} />
      <Breadcrumbs
        crumbs={[
          { key: 'home', label: 'Home', href: '/' },
          { key: 'blog', label: 'Blog', href: '/blog' },
          { key: post.slug, label: post.title },
        ]}
      />
      <PageHeader title={post.title} description={post.summary} />
      <Text ink="secondary">
        By {post.author} · <FormattedDate value={post.published} options={{ dateStyle: 'long' }} />
      </Text>
      <Prose>
        {post.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </Prose>
    </Stack>
  )
}
