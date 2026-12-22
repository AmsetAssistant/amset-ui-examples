/**
 * The walkthrough of the admin panels, the same for every library: thirteen steps through the four pages, finding each
 * control by its role and its accessible name, as a screen reader would. A step that cannot be done that way shows up
 * as failed in the table: no other route is tried.
 *
 * What changes per library is in `ADAPTERS` and explained in the README, and it is the same two things as on the orders
 * screen: whether the sorting header is a button inside the cell or the cell itself (both are valid ARIA), and how an
 * option is chosen where the visible list cannot be walked by role.
 *
 * Checkboxes, switches and radios are ticked with the keyboard (focus and Space): it is the one gesture every library
 * answers to whatever it draws on top of the real control, and it is how someone without a mouse does it.
 *
 * The texts the script looks for are in Spanish because the screens are (`admin/shared/text.ts`), on purpose.
 */
import path from 'node:path'

import { expect } from 'playwright/test'

const TIMEOUT = 5000
const PAGE_ROWS = 5
const NEW_CUSTOMER = 'Zoe Prueba'
const NEW_EMAIL = 'zoe@ejemplo.es'
const NEW_AMOUNT = '999'
const FIRST_SEEDED = 'Lucía García'
const SEARCH = 'Lucía'
const SEARCH_MATCHES = 2
const NEW_CITY = 'Bilbao'
const LOWEST_AMOUNT = /15,00/
const HIGHEST_AMOUNT = /999,00/
/** 23 seeded orders, one added and two deleted along the way. */
const ORDERS_AT_THE_END = /Pedidos del mes\D*22\b/

const ORDERS_TABLE = 'Pedidos registrados'
const CUSTOMERS_TABLE = 'Clientes registrados'
const LATEST_TABLE = 'Últimos pedidos'
const FIGURES = ['Ingresos del mes', 'Pedidos del mes', 'Clientes activos', 'Ticket medio']
const SECTIONS = ['Ingresos por mes', 'Pedidos por estado', LATEST_TABLE]

/** Where each library announces a notification: any of the live regions ARIA has for it. */
const LIVE_REGION = '[role="status"], [role="alert"], [role="log"], [aria-live="polite"], [aria-live="assertive"]'

async function chooseFromListbox(page, combobox, option) {
  await combobox.click()
  await page.getByRole('option', { name: option, exact: true }).click()
}

/**
 * antd renders the list you see WITHOUT role=option; the one carrying the roles is a hidden copy that only exposes
 * part of the options (measured: 2 of 3 with the list open). The visible option is clicked by its class, and only in
 * the list that is open: the panel has several selects and each one keeps its own list in the page.
 */
async function chooseFromAntdList(page, combobox, option) {
  await combobox.click()
  await page.locator('.ant-select-item-option').filter({ hasText: option, visible: true }).click()
}

async function clickHeaderButton(header) {
  await header.getByRole('button').click()
}

async function clickHeaderCell(header) {
  await header.click()
}

const ADAPTERS = {
  amset: { chooseOption: chooseFromListbox, sortBy: clickHeaderCell },
  shadcn: { chooseOption: chooseFromListbox, sortBy: clickHeaderButton },
  mui: { chooseOption: chooseFromListbox, sortBy: clickHeaderButton },
  mantine: { chooseOption: chooseFromListbox, sortBy: clickHeaderButton },
  antd: { chooseOption: chooseFromAntdList, sortBy: clickHeaderCell },
}

function table(page, name) {
  return page.getByRole('table', { name }).or(page.getByRole('grid', { name }))
}

/** The rows with data: a header row only has column headers. */
function bodyRows(page, name) {
  return table(page, name)
    .getByRole('row')
    .filter({ has: page.getByRole('cell').or(page.getByRole('gridcell')) })
}

async function firstRowText(page, name) {
  return (await bodyRows(page, name).first().innerText()).replace(/\s+/g, ' ')
}

async function expectNotice(page, text) {
  await expect(page.locator(LIVE_REGION).filter({ hasText: text }).first()).toBeAttached({ timeout: TIMEOUT })
}

async function tick(control) {
  await control.focus()
  await control.press('Space')
  await expect(control).toBeChecked({ timeout: TIMEOUT })
}

async function goTo(page, link, heading) {
  const target = page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: link, exact: true })
  await target.click()
  await expect(page.getByRole('heading', { level: 1, name: heading, exact: true })).toBeVisible({ timeout: TIMEOUT })
  await expect(target).toHaveAttribute('aria-current', 'page')
}

function confirmDialog(page) {
  return page.getByRole('alertdialog').or(page.getByRole('dialog')).filter({ hasText: 'Eliminar pedidos' })
}

function dashboardSteps(page) {
  const main = page.getByRole('main')
  return [
    {
      name: 'The dashboard shows its figures, chart and latest orders',
      run: async () => {
        await expect(page.getByRole('heading', { level: 1, name: 'Panel', exact: true })).toBeVisible({ timeout: TIMEOUT })
        for (const section of SECTIONS) await expect(main.getByRole('heading', { level: 2, name: section })).toBeVisible()
        for (const figure of FIGURES) await expect(main.getByText(figure, { exact: true }).first()).toBeVisible()
        await expect(bodyRows(page, LATEST_TABLE)).toHaveCount(PAGE_ROWS)
      },
    },
  ]
}

