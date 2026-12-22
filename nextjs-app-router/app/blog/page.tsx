import { Card, FormattedDate, Link, PageHeader, Stack, Text } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { allPosts, postPath } from '../catalog'
import { NewsletterForm } from '../newsletter/NewsletterForm'
import { pageSeo, siteImage } from '../seo'

const TITLE = 'Blog'
const DESCRIPTION = 'Short, practical guides to set up a desk that is comfortable to work at all day.'

export const metadata = pageSeo({ title: TITLE, description: DESCRIPTION, path: '/blog', image: siteImage() })

export default function BlogPage(): ReactNode {
  return (
    <Stack gap="lg">
      <PageHeader title={TITLE} description={DESCRIPTION} />
      {allPosts().map((post) => (
        <Card key={post.slug}>
          <Stack gap="xs">
            <Link href={postPath(post)}>{post.title}</Link>
            <Text ink="secondary">
              {post.author} · <FormattedDate value={post.published} options={{ dateStyle: 'long' }} />
            </Text>
            <Text>{post.summary}</Text>
          </Stack>
        </Card>
      ))}
      <NewsletterForm />
    </Stack>
  )
}
