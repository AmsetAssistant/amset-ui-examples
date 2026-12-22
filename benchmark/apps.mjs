/**
 * The equivalent apps: the same screen (a form with validation, a table with sorting and pagination and a confirmation
 * dialog) written with each library, really built and opened in a real Chromium.
 *
 * For each app:
 *   1. Vite builds the client (index.html + JS + CSS) and the server (renderToString), with the same settings.
 *   2. The HTML is rendered on the server and the browser hydrates it, as in an application with SSR.
 *   3. What the page downloads on load (HTML, JS, CSS) is counted, and again after using the whole screen.
 *   4. Hydration is measured `HYDRATION_RUNS` times with the CPU slowed down 4x and the median is reported.
 *   5. The screen is walked through with the same script for all of them, running axe in each state.
 *
 * The screen itself is in Spanish on purpose (see the README): `exercise.mjs` looks for those texts.
 *
 * There are two suites, measured the same way: `apps` is that one screen and `admin` is a whole admin panel (a shell
 * with navigation, a dashboard with a chart, orders, customers and settings), walked through by `exercise-admin.mjs`.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

import AxeBuilder from '@axe-core/playwright'
import tailwindcss from '@tailwindcss/vite'
import { chromium } from 'playwright'
import { build } from 'vite'

import { exerciseAdmin } from './exercise-admin.mjs'
import { exercise } from './exercise.mjs'
import { HERE, SHARED_VITE, WORK_DIR, gzipBytes, mantineStylesAudit } from './setup.mjs'

/**
 * What changes between the two suites: the folder with one app per library, the title of the page, the prefix of
 * its captures and the script that walks through it.
 */
export const SUITES = {
  apps: { id: 'apps', folder: 'apps', title: 'Pedidos', capture: 'app', exercise },
  admin: { id: 'admin', folder: 'admin', title: 'Panel', capture: 'admin', exercise: exerciseAdmin },
}

export const APPS = [
  { id: 'react', name: 'React, no library', baseline: true },
  { id: 'amset', name: '@amset-ui/react' },
  { id: 'shadcn', name: 'shadcn/ui' },
  { id: 'mui', name: 'MUI' },
  { id: 'mantine', name: 'Mantine' },
  { id: 'antd', name: 'antd' },
]

const HYDRATION_RUNS = Number(process.env.HYDRATION_RUNS ?? 15)
const CPU_SLOWDOWN = 4
const AXE_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']
const CONTENT_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
}

/** The only things that change in the build: Mantine checks its sheets and shadcn needs Tailwind, which generates its CSS. */
function pluginsFor(app, onAudit) {
  if (app.id === 'mantine') return [mantineStylesAudit(onAudit)]
  if (app.id === 'shadcn') return [tailwindcss()]
  return []
}

function htmlShell(app, clientEntry, suite) {
  return `<!doctype html>
<html lang="es" data-theme="light">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${suite.title} · ${app.name}</title>
    <!--app-head-->
  </head>
  <body>
    <div id="root"><!--app-html--></div>
    <script type="module" src="${clientEntry}"></script>
  </body>
</html>
`
}

/** Each suite has its own shadcn project, so `@/components/ui/...` points at the one of the suite being built. */
function viteFor(suite) {
  const alias = { ...SHARED_VITE.resolve.alias, '@': path.join(HERE, suite.folder, 'shadcn') }
  return { ...SHARED_VITE, resolve: { alias } }
}

export async function buildApp(app, suite = SUITES.apps) {
  const appRoot = path.join(WORK_DIR, suite.folder, app.id)
  const source = path.join(HERE, suite.folder, app.id)
  const shared = viteFor(suite)
  mkdirSync(appRoot, { recursive: true })
  const clientEntry = path.relative(appRoot, path.join(source, 'client.tsx')).replaceAll('\\', '/')
  writeFileSync(path.join(appRoot, 'index.html'), htmlShell(app, clientEntry, suite))
  const outDir = path.join(appRoot, 'dist')
  let audit = null
  const plugins = pluginsFor(app, (result) => { audit = result })
  await build({ ...shared, root: appRoot, plugins, build: { outDir, emptyOutDir: true } })
  if (audit !== null && (audit.missing.length > 0 || audit.extra.length > 0)) {
    const list = (names) => (names.length === 0 ? '-' : names.join(', '))
    throw new Error(`The Mantine sheets do not match what the app uses. Missing: ${list(audit.missing)}. Extra: ${list(audit.extra)}`)
  }
  const serverDir = path.join(appRoot, 'server')
  await build({
    ...shared,
    root: appRoot,
    ssr: { noExternal: true },
    build: {
      ssr: path.join(source, 'server.tsx'),
      outDir: serverDir,
      emptyOutDir: true,
      minify: false,
      rolldownOptions: { output: { format: 'es', entryFileNames: 'server.mjs' } },
    },
  })
  const { render } = await import(pathToFileURL(path.join(serverDir, 'server.mjs')).href)
  const { html, head } = render()
  const indexPath = path.join(outDir, 'index.html')
  const page = readFileSync(indexPath, 'utf8').replace('<!--app-head-->', head).replace('<!--app-html-->', html)
  writeFileSync(indexPath, page)
  return outDir
}