function listSteps(page, adapter, check) {
  const search = page.getByRole('searchbox', { name: 'Buscar pedido' }).or(page.getByRole('textbox', { name: 'Buscar pedido' }))
  const filter = page.getByRole('combobox', { name: /Filtrar por estado/ })
  const rows = bodyRows(page, ORDERS_TABLE)
  return [
    {
      name: 'Navigating to the orders page',
      run: async () => {
        await goTo(page, 'Pedidos', 'Pedidos')
        await expect(rows).toHaveCount(PAGE_ROWS)
        await check('orders')
      },
    },
    {
      name: 'Searching narrows the table',
      run: async () => {
        await search.fill(SEARCH)
        await expect(rows).toHaveCount(SEARCH_MATCHES, { timeout: TIMEOUT })
        await expect(rows.filter({ hasText: SEARCH })).toHaveCount(SEARCH_MATCHES)
        await search.fill('')
        await expect(rows).toHaveCount(PAGE_ROWS, { timeout: TIMEOUT })
      },
    },
    {
      name: 'Filtering by status',
      run: async () => {
        await adapter.chooseOption(page, filter, 'Enviado')
        await expect(rows.filter({ hasText: 'Enviado' })).toHaveCount(PAGE_ROWS, { timeout: TIMEOUT })
        await adapter.chooseOption(page, filter, 'Todos')
        await expect(rows.first()).toContainText(FIRST_SEEDED, { timeout: TIMEOUT })
      },
    },
  ]
}

function formSteps(page, adapter, check) {
  const dialog = page.getByRole('dialog', { name: 'Nuevo pedido' })
  const submit = dialog.getByRole('button', { name: 'Añadir pedido' })
  const customer = dialog.getByRole('textbox', { name: /Cliente/ })
  const amount = dialog.getByRole('textbox', { name: /Importe/ }).or(dialog.getByRole('spinbutton', { name: /Importe/ }))
  return [
    {
      name: 'Submitting the new order empty flags the errors',
      run: async () => {
        await page.getByRole('button', { name: 'Nuevo pedido', exact: true }).click()
        await expect(dialog).toBeVisible({ timeout: TIMEOUT })
        await submit.click()
        await expect(dialog.getByText('Escribe el nombre del cliente', { exact: false })).toBeVisible({ timeout: TIMEOUT })
        await expect(dialog.getByText('Escribe un correo válido', { exact: false })).toBeVisible()
        await expect(dialog.getByText('Elige el estado del pedido', { exact: false })).toBeVisible()
        await expect(customer).toHaveAttribute('aria-invalid', 'true')
        await check('errors')
      },
    },
    {
      name: 'A valid order enters the table',
      run: async () => {
        await customer.fill(NEW_CUSTOMER)
        await dialog.getByRole('textbox', { name: /Correo/ }).fill(NEW_EMAIL)
        await amount.fill(NEW_AMOUNT)
        await adapter.chooseOption(page, dialog.getByRole('combobox', { name: /^Estado/ }), 'Pagado')
        await submit.click()
        await expect(dialog).toBeHidden({ timeout: TIMEOUT })
        await expect(bodyRows(page, ORDERS_TABLE).first()).toContainText(NEW_CUSTOMER)
        await expectNotice(page, 'Pedido añadido.')
      },
    },
  ]
}

function tableSteps(page, adapter, check) {
  const rows = bodyRows(page, ORDERS_TABLE)
  const header = table(page, ORDERS_TABLE).getByRole('columnheader', { name: /^Importe/ })
  return [
    {
      name: 'Sorting by amount, ascending and descending',
      run: async () => {
        await adapter.sortBy(header)
        await expect(header).toHaveAttribute('aria-sort', 'ascending', { timeout: TIMEOUT })
        expect(await firstRowText(page, ORDERS_TABLE)).toMatch(LOWEST_AMOUNT)
        await adapter.sortBy(header)
        await expect(header).toHaveAttribute('aria-sort', 'descending', { timeout: TIMEOUT })
        expect(await firstRowText(page, ORDERS_TABLE)).toMatch(HIGHEST_AMOUNT)
      },
    },
    {
      name: 'Going to the next page',
      run: async () => {
        const before = await firstRowText(page, ORDERS_TABLE)
        await page.getByRole('button', { name: /^Página siguiente/ }).click()
        await expect.poll(() => firstRowText(page, ORDERS_TABLE), { timeout: TIMEOUT }).not.toBe(before)
        await expect(rows).toHaveCount(PAGE_ROWS)
      },
    },
    {
      name: 'Deleting two selected orders',
      run: async () => {
        const before = await firstRowText(page, ORDERS_TABLE)
        await tick(rows.nth(0).getByRole('checkbox'))
        await tick(rows.nth(1).getByRole('checkbox'))
        await page.getByRole('button', { name: /^Eliminar seleccionados/ }).click()
        await expect(confirmDialog(page)).toBeVisible({ timeout: TIMEOUT })
        await expect(confirmDialog(page)).toContainText('¿Eliminar 2 pedidos?')
        await check('confirm')
        await confirmDialog(page).getByRole('button', { name: 'Eliminar', exact: true }).click()
        await expect(confirmDialog(page)).toBeHidden({ timeout: TIMEOUT })
        await expectNotice(page, '2 pedidos eliminados.')
        await expect.poll(() => firstRowText(page, ORDERS_TABLE), { timeout: TIMEOUT }).not.toBe(before)
      },
    },
  ]
}

