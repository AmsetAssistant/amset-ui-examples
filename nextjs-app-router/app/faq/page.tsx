import { Accordion, PageHeader, Stack } from '@amset-ui/react'
import { JsonLd, faqPage, jsonLdGraph } from '@amset-ui/react/seo'
import type { ReactNode } from 'react'

import { QUESTIONS } from '../catalog'
import { pageSeo, siteImage } from '../seo'

const TITLE = 'Questions and answers'
const DESCRIPTION = 'Shipping times, returns, warranty and pre-orders at Northwind Store.'

export const metadata = pageSeo({ title: TITLE, description: DESCRIPTION, path: '/faq', image: siteImage() })

const STRUCTURED_DATA = jsonLdGraph(faqPage(QUESTIONS))

/*
 * The answers are rendered in the HTML even while closed (`panelMount="always"`),
 * so search engines read them and the JSON-LD matches what is on the page.
 */
export default function FaqPage(): ReactNode {
  return (
    <Stack gap="lg">
      <JsonLd data={STRUCTURED_DATA} />
      <PageHeader title={TITLE} description={DESCRIPTION} />
      <Accordion
        panelMount="always"
        allowsMultipleExpanded
        sections={QUESTIONS.map((item) => ({ key: item.key, title: item.question, content: item.answer }))}
      />
    </Stack>
  )
}