export function serve(directory) {
  const server = createServer((request, response) => {
    const pathname = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname)
    const file = path.join(directory, pathname === '/' ? 'index.html' : pathname)
    if (!file.startsWith(directory)) {
      response.writeHead(403).end()
      return
    }
    try {
      const body = readFileSync(file)
      response.writeHead(200, { 'content-type': CONTENT_TYPES[path.extname(file)] ?? 'application/octet-stream' })
      response.end(body)
    } catch {
      response.writeHead(404).end()
    }
  })
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const address = server.address()
      resolve({ url: `http://127.0.0.1:${String(address.port)}/`, close: () => server.close() })
    })
  })
}

const KIND_BY_EXTENSION = { '.js': 'js', '.css': 'css', '.html': 'html', '.woff2': 'font' }

/**
 * What the browser has really requested. The server sends everything uncompressed, so gzip is computed here. Fonts
 * are noted apart and stay out of the total: a `.woff2` is already compressed and only one of the apps brings one.
 */
function recordTransfers(page) {
  const transfers = new Map()
  page.on('response', async (response) => {
    const url = new URL(response.url())
    const extension = path.extname(url.pathname) || '.html'
    const kind = KIND_BY_EXTENSION[extension]
    if (kind === undefined) return
    try {
      const body = await response.body()
      transfers.set(url.pathname, { kind, raw: body.length, gzip: gzipBytes(body) })
    } catch (error) {
      throw new Error(`Could not read ${url.pathname}: ${String(error)}`, { cause: error })
    }
  })
  return transfers
}

function sumTransfers(transfers) {
  const empty = () => ({ raw: 0, gzip: 0 })
  const totals = { html: empty(), js: empty(), css: empty(), font: empty(), files: transfers.size }
  for (const transfer of transfers.values()) {
    totals[transfer.kind].raw += transfer.raw
    totals[transfer.kind].gzip += transfer.gzip
  }
  return totals
}

async function waitForHydration(page) {
  await page.waitForFunction(() => performance.getEntriesByName('hydration:end').length > 0)
  return page.evaluate(() => {
    const [start] = performance.getEntriesByName('hydration:start')
    const [end] = performance.getEntriesByName('hydration:end')
    return { hydrationMs: end.startTime - start.startTime, interactiveMs: end.startTime, errors: globalThis.__hydrationErrors }
  })
}

function median(values) {
  const sorted = [...values].sort((a, b) => a - b)
  const middle = Math.floor(sorted.length / 2)
  return sorted.length % 2 === 0 ? (sorted[middle - 1] + sorted[middle]) / 2 : sorted[middle]
}

async function hydrateOnce(browser, url) {
  const context = await browser.newContext()
  try {
    const page = await context.newPage()
    const cdp = await context.newCDPSession(page)
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU_SLOWDOWN })
    await page.goto(url, { waitUntil: 'load' })
    return await waitForHydration(page)
  } finally {
    await context.close()
  }
}

function summarizeHydration(samples) {
  const hydration = samples.map((sample) => sample.hydrationMs)
  return {
    hydrationMs: median(hydration),
    hydrationRangeMs: [Math.min(...hydration), Math.max(...hydration)],
    interactiveMs: median(samples.map((sample) => sample.interactiveMs)),
    hydrationErrors: [...new Set(samples.flatMap((sample) => sample.errors))],
  }
}

