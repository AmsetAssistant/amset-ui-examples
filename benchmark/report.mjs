/**
 * RESULTS.md from the measured data. Nothing in the tables is written by hand: if a number changes, run
 * `npm run measure -- --write` again. The caveats are fixed text, because they explain the method.
 */
import { installedVersion, measuredAmset, toKb } from './setup.mjs'

export const BUTTON = 'Button'
export const TRIO = 'Button + Select + DatePicker'
export const TABLE = 'Table'
const PIECES = [BUTTON, TRIO, TABLE]
const AMSET = '@amset-ui/react'
const LIBRARIES = [AMSET, 'react-aria-components', 'shadcn/ui', 'HeroUI', 'antd', 'MUI', 'Mantine']

const COMMON = 'Shared by all'

/**
 * The packages measured for each one, for the versions table. The last ones of shadcn, antd, MUI and Mantine are
 * only in their admin panel: the chart, the icons and the notifications each one's documentation points to.
 */
const PACKAGES = {
  [AMSET]: [AMSET],
  'react-aria-components': ['react-aria-components'],
  'shadcn/ui': [
    'shadcn',
    '@base-ui/react',
    'class-variance-authority',
    'cn',
    'lucide-react',
    'react-day-picker',
    'date-fns',
    'tailwindcss',
    '@tailwindcss/vite',
    'tw-animate-css',
    '@fontsource-variable/geist',
    '@tanstack/react-table',
    'recharts',
    'sonner',
    'next-themes',
  ],
  HeroUI: ['@heroui/react'],
  antd: ['antd', '@ant-design/cssinjs', 'dayjs', '@ant-design/icons', '@ant-design/plots'],
  MUI: [
    '@mui/material',
    '@mui/x-date-pickers',
    '@emotion/react',
    '@emotion/styled',
    'dayjs',
    '@mui/icons-material',
    '@mui/x-charts',
  ],
  Mantine: [
    '@mantine/core',
    '@mantine/dates',
    '@mantine/hooks',
    'dayjs',
    '@mantine/notifications',
    '@mantine/charts',
    'recharts',
    '@tabler/icons-react',
  ],
  [COMMON]: ['react', 'react-dom', 'vite', 'playwright', 'axe-core'],
}

const NUMBER = new Intl.NumberFormat('en-US', { maximumFractionDigits: 1, minimumFractionDigits: 1 })
const INTEGER = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })
const BYTES_PER_MB = 1024 * 1024
/** How many file types are named when splitting the disk of a package; the rest is added up together. */
const BREAKDOWN_KINDS = 5
const KIND_NAMES = {
  '.js.map': 'source maps (`.js.map`, for debugging)',
  '.js': 'JavaScript',
  '.json': 'JSON (data, translations and the documentation tools read)',
  '.tsx': 'component source code (`.tsx`)',
  '.ts': 'source code (`.ts`)',
  '.d.ts': 'types (`.d.ts`)',
  '.css': 'style sheets',
}
const AMSET_SOURCES = {
  npm: 'the package published on npm',
  local: 'a local build of the library, not the published package',
}

/** The version of @amset-ui/react is the one that went into the bundles: with `--local` it is not the installed one. */
function versionOf(name) {
  return name === AMSET ? measuredAmset().version : installedVersion(name)
}

/** The versions that were really measured, by library. They travel with the data so the report needs nothing else. */
export function measuredVersions() {
  return Object.entries(PACKAGES).map(([library, packages]) => ({
    library,
    packages: packages.map((name) => ({ name, version: versionOf(name) })),
  }))
}

function kb(bytes) {
  return `${NUMBER.format(toKb(bytes))} KB`
}

