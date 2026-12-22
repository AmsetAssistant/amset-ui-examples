import { Collapsible, Stack, Text, Title } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { FAQS } from '../../data/article'

/** The questions readers ask most, folded so the answers do not lengthen the article. */
export function ArticleFaq(): ReactNode {
  return (
    <Stack gap="md">
      <Title level={2} id="faq">Frequently asked questions</Title>
      <Stack gap="sm">
        {FAQS.map((faq, index) => (
          <Collapsible key={faq.key} title={faq.question} defaultExpanded={index === 0} animated>
            <Text>{faq.answer}</Text>
          </Collapsible>
        ))}
      </Stack>
    </Stack>
  )
}