/**
 * Interleaved rounds: each one loads every app ONCE. If the machine gets busy halfway through (another task, the
 * antivirus), the hit is shared by all of them instead of landing on whichever one was being measured at that moment.
 */
async function measureHydration(browser, servers) {
  const samples = new Map(servers.map(({ app }) => [app.id, []]))
  for (let run = 0; run < HYDRATION_RUNS; run += 1) {
    for (const { app, url } of servers) samples.get(app.id).push(await hydrateOnce(browser, url))
  }
  return new Map([...samples].map(([id, list]) => [id, summarizeHydration(list)]))
}

const STILL_CHECKS = 3
const STILL_INTERVAL_MS = 100
const STILL_MAX_TRIES = 100

/**
 * Runs in the page. "Still" means no finite animation running for several checks IN A ROW: some libraries (the
 * Mantine modal) chain the steps of a fade with timers, and between two steps there is an instant with no animation
 * at all that does not mean it has finished.
 */
async function waitUntilStill({ checks, intervalMs, maxTries }) {
  const moving = () =>
    globalThis.document
      .getAnimations()
      .some((animation) => animation.playState === 'running' && animation.effect?.getComputedTiming().iterations !== Infinity)
  let calm = 0
  for (let tries = 0; calm < checks; tries += 1) {
    if (tries === maxTries) throw new Error('The screen never settles: some animations do not finish')
    await new Promise((resolve) => setTimeout(resolve, intervalMs))
    calm = moving() ? 0 : calm + 1
  }
}

/**
 * axe runs with the screen still: halfway through a fade-in it measures intermediate colours and reports contrasts
 * the user never sees. It waits until no animation is left running, the same for all of them.
 */
async function axeViolations(page) {
  await page.evaluate(waitUntilStill, { checks: STILL_CHECKS, intervalMs: STILL_INTERVAL_MS, maxTries: STILL_MAX_TRIES })
  const result = await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze()
  return result.violations.map((violation) => ({
    id: violation.id,
    nodes: violation.nodes.length,
    targets: violation.nodes.map((node) => node.target.join(' ')),
    summary: violation.nodes[0]?.failureSummary?.split('\n').slice(0, 2).join(' ') ?? '',
  }))
}

async function walkWholeScreen(browser, url, app, suite, captureDir) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } })
  const page = await context.newPage()
  const consoleErrors = []
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text())
  })
  page.on('pageerror', (error) => consoleErrors.push(error.message))
  const transfers = recordTransfers(page)
  await page.goto(url, { waitUntil: 'networkidle' })
  await waitForHydration(page)
  const onLoad = sumTransfers(transfers)
  if (captureDir !== undefined) {
    await page.screenshot({ path: path.join(captureDir, `${suite.capture}-${app.id}.png`), fullPage: true })
  }
  const behaviour = app.baseline
    ? { steps: [], axe: await axeViolations(page) }
    : await suite.exercise(page, app.id, axeViolations, captureDir)
  await page.waitForLoadState('networkidle')
  const afterUse = sumTransfers(transfers)
  await context.close()
  return { onLoad, afterUse, behaviour, consoleErrors }
}

/**
 * `only` narrows the run to some libraries (and the baseline, which is always there to compare against): it is for
 * working on one app, not for publishing figures.
 */
export async function measureApps({ suite = SUITES.apps, only = [], captureDir, onProgress }) {
  const chosen = APPS.filter((app) => only.length === 0 || app.baseline === true || only.includes(app.id))
  const browser = await chromium.launch()
  const browserVersion = browser.version()
  const servers = []
  try {
    for (const app of chosen) {
      onProgress?.(`building ${app.name}`)
      const server = await serve(await buildApp(app, suite))
      servers.push({ app, ...server })
    }
    onProgress?.(`hydrating, ${String(HYDRATION_RUNS)} rounds`)
    const hydration = await measureHydration(browser, servers)
    const results = []
    for (const { app, url } of servers) {
      onProgress?.(`walking through ${app.name}`)
      const usage = await walkWholeScreen(browser, url, app, suite, captureDir)
      results.push({ id: app.id, name: app.name, baseline: app.baseline === true, ...hydration.get(app.id), ...usage })
    }
    return { runs: HYDRATION_RUNS, cpuSlowdown: CPU_SLOWDOWN, chromium: browserVersion, results }
  } finally {
    for (const server of servers) server.close()
    await browser.close()
  }
}