function customerSteps(page, check) {
  const row = bodyRows(page, CUSTOMERS_TABLE).filter({ hasText: FIRST_SEEDED })
  const panel = page.getByRole('dialog', { name: 'Editar cliente' })
  return [
    {
      name: 'Editing a customer in the side panel',
      run: async () => {
        await goTo(page, 'Clientes', 'Clientes')
        await expect(row).toHaveCount(1)
        await expect(row).not.toContainText('VIP')
        await check('customers')
        await row.getByRole('button', { name: `Editar a ${FIRST_SEEDED}` }).click()
        await expect(panel).toBeVisible({ timeout: TIMEOUT })
        await check('panel')
        await panel.getByRole('textbox', { name: /^Ciudad/ }).fill(NEW_CITY)
        await tick(panel.getByRole('checkbox', { name: /Cliente VIP/ }))
        await panel.getByRole('button', { name: 'Guardar', exact: true }).click()
        await expect(panel).toBeHidden({ timeout: TIMEOUT })
        await expect(row).toContainText(NEW_CITY)
        await expect(row).toContainText('VIP')
        await expectNotice(page, 'Cliente guardado.')
      },
    },
  ]
}

function settingsSteps(page, adapter, check) {
  const heading = page.getByRole('heading', { level: 1, name: 'Ajustes', exact: true })
  return [
    {
      name: 'The account menu opens the profile',
      run: async () => {
        // The button is named after what it shows (the user's name); an aria-label on top would contradict the visible text.
        await page.getByRole('button', { name: /Marta Gil$/ }).click()
        await expect(page.getByRole('menu')).toBeVisible({ timeout: TIMEOUT })
        await check('menu')
        await page.getByRole('menuitem', { name: 'Mi perfil' }).click()
        await expect(heading).toBeVisible({ timeout: TIMEOUT })
        await check('settings')
      },
    },
    {
      name: 'Changing and saving the settings',
      run: async () => {
        await page.getByRole('tab', { name: 'Notificaciones' }).click()
        await tick(page.getByRole('switch', { name: 'Resumen semanal' }))
        await page.getByRole('tab', { name: 'Apariencia' }).click()
        await tick(page.getByRole('radio', { name: 'Compacta' }))
        await adapter.chooseOption(page, page.getByRole('combobox', { name: /^Tema/ }), 'Oscuro')
        await check('appearance')
        await page.getByRole('button', { name: 'Guardar ajustes' }).click()
        await expectNotice(page, 'Ajustes guardados.')
      },
    },
    {
      name: 'The dashboard reflects what was done',
      run: async () => {
        await goTo(page, 'Panel', 'Panel')
        await expect(page.getByRole('main')).toContainText(ORDERS_AT_THE_END)
        await expect(bodyRows(page, LATEST_TABLE).first()).toContainText(NEW_CUSTOMER)
      },
    },
  ]
}

function steps(page, adapter, check) {
  return [
    ...dashboardSteps(page),
    ...listSteps(page, adapter, check),
    ...formSteps(page, adapter, check),
    ...tableSteps(page, adapter, check),
    ...customerSteps(page, check),
    ...settingsSteps(page, adapter, check),
  ]
}

function firstLine(error) {
  return String(error instanceof Error ? error.message : error).split('\n')[0]
}

/**
 * Walks through the panel; a step that fails is noted and the next one goes ahead. Escape is pressed after a failure
 * so that a dialog left open does not take the following steps down with it.
 */
export async function exerciseAdmin(page, appId, axeViolations, captureDir) {
  const adapter = ADAPTERS[appId]
  if (adapter === undefined) throw new Error(`There is no walkthrough for the admin panel ${appId}`)
  const axe = []
  const check = async (state) => {
    for (const violation of await axeViolations(page)) axe.push({ ...violation, state })
    if (captureDir !== undefined) await page.screenshot({ path: path.join(captureDir, `admin-${appId}-${state}.png`) })
  }
  for (const violation of await axeViolations(page)) axe.push({ ...violation, state: 'start' })
  const results = []
  for (const step of steps(page, adapter, check)) {
    try {
      await step.run()
      results.push({ name: step.name, ok: true })
    } catch (error) {
      results.push({ name: step.name, ok: false, error: firstLine(error) })
      await page.keyboard.press('Escape')
    }
  }
  return { steps: results, axe }
}