function piecesTable(pieces) {
  const header = `| What is asked for | ${LIBRARIES.join(' | ')} |`
  const rule = `|---|${LIBRARIES.map(() => '---:').join('|')}|`
  const rows = PIECES.map((piece) => {
    const measured = pieces.filter((item) => item.piece === piece)
    const lightest = Math.min(...measured.map((item) => item.gzipKb))
    const cells = LIBRARIES.map((library) => {
      const found = measured.find((item) => item.library === library)
      if (found === undefined) return 'not measured'
      const value = `${NUMBER.format(found.gzipKb)} KB`
      return found.gzipKb === lightest ? `**${value}**` : value
    })
    return `| \`${piece}\` | ${cells.join(' | ')} |`
  })
  return [header, rule, ...rows].join('\n')
}

/** The name of a chunk without the hash the bundler adds: `export-pdf-B1x2y3z4.js` is `export-pdf`. */
function chunkName(file) {
  return file.replace(/\.js$/u, '').replace(/-[\w-]{8}$/u, '')
}

/** What a piece leaves for later: how much, and in which files, so it can be checked. */
function deferredNotes(pieces) {
  const lines = pieces
    .filter((item) => item.deferred.length > 0)
    .map((item) => {
      const later = item.deferred.toSorted((first, second) => second.gzipKb - first.gzipKb)
      const files = later.map((chunk) => `\`${chunkName(chunk.file)}\` (${NUMBER.format(chunk.gzipKb)} KB)`).join(', ')
      const rest = NUMBER.format(item.gzipKb - item.onLoadGzipKb)
      return `- \`${item.piece}\` from ${item.library}: **${NUMBER.format(item.onLoadGzipKb)} KB on load**. The other ${rest} KB go in separate files the browser only asks for when they are used: ${files}.`
    })
  if (lines.length === 0) return 'No piece leaves anything for later: everything that weighs is downloaded on load.'
  return `${lines.join('\n')}\n\nIn every other piece, everything that weighs is downloaded on load.`
}

function loadTotal(app) {
  return app.onLoad.html.gzip + app.onLoad.js.gzip + app.onLoad.css.gzip
}

function appsTable(apps) {
  const base = apps.results.find((app) => app.baseline)
  const header =
    '| App | Total on load (gzip) | Over the baseline | JS (gzip) | CSS (gzip) | HTML (gzip) | Uncompressed JS (what gets parsed) | After using all of it (gzip) | Hydration, median (min–max) | Walkthrough | axe |'
  const rule = '|---|---:|---:|---:|---:|---:|---:|---:|---:|:---:|:---:|'
  const rows = apps.results.map((app) => {
    const total = loadTotal(app)
    const afterUse = app.afterUse.html.gzip + app.afterUse.js.gzip + app.afterUse.css.gzip
    const steps = app.behaviour.steps
    const passed = steps.filter((step) => step.ok).length
    const name = app.id === 'amset' ? `**${app.name}**` : app.name
    return [
      name,
      kb(total),
      app.baseline || base === undefined ? '—' : `+${kb(total - loadTotal(base))}`,
      kb(app.onLoad.js.gzip),
      kb(app.onLoad.css.gzip),
      kb(app.onLoad.html.gzip),
      kb(app.onLoad.js.raw),
      kb(afterUse),
      `${INTEGER.format(app.hydrationMs)} ms (${INTEGER.format(app.hydrationRangeMs[0])}–${INTEGER.format(app.hydrationRangeMs[1])})`,
      app.baseline ? '—' : `${String(passed)}/${String(steps.length)}`,
      app.behaviour.axe.length === 0 ? '0' : String(app.behaviour.axe.reduce((sum, item) => sum + item.nodes, 0)),
    ].join(' | ')
  })
  return [header, rule, ...rows.map((row) => `| ${row} |`)].join('\n')
}

function failures(apps, what = 'app') {
  const lines = []
  for (const app of apps.results) {
    for (const step of app.behaviour.steps.filter((item) => !item.ok)) lines.push(`- ${app.name}, “${step.name}”: ${step.error}`)
    for (const issue of app.behaviour.axe) lines.push(`- ${app.name}, axe \`${issue.id}\` (${issue.state}): ${String(issue.nodes)} nodes`)
    for (const error of app.hydrationErrors) lines.push(`- ${app.name}, hydration: ${error}`)
    for (const error of app.consoleErrors) lines.push(`- ${app.name}, console: ${error}`)
  }
  if (lines.length > 0) return lines.join('\n')
  return `None: every ${what} passes the whole walkthrough, axe finds nothing and there are no hydration warnings or console errors.`
}

