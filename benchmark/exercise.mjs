/**
 * The same walkthrough for every app, finding each control by its role and its accessible name, as a screen reader
 * would. If an app cannot be walked that way, the step shows up as failed in the table: no other route is tried.
 *
 * The only things that change per library are in `ADAPTERS` and explained in the README: whether the sorting header
 * is a button inside the cell or the cell itself (both are valid ARIA), and in antd, whose option list cannot be
 * walked by role, how the option is chosen. That exception shows up in the results too.
 *
 * The texts the script looks for are in Spanish because the screen is (`apps/shared/`), on purpose: see the README.
 */
import path from 'node:path'

import { expect } from 'playwright/test'

const NEW_CUSTOMER = 'Zoe Prueba'
const NEW_AMOUNT = '999'
const STATUS = 'Pagado'
const TIMEOUT = 5000
const LOWEST_AMOUNT = /15,00/
const HIGHEST_AMOUNT = /999,00/

async function chooseFromListbox(page) {
  await page.getByRole('combobox', { name: /Estado/ }).click()
  await page.getByRole('option', { name: STATUS, exact: true }).click()
}

/**
 * antd renders the list you see WITHOUT role=option; the one carrying the roles is a hidden copy that only exposes
 * part of the options (measured: 2 of 3 with the list open). The visible option is clicked by its class.
 */
async function chooseFromAntdList(page) {
  await page.getByRole('combobox', { name: /Estado/ }).click()
  await page.locator('.ant-select-item-option', { hasText: STATUS }).click()
}

async function nextPageButton(page) {
  await page.getByRole('button', { name: /^Página siguiente/ }).click()
}

async function clickHeaderButton(header) {
  await header.getByRole('button').click()
}

async function clickHeaderCell(header) {
  await header.click()
}

const ADAPTERS = {
  amset: { chooseStatus: chooseFromListbox, sortBy: clickHeaderCell },
  shadcn: { chooseStatus: chooseFromListbox, sortBy: clickHeaderButton },
  mui: { chooseStatus: chooseFromListbox, sortBy: clickHeaderButton },
  mantine: { chooseStatus: chooseFromListbox, sortBy: clickHeaderButton },
  antd: { chooseStatus: chooseFromAntdList, sortBy: clickHeaderCell },
}

function bodyRows(page) {
  return page.getByRole('table').or(page.getByRole('grid')).getByRole('row').filter({ has: page.getByRole('button', { name: /^Eliminar el pedido de/ }) })
}

async function firstRowText(page) {
  return (await bodyRows(page).first().innerText()).replace(/\s+/g, ' ')
}

function confirmDialog(page) {
  return page.getByRole('alertdialog').or(page.getByRole('dialog')).filter({ hasText: 'Eliminar pedido' })
}

