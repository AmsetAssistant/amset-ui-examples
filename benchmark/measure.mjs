/**
 * How much @amset-ui/react weighs next to its alternatives, in four measures:
 *
 *   1. Single pieces: the gzip of what ends up in the bundle of someone who asks each library for THE SAME thing
 *      (Button; Button + Select + DatePicker; Table). Vite in production mode, gzip, React left out: it belongs to
 *      the project.
 *   2. Equivalent apps: the same screen built with each library, built for real and opened in a real Chromium (see
 *      `apps.mjs`).
 *   3. Full admin panels: a whole panel (shell, dashboard with a chart, orders, customers, settings) built with each
 *      library and measured exactly like the apps of measure 2 (see `apps.mjs` and `exercise-admin.mjs`).
 *   4. What gets installed: the packages and the disk `npm install` leaves with each one, and which React it accepts
 *      (see `install.mjs`).
 *
 *   npm ci && npx playwright install chromium && npm run measure
 *
 * Options: --json (the raw data), --write (rewrites RESULTS.md and results.json), --pieces (measure 1 only),
 * --admins (measure 3 only), --install (measure 4 only, to look at it on its own), --only amset,mui (in measures 2 and
 * 3, only those libraries and the baseline: for working on one app), --local (weigh the local build of the library
 * instead of the package published on npm; only inside the library repository).
 */
import { cpus } from 'node:os'
import { writeFileSync } from 'node:fs'
import path from 'node:path'

import { build } from 'vite'

import { SUITES, measureApps } from './apps.mjs'
import { measureInstalls } from './install.mjs'
import { BUTTON, TABLE, TRIO, measuredVersions, renderReport } from './report.mjs'
import { HERE, SHARED_VITE, WORK_DIR, gzipBytes, mantineStylesAudit, measuredAmset, prepareWorkDir, toKb } from './setup.mjs'

const AS_JSON = process.argv.includes('--json')
const WRITE_REPORT = process.argv.includes('--write')
const PIECES_ONLY = process.argv.includes('--pieces')
const INSTALL_ONLY = process.argv.includes('--install')
const ADMINS_ONLY = process.argv.includes('--admins')
const ONLY_FLAG = '--only'
const EXTERNAL = ['react', 'react-dom', 'react/jsx-runtime']
const REPORT_FILE = 'RESULTS.md'
const DATA_FILE = 'results.json'
const JSON_INDENT = 2

/**
 * shadcn is measured with the components its installer copies (`apps/shadcn/components/ui`, see its ORIGIN.md), not
 * with a list of dependencies: what weighs is what those files really import. The date picker is the one in its
 * documentation (`Popover` + `Calendar` + `format` from date-fns) and the table, the one in its data table guide (its
 * `Table` + TanStack Table with sorting, filtering and pagination).
 */
const SHADCN_BUTTON = "import { Button } from '@/components/ui/button'"
const SHADCN_SELECT = 'Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue'
const SHADCN_POPOVER = 'Popover, PopoverContent, PopoverTrigger'
const SHADCN_TABLE = 'Table, TableBody, TableCell, TableHead, TableHeader, TableRow'
const TANSTACK_TABLE = [
  'useTable',
  'tableFeatures',
  'createColumnHelper',
  'rowSortingFeature',
  'rowPaginationFeature',
  'columnFilteringFeature',
  'createSortedRowModel',
  'createPaginatedRowModel',
  'createFilteredRowModel',
  'sortFn_alphanumeric',
  'filterFn_includesString',
].join(', ')
const MUI_PICKERS = [
  "import { DatePicker } from '@mui/x-date-pickers/DatePicker'",
  "import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'",
  "import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'",
]
const MUI_TABLE = 'Table, TableHead, TableBody, TableRow, TableCell, TableSortLabel, TablePagination'