/** Fonts are kept out of the total: each app that ships one says how much it downloads. */
function fontNotes(apps) {
  const lines = apps.results
    .filter((app) => app.onLoad.font.raw > 0)
    .map((app) => `${app.name} also downloads ${kb(app.onLoad.font.raw)} of its default font, which are not in the total`)
  if (lines.length === 0) return ''
  return `\n${lines.join('. ')}: a \`.woff2\` is already compressed, and a project built with any of the others that wanted its own font would download it just the same.\n`
}

function megabytes(bytes) {
  return `${NUMBER.format(bytes / BYTES_PER_MB)} MB`
}

function installTable(install) {
  const rows = install.results.map((item) => {
    const name = item.library === AMSET ? `**${item.library}**` : item.library
    const peer = item.reactPeer === null ? 'not declared' : `\`${item.reactPeer.replaceAll('|', '\\|')}\``
    return `| ${name} | ${item.packages.join(', ')} | ${INTEGER.format(item.count)} | ${megabytes(item.bytes)} | ${peer} |`
  })
  return ['| Library | What npm is asked for | Packages that arrive | On disk | React it accepts |', '|---|---|---:|---:|---|', ...rows].join('\n')
}

/** What the disk of a package is made of: its largest file types and, together, everything else. */
function breakdownNote(item) {
  const top = item.breakdown.slice(0, BREAKDOWN_KINDS)
  const rest = item.breakdown.slice(BREAKDOWN_KINDS).reduce((sum, entry) => sum + entry.bytes, 0)
  const parts = top.map((entry) => `${megabytes(entry.bytes)} of ${KIND_NAMES[entry.kind] ?? `\`${entry.kind}\` files`}`)
  return `- **What the ${megabytes(item.bytes)} of ${item.library} are made of**: ${parts.join(', ')} and ${megabytes(rest)} of everything else. That is what it takes once installed; the browser only gets what is imported, which are the figures above.`
}

function withoutNote(item) {
  const { name, count, bytes } = item.without
  return `- **${item.library} has no package of its own**: the list is the one its installer writes into the project's \`package.json\`, with Tailwind and its Vite plugin. The \`${name}\` package is the installer itself and it is on the list because the style sheet it generates imports one of its files. Without it there would be ${INTEGER.format(count)} packages and ${megabytes(bytes)}.`
}

function installNotes(install) {
  const notes = []
  for (const item of install.results) {
    if (item.breakdown !== undefined) notes.push(breakdownNote(item))
    if (item.without !== undefined) notes.push(withoutNote(item))
  }
  return notes.join('\n')
}

function installSection(install) {
  if (install === null) return '## What gets installed\n\nNot measured in this run (`--pieces`).\n'
  return `## What gets installed

What \`npm install\` leaves in \`node_modules\` to build the screen above with each one. An empty folder with React and
the packages in the table at the measured version, npm ${install.npm} on ${install.platform}, without running install scripts. What
React takes on its own (${INTEGER.format(install.base.count)} packages, ${megabytes(install.base.bytes)}) is subtracted from every figure. @amset-ui/react is
always installed from npm here, also when the bundles are measured with a local build.

${installTable(install)}

- **Packages that arrive**: everything npm installs, with the dependencies of the dependencies. Each one is code by
  another author that enters the project and has to be kept up to date.
- **On disk**: the sum of the size of the files in \`node_modules\`. It is not what reaches the browser (that is the two
  tables above): it is what is downloaded on install and what it takes in every copy of the project and every CI build.
- **React it accepts**: the \`peerDependencies.react\` of the main package, exactly as published.
${installNotes(install)}
`
}

