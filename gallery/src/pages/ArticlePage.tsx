import { Card, Grid, GridItem, MailIcon, NoPrint, PageHeader, PrintOnly, Printable, ReadingProgress, RssIcon, Separator, SiteFooter, Stack, TableOfContents, Text } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { ARTICLE, ARTICLE_SECTIONS, FOOTER_LEGAL, FOOTER_SECTIONS } from '../data/article'
import { shortDate, TODAY } from '../data/today'
import { ArticleByline } from './article/ArticleByline'
import { ArticleCookies } from './article/ArticleCookies'
import { ArticleFaq } from './article/ArticleFaq'
import { Offices, Results, Shortcuts, TheProblem, WhatWeChanged } from './article/ArticleSections'

/** How much the sticky top bar covers, so a section jumped to is not hidden under it. */
const HEADER_OFFSET = 72

const SOCIAL = [
  { key: 'newsletter', label: 'Newsletter', href: 'mailto:news@northwind.example', icon: <MailIcon /> },
  { key: 'rss', label: 'RSS feed', href: 'https://help.northwind.example/feed.xml', icon: <RssIcon /> },
] as const

function ArticleFooter(): ReactNode {
  return (
    <NoPrint>
      <Stack gap="md">
        <ArticleCookies />
        <SiteFooter
          brand={<Text weight="bold">Northwind Help Center</Text>}
          description="Guides and stories from the teams that run Northwind's billing, sales and support."
          sections={FOOTER_SECTIONS}
          legalLinks={FOOTER_LEGAL}
          social={SOCIAL}
          legal="© 2026 Northwind Trading S.L."
        />
      </Stack>
    </NoPrint>
  )
}

/** A long help-center story: table of contents that follows the reading, quotes, shortcuts, FAQ, sharing and a print version. */
export default function ArticlePage(): ReactNode {
  return (
    <Stack gap="lg">
      <ReadingProgress />
      <PageHeader title={ARTICLE.title} description={ARTICLE.summary} />
      <Grid fixed columns={12} gap="xl">
        <GridItem span={{ base: 12, lg: 3 }}>
          <NoPrint>
            <TableOfContents label="On this page" sections={ARTICLE_SECTIONS} affix offset={HEADER_OFFSET} size="sm" />
          </NoPrint>
        </GridItem>
        <GridItem span={{ base: 12, lg: 9 }}>
          <Printable page={{ size: 'A4', margin: '16mm' }} links>
            <Stack gap="xl">
              <PrintOnly>
                <Text textStyle="caption">{`Printed from ${ARTICLE.url} on ${shortDate(TODAY)}.`}</Text>
              </PrintOnly>
              <ArticleByline />
              <Separator />
              <TheProblem />
              <WhatWeChanged />
              <Shortcuts />
              <Results />
              <Offices />
              <ArticleFaq />
              <Card variant="flat" size="sm">
                <Text size="sm" ink="secondary">Questions about this story? Write to the finance team at finance@northwind.example.</Text>
              </Card>
            </Stack>
          </Printable>
        </GridItem>
      </Grid>
      <ArticleFooter />
    </Stack>
  )
}
