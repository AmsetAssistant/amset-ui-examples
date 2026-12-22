import { Blockquote, Card, DataList, Flag, Grid, Highlight, Kbd, KeyCombo, Link, Mark, Spoiler, Stack, Text, Title, type DataListItem } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { GLOSSARY_TERMS, OFFICES, SHORTCUTS } from '../../data/article'

interface SectionProps {
  readonly id: string
  readonly title: string
  readonly level?: 2 | 3
  readonly children: ReactNode
}

/** A titled block of the article; its `id` is what the table of contents links to. */
function ArticleSection({ id, title, level = 2, children }: SectionProps): ReactNode {
  return (
    <Stack gap="md">
      <Title level={level} id={id}>{title}</Title>
      {children}
    </Stack>
  )
}

export function TheProblem(): ReactNode {
  return (
    <ArticleSection id="the-problem" title="The problem">
      <Text>
        {'A year ago, closing the month took the finance team '}
        <Mark>11 working days</Mark>
        {'. Most of it was not accounting: it was copying purchase-order numbers by hand, chasing approvals over email and matching bank payments one by one.'}
      </Text>
      <Highlight as="p" match={GLOSSARY_TERMS}>
        Every month-end close ended the same way: a spreadsheet with 600 rows of manual reconciliation, three people checking each other, and at least one credit note to fix an invoice that had gone out with last month&apos;s prices.
      </Highlight>
      <Blockquote cite="Lucía Romero, Head of Finance Operations">
        We were not slow because the work was hard. We were slow because we did the same easy thing four hundred times a month.
      </Blockquote>
    </ArticleSection>
  )
}

export function WhatWeChanged(): ReactNode {
  return (
    <ArticleSection id="what-we-changed" title="What we changed">
      <Text>Two changes did most of the work. Neither needed a new system: both are settings in the invoicing tool the team already used.</Text>
      <ArticleSection id="templates" title="One template per customer" level={3}>
        <Text>
          {'Each customer now has a template that already knows their purchase-order format, payment terms and VAT treatment. Creating an invoice went from '}
          <Mark tone="warning">14 fields</Mark>
          {' to '}
          <Mark tone="success">2 fields</Mark>
          {': the amount and the period.'}
        </Text>
      </ArticleSection>
      <ArticleSection id="reconciliation" title="Automatic reconciliation" level={3}>
        <Highlight as="p" match={GLOSSARY_TERMS} tone="info">
          Bank statements are imported every morning. Reconciliation now matches 92% of payments by itself using the invoice number and the amount; the rest wait in a short queue for a person to confirm.
        </Highlight>
        <Text>
          {'Wondering about banks or VAT? The answers are in the '}
          <Link href="#faq">frequently asked questions</Link>
          {' at the end.'}
        </Text>
      </ArticleSection>
    </ArticleSection>
  )
}

const SHORTCUT_ITEMS: readonly DataListItem[] = SHORTCUTS.map((shortcut) => ({
  key: shortcut.keys,
  label: <KeyCombo keys={shortcut.keys} size="sm" />,
  value: shortcut.action,
}))

export function Shortcuts(): ReactNode {
  return (
    <ArticleSection id="shortcuts" title="Keyboard shortcuts">
      <Text>
        {'The team learned five shortcuts and stopped reaching for the mouse. If a panel gets in the way, press '}
        <Kbd>Esc</Kbd>
        {' to close it; '}
        <Kbd>?</Kbd>
        {' shows this list inside the app.'}
      </Text>
      <DataList data={SHORTCUT_ITEMS} orientation="horizontal" dividers bordered />
    </ArticleSection>
  )
}

export function Results(): ReactNode {
  return (
    <ArticleSection id="results" title="The results">
      <Text>
        {'Three months later, the close takes '}
        <Mark tone="success">5 working days</Mark>
        {', disputes about wrong invoices dropped by two thirds, and nobody has typed a purchase-order number since October.'}
      </Text>
      <Blockquote tone="success" cite="Daniel Ortega, CFO" source="https://northwind.example/annual-letter-2026">
        The finance team now spends the second week of the month on forecasting instead of data entry. That is the real win.
      </Blockquote>
      <Card title="Quick quiz" subtitle="How many hours a month did the team get back?" variant="flat">
        <Spoiler maxHeight={0} showLabel="Reveal the answer" hideLabel="Hide the answer" showAriaLabel="Reveal the answer to the quiz">
          <Text>
            <Mark>46 hours a month</Mark>
            {', about the same as hiring a part-time accountant, without hiring anyone.'}
          </Text>
        </Spoiler>
      </Card>
    </ArticleSection>
  )
}

export function Offices(): ReactNode {
  return (
    <ArticleSection id="offices" title="Rolling it out to every office">
      <Text>Madrid went first. Each office switched over at the start of a month, so no close was ever split between the old and the new way.</Text>
      <Grid columns={{ base: 1, sm: 2 }} gap="md">
        {OFFICES.map((office) => (
          <Card key={office.code} size="sm">
            <Stack direction="row" gap="sm" align="center">
              <Flag code={office.code} />
              <Stack gap="none">
                <Text weight="medium">{`${office.city}, ${office.country}`}</Text>
                <Text textStyle="caption" ink="secondary">{`${office.team} · ${office.liveSince}`}</Text>
              </Stack>
            </Stack>
          </Card>
        ))}
      </Grid>
    </ArticleSection>
  )
}