function versionsTable(versions) {
  const rows = versions.map(
    (entry) => `| ${entry.library} | ${entry.packages.map((item) => `${item.name} ${item.version}`).join(', ')} |`,
  )
  return ['| Library | Measured packages |', '|---|---|', ...rows].join('\n')
}

function versionIn(versions, name) {
  for (const entry of versions) {
    const found = entry.packages.find((item) => item.name === name)
    if (found !== undefined) return found.version
  }
  throw new Error(`The measured versions do not include ${name}`)
}

function environmentLine(environment) {
  const chromium = environment.chromium === null ? '' : `, Chromium ${environment.chromium}`
  return `${environment.cpu}, ${String(environment.threads)} threads, Node ${environment.node}, ${environment.platform}${chromium}`
}

function appsSection(apps) {
  if (apps === null) return '## Equivalent apps\n\nNot measured in this run (`--pieces`).\n'
  return `## Equivalent apps

The same screen with each library: a form with validation (customer, email, amount, date and status), a table of 23
orders sortable by customer and amount and paginated 5 at a time, and a confirmation dialog before deleting. It is
rendered on the server (\`renderToString\`) and hydrated by the browser. The logic (data, validation, sorting, texts) is
the same file for all of them; the only thing that changes is the library.

${appsTable(apps)}
${fontNotes(apps)}
- **Total on load**: the HTML + JS + CSS the page downloads until it is hydrated, gzipped here (the test server serves
  it uncompressed).
- **Over the baseline**: the total minus the one of “React, no library”, a page that only hydrates a heading with React
  and react-dom. It is what the library adds plus the code of the screen, which is the same for all of them.
- **Uncompressed JS**: the bytes the JavaScript engine has to parse and compile.
- **After using all of it**: what has been downloaded after walking through the whole screen. If it equals the load
  figure, the library leaves nothing for later.
- **Hydration**: from just before \`hydrateRoot\` to the first effect of the root, with the CPU throttled ×${String(apps.cpuSlowdown)} through
  CDP. Median of ${String(apps.runs)} loads in fresh contexts, no cache, in interleaved rounds (one load of each app per round) so
  a load spike on the machine is spread across all of them.
- **Walkthrough**: the six steps of the same script (\`exercise.mjs\`), finding each control by its role and its
  accessible name.
- **axe**: nodes failing WCAG 2.1 A/AA in three states (on load, with the form errors showing and with the dialog
  open), with the screen still (no animations halfway).

### Failures and warnings

${failures(apps)}
`
}

/** The steps of the walkthrough as a numbered list, taken from the first panel that ran it: they are the same for all. */
function walkthroughSteps(admins) {
  const walked = admins.results.find((app) => !app.baseline)
  if (walked === undefined) return ''
  return walked.behaviour.steps.map((step, index) => `  ${String(index + 1)}. ${step.name}`).join('\n')
}

function adminsSection(admins) {
  if (admins === null || admins === undefined) return '## Full admin panels\n\nNot measured in this run (`--pieces`).\n'
  return `## Full admin panels

The screen above is one form and one table. This is a whole admin panel built with each library, which is what they
are used for: a shell with a side navigation, a top bar and an account menu; a dashboard with four figures, a chart of
revenue by month, a breakdown by status and the latest orders; an orders page with search, a status filter, a sortable
and paginated table with row selection, a dialog to add an order with validation and a confirmation before deleting; a
customers page with a side panel to edit one; and a settings page with tabs, switches, a radio group and a notification
on saving. Data, state, validation, routing and texts are the same files for all of them (\`admin/shared\`); the only
thing that changes is the library. Each one uses its own pieces for everything it has and, where it has none (the
chart, the icons, the notifications), the companion its own documentation points to: which ones is in the versions
table and in the README.

${appsTable(admins)}
${fontNotes(admins)}
The columns are the ones of the table above, measured the same way (${String(admins.runs)} loads, CPU ×${String(admins.cpuSlowdown)}), with the same
baseline: a page that only hydrates a heading. What changes:

- **Walkthrough**: the steps of \`exercise-admin.mjs\`, each control found by its role and its accessible name:

${walkthroughSteps(admins)}

- **axe**: nodes failing WCAG 2.1 A/AA in nine states: on load, the orders page, the new order dialog with its errors,
  the delete confirmation, the customers page, the side panel, the account menu, the settings page and its appearance
  tab.

### Failures and warnings

${failures(admins, 'panel')}
`
}