function steps(page, adapter) {
  const header = (name) => page.getByRole('columnheader', { name: new RegExp(`^${name}`) })
  return [
    {
      name: 'Submitting empty flags the errors',
      run: async () => {
        await page.getByRole('button', { name: 'Añadir pedido' }).click()
        await expect(page.getByText('Escribe el nombre del cliente', { exact: false })).toBeVisible({ timeout: TIMEOUT })
        await expect(page.getByText('Escribe un correo válido', { exact: false })).toBeVisible()
        await expect(page.getByText('Elige el estado del pedido', { exact: false })).toBeVisible()
        await expect(page.getByRole('textbox', { name: /Cliente/ })).toHaveAttribute('aria-invalid', 'true')
      },
      axe: 'errors',
    },
    {
      name: 'A valid order enters the table',
      run: async () => {
        await page.getByRole('textbox', { name: /Cliente/ }).fill(NEW_CUSTOMER)
        await page.getByRole('textbox', { name: /Correo/ }).fill('zoe@ejemplo.es')
        await page.getByRole('textbox', { name: /Importe/ }).or(page.getByRole('spinbutton', { name: /Importe/ })).fill(NEW_AMOUNT)
        await adapter.chooseStatus(page)
        await page.getByRole('button', { name: 'Añadir pedido' }).click()
        await expect(page.getByRole('button', { name: `Eliminar el pedido de ${NEW_CUSTOMER}` })).toBeVisible({ timeout: TIMEOUT })
        await expect(page.getByRole('status').filter({ hasText: 'Pedido añadido.' })).toHaveCount(1)
        await expect(page.getByText('Escribe el nombre del cliente', { exact: false })).toHaveCount(0)
      },
    },
    {
      name: 'Sorting by amount, ascending and descending',
      run: async () => {
        await adapter.sortBy(header('Importe'))
        await expect(header('Importe')).toHaveAttribute('aria-sort', 'ascending', { timeout: TIMEOUT })
        expect(await firstRowText(page)).toMatch(LOWEST_AMOUNT)
        await adapter.sortBy(header('Importe'))
        await expect(header('Importe')).toHaveAttribute('aria-sort', 'descending', { timeout: TIMEOUT })
        expect(await firstRowText(page)).toMatch(HIGHEST_AMOUNT)
      },
    },
    {
      name: 'Going to the next page',
      run: async () => {
        const before = await firstRowText(page)
        await expect(bodyRows(page)).toHaveCount(5)
        await nextPageButton(page)
        await expect.poll(() => firstRowText(page), { timeout: TIMEOUT }).not.toBe(before)
        await expect(bodyRows(page)).toHaveCount(5)
      },
    },
    {
      name: 'Cancelling the deletion deletes nothing',
      run: async () => {
        const target = bodyRows(page).first().getByRole('button', { name: /^Eliminar el pedido de/ })
        const label = await target.getAttribute('aria-label')
        await target.click()
        await expect(confirmDialog(page)).toBeVisible({ timeout: TIMEOUT })
        await confirmDialog(page).getByRole('button', { name: 'Cancelar' }).click()
        await expect(confirmDialog(page)).toBeHidden({ timeout: TIMEOUT })
        await expect(page.getByRole('button', { name: label ?? '' })).toHaveCount(1)
      },
    },
    {
      name: 'Confirming the deletion deletes',
      run: async () => {
        const target = bodyRows(page).first().getByRole('button', { name: /^Eliminar el pedido de/ })
        const label = await target.getAttribute('aria-label')
        await target.click()
        await expect(confirmDialog(page)).toBeVisible({ timeout: TIMEOUT })
        await expect(confirmDialog(page)).toContainText('¿Eliminar el pedido de')
        return {
          axeBefore: 'dialog',
          finish: async () => {
            await confirmDialog(page).getByRole('button', { name: 'Eliminar', exact: true }).click()
            await expect(confirmDialog(page)).toBeHidden({ timeout: TIMEOUT })
            await expect(page.getByRole('button', { name: label ?? '' })).toHaveCount(0)
            await expect(page.getByRole('status').filter({ hasText: 'Pedido eliminado.' })).toHaveCount(1)
          },
        }
      },
    },
  ]
}

function addViolations(into, violations, state) {
  for (const violation of violations) into.push({ ...violation, state })
}

/** Walks through the screen; a step that fails is noted and the next one goes ahead. */
export async function exercise(page, appId, axeViolations, captureDir) {
  const adapter = ADAPTERS[appId]
  if (adapter === undefined) throw new Error(`There is no walkthrough for the app ${appId}`)
  const axe = []
  addViolations(axe, await axeViolations(page), 'start')
  const results = []
  for (const step of steps(page, adapter)) {
    try {
      const pending = await step.run()
      if (step.axe !== undefined) addViolations(axe, await axeViolations(page), step.axe)
      if (pending?.axeBefore !== undefined) {
        addViolations(axe, await axeViolations(page), pending.axeBefore)
        if (captureDir !== undefined) await page.screenshot({ path: path.join(captureDir, `app-${appId}-dialog.png`) })
        await pending.finish()
      }
      results.push({ name: step.name, ok: true })
    } catch (error) {
      results.push({ name: step.name, ok: false, error: String(error instanceof Error ? error.message : error).split('\n')[0] })
    }
  }
  return { steps: results, axe }
}