/** Each scenario: the library, what is asked for and the code that imports and uses it. */
const SCENARIOS = [
  { library: '@amset-ui/react', piece: BUTTON, code: "import { Button } from '@amset-ui/react'\nconsole.log(Button)" },
  { library: '@amset-ui/react', piece: TRIO, code: "import { Button, Select, DatePicker } from '@amset-ui/react'\nconsole.log(Button, Select, DatePicker)" },
  { library: '@amset-ui/react', piece: TABLE, code: "import { Table } from '@amset-ui/react'\nconsole.log(Table)" },
  { library: 'react-aria-components', piece: BUTTON, code: "import { Button } from 'react-aria-components'\nconsole.log(Button)" },
  {
    library: 'react-aria-components',
    piece: TRIO,
    code: "import { Button, Select, DatePicker } from 'react-aria-components'\nconsole.log(Button, Select, DatePicker)",
  },
  { library: 'react-aria-components', piece: TABLE, code: "import { Table } from 'react-aria-components'\nconsole.log(Table)" },
  { library: 'shadcn/ui', piece: BUTTON, code: [SHADCN_BUTTON, 'console.log(Button)'].join('\n') },
  {
    library: 'shadcn/ui',
    piece: TRIO,
    code: [
      SHADCN_BUTTON,
      `import { ${SHADCN_SELECT} } from '@/components/ui/select'`,
      `import { ${SHADCN_POPOVER} } from '@/components/ui/popover'`,
      "import { Calendar } from '@/components/ui/calendar'",
      "import { format } from 'date-fns'",
      `console.log(Button, ${SHADCN_SELECT}, ${SHADCN_POPOVER}, Calendar, format)`,
    ].join('\n'),
  },
  {
    library: 'shadcn/ui',
    piece: TABLE,
    code: [
      `import { ${SHADCN_TABLE} } from '@/components/ui/table'`,
      `import { ${TANSTACK_TABLE} } from '@tanstack/react-table'`,
      `console.log(${SHADCN_TABLE}, ${TANSTACK_TABLE})`,
    ].join('\n'),
  },
  { library: 'HeroUI', piece: BUTTON, code: "import { Button } from '@heroui/react'\nconsole.log(Button)" },
  { library: 'HeroUI', piece: TRIO, code: "import { Button, Select, DatePicker } from '@heroui/react'\nconsole.log(Button, Select, DatePicker)" },
  { library: 'HeroUI', piece: TABLE, code: "import { Table } from '@heroui/react'\nconsole.log(Table)" },
  { library: 'antd', piece: BUTTON, code: "import { Button } from 'antd'\nconsole.log(Button)" },
  { library: 'antd', piece: TRIO, code: "import { Button, Select, DatePicker } from 'antd'\nconsole.log(Button, Select, DatePicker)" },
  { library: 'antd', piece: TABLE, code: "import { Table } from 'antd'\nconsole.log(Table)" },
  { library: 'MUI', piece: BUTTON, code: "import { Button } from '@mui/material'\nconsole.log(Button)" },
  {
    library: 'MUI',
    piece: TRIO,
    code: [
      "import { Button, Select, MenuItem } from '@mui/material'",
      ...MUI_PICKERS,
      'console.log(Button, Select, MenuItem, DatePicker, LocalizationProvider, AdapterDayjs)',
    ].join('\n'),
  },
  { library: 'MUI', piece: TABLE, code: `import { ${MUI_TABLE} } from '@mui/material'\nconsole.log(${MUI_TABLE})` },
  { library: 'Mantine', piece: BUTTON, code: "import { MantineProvider, Button } from '@mantine/core'\nconsole.log(MantineProvider, Button)" },
  {
    library: 'Mantine',
    piece: TRIO,
    code: [
      "import { MantineProvider, Button, Select } from '@mantine/core'",
      "import { DatePickerInput } from '@mantine/dates'",
      "import '@mantine/dates/styles.css'",
      'console.log(MantineProvider, Button, Select, DatePickerInput)',
    ].join('\n'),
  },
  {
    library: 'Mantine',
    piece: TABLE,
    code: "import { MantineProvider, Table, Pagination } from '@mantine/core'\nconsole.log(MantineProvider, Table, Pagination)",
  },
]

async function bundle(code, number, plugins = []) {
  const entry = path.join(WORK_DIR, `entry-${String(number)}.js`)
  writeFileSync(entry, code)
  const result = await build({
    ...SHARED_VITE,
    root: HERE,
    plugins,
    build: {
      write: false,
      lib: { entry, formats: ['es'], fileName: 'x' },
      rolldownOptions: { external: EXTERNAL },
    },
  })
  return (Array.isArray(result) ? result[0] : result).output
}

/**
 * Mantine in two passes: the first one tells which components stay in the bundle; the second one imports their
 * sheets and nothing else (see `mantineStylesAudit`), which is what someone after the smallest CSS would do.
 */
async function withMantineSheets(scenario, number) {
  let audit = null
  await bundle(scenario.code, number, [mantineStylesAudit((result) => { audit = result })])
  const sheets = audit.used.map((name) => `import '@mantine/core/styles/${name}.css'`)
  const code = [...sheets, scenario.code].join('\n')
  let check = null
  const output = await bundle(code, number, [mantineStylesAudit((result) => { check = result })])
  if (check.missing.length > 0 || check.extra.length > 0) throw new Error(`The Mantine sheets do not match what ${scenario.piece} uses`)
  return output
}

/**
 * The JS chunks downloaded on load: the entry one and those it imports statically. The ones that only arrive through
 * an `import()` are left out: the browser does not ask for them until the code that needs them runs.
 */
function chunksOnLoad(output) {
  const chunks = new Map(output.filter((file) => file.type === 'chunk').map((chunk) => [chunk.fileName, chunk]))
  const onLoad = new Set()
  const pending = [...chunks.values()].filter((chunk) => chunk.isEntry).map((chunk) => chunk.fileName)
  while (pending.length > 0) {
    const name = pending.pop()
    const chunk = chunks.get(name)
    if (chunk === undefined || onLoad.has(name)) continue
    onLoad.add(name)
    pending.push(...chunk.imports)
  }
  return onLoad
}

