import { expect, test, type Page } from '@playwright/test'

/** The screen links of the side menu: the test follows the menu, so a new screen is covered without touching it. */
async function screenLinks(page: Page): Promise<readonly string[]> {
  await page.goto('/')
  const menu = page.getByRole('navigation', { name: 'Screens' })
  const hrefs = await menu.getByRole('link').evaluateAll((links) => links.map((link) => link.getAttribute('href') ?? ''))
  return hrefs.filter((href) => href.startsWith('/') && href !== '/')
}

/** Collects uncaught errors and console errors while a page is open. */
function watchErrors(page: Page): string[] {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  return errors
}

test('every screen of the menu opens without errors', async ({ page }) => {
  const links = await screenLinks(page)
  expect(links.length).toBeGreaterThanOrEqual(24)

  for (const href of links) {
    await test.step(href, async () => {
      const errors = watchErrors(page)
      await page.goto(href)
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      await expect(page.getByText('This page does not exist')).toHaveCount(0)
      await expect(page.getByText('This page could not be loaded')).toHaveCount(0)
      expect(errors, `errors on ${href}`).toEqual([])
      page.removeAllListeners('pageerror')
      page.removeAllListeners('console')
    })
  }
})