export function renderReport(data) {
  return `# Weight benchmark results

Measured on ${data.date} on this machine: ${environmentLine(data.environment)}. @amset-ui/react ${data.amset.version} is
${AMSET_SOURCES[data.amset.source]}. Bundler: Vite ${versionIn(data.versions, 'vite')} in production mode (with its default minifier),
the same for all of them and with the same settings. The numbers belong to THIS setup: another bundler, another version
or another way of importing will give different ones. Reproduce them with \`npm ci && npm run measure\` in this folder;
the raw data behind every table is in \`results.json\`.

## Single pieces

Gzip of everything that ends up in the bundle (JS and extracted CSS) of someone who imports and uses only what is asked
for. React is left out: it belongs to the project of whoever installs. In bold, the lowest figure in each row.

${piecesTable(data.pieces)}

The table counts everything that comes out of the bundle, including what a library loads later with an \`import()\`:

${deferredNotes(data.pieces)}

- shadcn/ui: the components its installer copies (\`apps/shadcn/components/ui\`) are measured untouched. The date picker
  is the one in its documentation (\`Popover\` + \`Calendar\` + \`format\` from date-fns) and the table, the one in its
  data table guide (its \`Table\` + TanStack Table with sorting, filtering and pagination).
- MUI: \`Select\` goes with \`MenuItem\`, which it needs to have options, and \`DatePicker\` (from MUI X) with
  \`LocalizationProvider\` and the dayjs adapter, without which it does not work. Its \`Table\` is the set of pieces its
  own sortable, paginated table example asks for (\`TableHead\`, \`TableBody\`, \`TableRow\`, \`TableCell\`,
  \`TableSortLabel\`, \`TablePagination\`); the sorting and paginating logic is not included.
- Mantine: all of them carry \`MantineProvider\`, without which nothing renders. Its CSS is measured component by
  component, only the sheets of what stays in the bundle plus its three global ones; with its whole \`styles.css\` it
  would weigh more. Its \`Table\` is \`Table\` + \`Pagination\`: it neither sorts nor paginates on its own.

${appsSection(data.apps)}
${adminsSection(data.admins)}
${installSection(data.install)}
## Versions

${versionsTable(data.versions)}

## What these tables do not say

- **It is not a feature comparison.** \`Table\` from @amset-ui/react sorts, filters, groups, virtualises, edits in the
  cell and exports to PDF and Excel, and that is why it weighs more than all of them except antd's, which sorts, filters
  and paginates. The ones from react-aria-components and HeroUI sort and let you select rows; the ones from shadcn, MUI
  and Mantine are the rendered table, and the rest comes from another piece or from whoever uses it. Someone who only
  wants to render rows pays with @amset-ui/react for weight they will not use. What is measured is weight.
- **The CSS of HeroUI and shadcn is not in the single pieces**: it comes out of Tailwind in each application's build,
  and react-aria-components ships no styles. The shadcn one is in its equivalent app, which sets Tailwind up the way its
  installer leaves it.
- **react-aria-components and HeroUI have no equivalent app.** The first one ships no styles: they would have to be
  written, and that work would be measured instead of the library. The HeroUI one has not been built.
- **shadcn is not a package**: its installer copies the code of each component into the project. What is measured is
  what it generates today with its default configuration (\`base-nova\` style: Base UI, \`cva\`, \`cn\`, lucide,
  \`react-day-picker\` and \`date-fns\`), untouched; where each file comes from is in \`apps/shadcn/ORIGIN.md\`. Another
  style or another base (Radix) would give other figures.
- **MUI and antd put the CSS inside the JS** (Emotion and its CSS-in-JS engine). In the apps, antd also writes it into
  the server HTML with \`extractStyle\`, as it documents, and MUI leaves it in \`<style>\` tags inside the HTML with
  Emotion: that is why their HTML weighs more than the others'.
- **The Mantine, antd and shadcn apps change their theme**: with the default one they fail AA contrast (axe: Mantine,
  white text on its blue at 3.55:1 and errors in red at 3.28:1; antd, the placeholder text at 1.83:1, the primary button
  and the danger text; shadcn, its destructive button, red on that same red at 10%, at 4.0:1 in the table and 3.82:1 in
  the dialog). It is fixed with their own theme settings (\`primaryShade\` and the error variable in Mantine, three
  tokens in antd, the \`--destructive\` variable in shadcn). The weight it adds is negligible, but it is stated.
- **The screen is in Spanish, on purpose.** Every library has to be told a language other than its default, which is
  part of what a real project does. Since 0.46 the texts of @amset-ui/react come out in English unless told otherwise,
  so its app sits inside \`LocaleProvider locale="es-ES"\`; Spanish ships inside each component and no separate
  catalogue is loaded. The others carry their own locale provider too.
- **antd cannot be walked entirely by role**: the list you see has no \`role=option\` (the accessible one is a hidden
  copy that only exposes part of the options). The script clicks the option by its class; it is the only exception and
  it is in \`exercise.mjs\` and, for the panel, in \`exercise-admin.mjs\`. Besides, the required asterisk becomes part of each field's name (“* Cliente”) and the
  buttons of its number field are announced in English even though the language is Spanish.
- **The panels change a few more things for contrast, and each change is in the code with its reason.** MUI: the
  \`contrastThreshold\` of its palette at 4.5 and a darker gray for the avatar. Mantine: \`primaryShade\`, the \`dot\`
  variant of its badge, the \`filled\` variant of the navigation links and \`withInitialFocusPlaceholder={false}\` in the
  menu, which axe flags as a menu with a child that is not an item. antd: its blue, green and gold from a darker step
  of its own palette, the pale backgrounds of the tags and the hover of the primary button. shadcn:
  \`--muted-foreground\` and \`--destructive\` one step darker, which also darkens every muted text of the panel. Where a
  library ships a piece with an English accessible name (the close button of a dialog, the toggle of the sidebar, the
  region of the notices), the panel gives it a Spanish name or, when \`admin/shared\` has no Spanish text for it, takes
  the button out and leaves Cancel to close.
- **Each panel brings its own companions, and they weigh.** The chart is \`@mui/x-charts\` in MUI, \`@mantine/charts\`
  (recharts) in Mantine, \`@ant-design/plots\` in antd and \`recharts\` behind the \`chart\` of shadcn; @amset-ui/react draws
  it with its own \`BarChart\` and brings no extra package. The icons are \`lucide-react\`, \`@mui/icons-material\`,
  \`@tabler/icons-react\` and \`@ant-design/icons\`. A bigger gap between two panels can come from one of those and not
  from the library itself: the versions table lists them all.
- **@amset-ui/react renders the table as a \`grid\`**: it is sorted by pressing the header itself, which is what that
  ARIA pattern asks for. MUI, Mantine and shadcn put a button inside the header. Both are valid.
- **Hydration time depends on the machine** and varies between runs: it is good for comparing the apps of one run with
  each other, not as an absolute figure. The machine of this measurement is a working one and was not idle (other tasks
  using the CPU); that is why the median and the range are given, and the rounds are interleaved. The weights do not
  depend on that: they come out identical on every run.
- **Not measured**: build time, memory, performance while typing or sorting thousands of rows, or the weight with other
  bundlers (webpack, Turbopack, esbuild on its own).
`
}