async function weigh(scenario, number) {
  const output = scenario.library === 'Mantine' ? await withMantineSheets(scenario, number) : await bundle(scenario.code, number)
  const onLoad = chunksOnLoad(output)
  const sizes = { js: 0, css: 0, deferredJs: 0 }
  const deferred = []
  for (const file of output) {
    const bytes = gzipBytes(file.type === 'chunk' ? file.code : file.source)
    sizes[file.fileName.endsWith('.css') ? 'css' : 'js'] += bytes
    if (file.type !== 'chunk' || onLoad.has(file.fileName)) continue
    sizes.deferredJs += bytes
    deferred.push({ file: file.fileName, gzipKb: toKb(bytes) })
  }
  const total = sizes.js + sizes.css
  return {
    gzipKb: toKb(total),
    jsGzipKb: toKb(sizes.js),
    cssGzipKb: toKb(sizes.css),
    onLoadGzipKb: toKb(total - sizes.deferredJs),
    deferred,
  }
}

async function measurePieces() {
  const pieces = []
  for (const [number, scenario] of SCENARIOS.entries()) {
    const weight = await weigh(scenario, number)
    pieces.push({ library: scenario.library, piece: scenario.piece, ...weight })
    if (!AS_JSON) {
      const line = `${scenario.library.padEnd(24)} ${scenario.piece.padEnd(30)} ${String(weight.gzipKb).padStart(7)} KB gzip`
      console.log(`${line}  (on load ${String(weight.onLoadGzipKb)}, CSS ${String(weight.cssGzipKb)})`)
    }
  }
  return pieces
}

/** The libraries named after `--only`, separated by commas; none means all of them. */
function onlyLibraries() {
  const position = process.argv.indexOf(ONLY_FLAG)
  if (position === -1) return []
  const names = process.argv[position + 1]
  if (names === undefined || names.startsWith('--')) throw new Error(`${ONLY_FLAG} needs the libraries to measure: ${ONLY_FLAG} amset,mui`)
  return names.split(',')
}

function printApps(title, apps) {
  console.log(title)
  for (const app of apps.results) {
    const total = app.onLoad.html.gzip + app.onLoad.js.gzip + app.onLoad.css.gzip
    const passed = app.behaviour.steps.filter((step) => step.ok).length
    console.log(
      `${app.name.padEnd(24)} ${String(toKb(total)).padStart(7)} KB gzip  ` +
        `${String(toKb(app.onLoad.js.raw)).padStart(7)} KB uncompressed JS  ` +
        `hydration ${app.hydrationMs.toFixed(0).padStart(5)} ms  ` +
        `walkthrough ${String(passed)}/${String(app.behaviour.steps.length)}  axe ${String(app.behaviour.axe.length)}`,
    )
  }
}

function printInstalls(install) {
  for (const item of install.results) {
    const megabytes = (item.bytes / 1024 / 1024).toFixed(1)
    console.log(`${item.library.padEnd(24)} ${String(item.count).padStart(5)} packages  ${megabytes.padStart(7)} MB  React ${item.reactPeer ?? 'not declared'}`)
  }
}

function onProgress(message) {
  if (!AS_JSON) console.log(`  ${message}`)
}

/** The machine and the tools of this run: the times depend on them, so they travel with the figures. */
function environment(apps) {
  return {
    cpu: cpus()[0]?.model.trim() ?? 'unknown',
    threads: cpus().length,
    node: process.versions.node,
    platform: process.platform,
    chromium: apps?.chromium ?? null,
  }
}

const only = onlyLibraries()
const PARTIAL = INSTALL_ONLY || ADMINS_ONLY || only.length > 0
if (PARTIAL && WRITE_REPORT) {
  throw new Error('--install, --admins and --only are for looking at one measure on its own: they cannot be combined with --write')
}
prepareWorkDir()
const captureDir = process.env.BENCHMARK_CAPTURES
const pieces = INSTALL_ONLY || ADMINS_ONLY ? [] : await measurePieces()
const withoutBrowser = PIECES_ONLY || INSTALL_ONLY
const apps = withoutBrowser || ADMINS_ONLY ? null : await measureApps({ suite: SUITES.apps, only, captureDir, onProgress })
if (apps !== null && !AS_JSON) printApps('Equivalent apps', apps)
const admins = withoutBrowser ? null : await measureApps({ suite: SUITES.admin, only, captureDir, onProgress })
if (admins !== null && !AS_JSON) printApps('Full admin panels', admins)
const install = PIECES_ONLY || ADMINS_ONLY ? null : await measureInstalls({ onProgress })
if (install !== null && !AS_JSON) printInstalls(install)
const data = {
  date: new Date().toISOString().slice(0, 10),
  amset: measuredAmset(),
  environment: environment(apps ?? admins),
  versions: measuredVersions(),
  pieces,
  apps,
  admins,
  install,
}
if (AS_JSON) console.log(JSON.stringify(data, null, JSON_INDENT))
if (WRITE_REPORT) {
  writeFileSync(path.join(HERE, REPORT_FILE), renderReport(data))
  writeFileSync(path.join(HERE, DATA_FILE), `${JSON.stringify(data, null, JSON_INDENT)}\n`)
  if (!AS_JSON) console.log(`${REPORT_FILE} and ${DATA_FILE} rewritten`)
}
