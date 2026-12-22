# Weight benchmark results

Measured on 2026-12-22 on this machine: Intel(R) Core(TM) i7-8750H CPU @ 2.20GHz, 12 threads, Node 22.23.2, win32, Chromium 153.0.8010.12. @amset-ui/react 0.50.0 is
the package published on npm. Bundler: Vite 8.4.5 in production mode (with its default minifier),
the same for all of them and with the same settings. The numbers belong to THIS setup: another bundler, another version
or another way of importing will give different ones. Reproduce them with `npm ci && npm run measure` in this folder;
the raw data behind every table is in `results.json`.

## Single pieces

Gzip of everything that ends up in the bundle (JS and extracted CSS) of someone who imports and uses only what is asked
for. React is left out: it belongs to the project of whoever installs. In bold, the lowest figure in each row.

| What is asked for | @amset-ui/react | react-aria-components | shadcn/ui | HeroUI | antd | MUI | Mantine |
|---|---:|---:|---:|---:|---:|---:|---:|
| `Button` | **10.9 KB** | 13.8 KB | 16.1 KB | 32.5 KB | 128.8 KB | 39.8 KB | 23.8 KB |
| `Button + Select + DatePicker` | **46.9 KB** | 54.8 KB | 97.1 KB | 93.5 KB | 222.1 KB | 143.9 KB | 98.0 KB |
| `Table` | 115.9 KB | 50.1 KB | **26.5 KB** | 87.6 KB | 281.9 KB | 84.5 KB | 32.3 KB |

The table counts everything that comes out of the bundle, including what a library loads later with an `import()`:

- `Table` from @amset-ui/react: **84.9 KB on load**. The other 31.0 KB go in separate files the browser only asks for when they are used: `editable-cell-pickers` (17.2 KB), `action-menu` (8.0 KB), `export-pdf` (3.1 KB), `xlsx-write` (2.2 KB), `table-menus` (0.4 KB).

In every other piece, everything that weighs is downloaded on load.

- shadcn/ui: the components its installer copies (`apps/shadcn/components/ui`) are measured untouched. The date picker
  is the one in its documentation (`Popover` + `Calendar` + `format` from date-fns) and the table, the one in its
  data table guide (its `Table` + TanStack Table with sorting, filtering and pagination).
- MUI: `Select` goes with `MenuItem`, which it needs to have options, and `DatePicker` (from MUI X) with
  `LocalizationProvider` and the dayjs adapter, without which it does not work. Its `Table` is the set of pieces its
  own sortable, paginated table example asks for (`TableHead`, `TableBody`, `TableRow`, `TableCell`,
  `TableSortLabel`, `TablePagination`); the sorting and paginating logic is not included.
- Mantine: all of them carry `MantineProvider`, without which nothing renders. Its CSS is measured component by
  component, only the sheets of what stays in the bundle plus its three global ones; with its whole `styles.css` it
  would weigh more. Its `Table` is `Table` + `Pagination`: it neither sorts nor paginates on its own.

## Equivalent apps

The same screen with each library: a form with validation (customer, email, amount, date and status), a table of 23
orders sortable by customer and amount and paginated 5 at a time, and a confirmation dialog before deleting. It is
rendered on the server (`renderToString`) and hydrated by the browser. The logic (data, validation, sorting, texts) is
the same file for all of them; the only thing that changes is the library.

| App | Total on load (gzip) | Over the baseline | JS (gzip) | CSS (gzip) | HTML (gzip) | Uncompressed JS (what gets parsed) | After using all of it (gzip) | Hydration, median (min–max) | Walkthrough | axe |
|---|---:|---:|---:|---:|---:|---:|---:|---:|:---:|:---:|
| React, no library | 66.9 KB | — | 66.4 KB | 0.2 KB | 0.3 KB | 214.5 KB | 66.9 KB | 168 ms (116–193) | — | 0 |
| **@amset-ui/react** | 169.5 KB | +102.6 KB | 143.6 KB | 23.4 KB | 2.6 KB | 464.4 KB | 169.5 KB | 283 ms (266–314) | 6/6 | 0 |
| shadcn/ui | 173.2 KB | +106.3 KB | 160.6 KB | 9.5 KB | 3.1 KB | 498.7 KB | 173.2 KB | 368 ms (345–448) | 6/6 | 0 |
| MUI | 209.0 KB | +142.1 KB | 200.2 KB | 0.2 KB | 8.6 KB | 650.8 KB | 209.0 KB | 530 ms (482–638) | 6/6 | 0 |
| Mantine | 172.4 KB | +105.5 KB | 152.9 KB | 15.5 KB | 4.0 KB | 498.4 KB | 172.4 KB | 364 ms (336–480) | 6/6 | 0 |
| antd | 372.5 KB | +305.6 KB | 328.4 KB | 0.2 KB | 43.8 KB | 1,044.4 KB | 372.5 KB | 1,679 ms (1,506–1,746) | 6/6 | 0 |

shadcn/ui also downloads 28.7 KB of its default font, which are not in the total: a `.woff2` is already compressed, and a project built with any of the others that wanted its own font would download it just the same.

- **Total on load**: the HTML + JS + CSS the page downloads until it is hydrated, gzipped here (the test server serves
  it uncompressed).
- **Over the baseline**: the total minus the one of “React, no library”, a page that only hydrates a heading with React
  and react-dom. It is what the library adds plus the code of the screen, which is the same for all of them.
- **Uncompressed JS**: the bytes the JavaScript engine has to parse and compile.
- **After using all of it**: what has been downloaded after walking through the whole screen. If it equals the load
  figure, the library leaves nothing for later.
- **Hydration**: from just before `hydrateRoot` to the first effect of the root, with the CPU throttled ×4 through
  CDP. Median of 15 loads in fresh contexts, no cache, in interleaved rounds (one load of each app per round) so
  a load spike on the machine is spread across all of them.
- **Walkthrough**: the six steps of the same script (`exercise.mjs`), finding each control by its role and its
  accessible name.
- **axe**: nodes failing WCAG 2.1 A/AA in three states (on load, with the form errors showing and with the dialog
  open), with the screen still (no animations halfway).

### Failures and warnings

None: every app passes the whole walkthrough, axe finds nothing and there are no hydration warnings or console errors.

## Full admin panels

The screen above is one form and one table. This is a whole admin panel built with each library, which is what they
are used for: a shell with a side navigation, a top bar and an account menu; a dashboard with four figures, a chart of
revenue by month, a breakdown by status and the latest orders; an orders page with search, a status filter, a sortable
and paginated table with row selection, a dialog to add an order with validation and a confirmation before deleting; a
customers page with a side panel to edit one; and a settings page with tabs, switches, a radio group and a notification
on saving. Data, state, validation, routing and texts are the same files for all of them (`admin/shared`); the only
thing that changes is the library. Each one uses its own pieces for everything it has and, where it has none (the
chart, the icons, the notifications), the companion its own documentation points to: which ones is in the versions
table and in the README.

| App | Total on load (gzip) | Over the baseline | JS (gzip) | CSS (gzip) | HTML (gzip) | Uncompressed JS (what gets parsed) | After using all of it (gzip) | Hydration, median (min–max) | Walkthrough | axe |
|---|---:|---:|---:|---:|---:|---:|---:|---:|:---:|:---:|
| React, no library | 67.5 KB | — | 66.8 KB | 0.3 KB | 0.3 KB | 215.5 KB | 67.5 KB | 169 ms (119–182) | — | 0 |
| **@amset-ui/react** | 218.6 KB | +151.1 KB | 175.3 KB | 40.3 KB | 3.0 KB | 570.6 KB | 218.6 KB | 333 ms (309–687) | 13/13 | 0 |
| shadcn/ui | 321.8 KB | +254.3 KB | 301.6 KB | 15.7 KB | 4.5 KB | 982.9 KB | 321.8 KB | 332 ms (311–447) | 13/13 | 0 |
| MUI | 329.1 KB | +261.6 KB | 322.0 KB | 0.3 KB | 6.7 KB | 1,057.4 KB | 329.1 KB | 461 ms (446–521) | 13/13 | 0 |
| Mantine | 332.8 KB | +265.3 KB | 303.6 KB | 25.4 KB | 3.9 KB | 1,023.3 KB | 332.8 KB | 354 ms (342–382) | 13/13 | 0 |
| antd | 821.0 KB | +753.5 KB | 795.3 KB | 1.4 KB | 24.3 KB | 2,639.6 KB | 821.0 KB | 1,242 ms (1,198–1,336) | 13/13 | 0 |

shadcn/ui also downloads 28.7 KB of its default font, which are not in the total: a `.woff2` is already compressed, and a project built with any of the others that wanted its own font would download it just the same.

The columns are the ones of the table above, measured the same way (15 loads, CPU ×4), with the same
baseline: a page that only hydrates a heading. What changes:

- **Walkthrough**: the steps of `exercise-admin.mjs`, each control found by its role and its accessible name:

  1. The dashboard shows its figures, chart and latest orders
  2. Navigating to the orders page
  3. Searching narrows the table
  4. Filtering by status
  5. Submitting the new order empty flags the errors
  6. A valid order enters the table
  7. Sorting by amount, ascending and descending
  8. Going to the next page
  9. Deleting two selected orders
  10. Editing a customer in the side panel
  11. The account menu opens the profile
  12. Changing and saving the settings
  13. The dashboard reflects what was done

- **axe**: nodes failing WCAG 2.1 A/AA in nine states: on load, the orders page, the new order dialog with its errors,
  the delete confirmation, the customers page, the side panel, the account menu, the settings page and its appearance
  tab.

### Failures and warnings

None: every panel passes the whole walkthrough, axe finds nothing and there are no hydration warnings or console errors.

## What gets installed

What `npm install` leaves in `node_modules` to build the screen above with each one. An empty folder with React and
the packages in the table at the measured version, npm 10.9.8 on win32, without running install scripts. What
React takes on its own (3 packages, 7.9 MB) is subtracted from every figure. @amset-ui/react is
always installed from npm here, also when the bundles are measured with a local build.

| Library | What npm is asked for | Packages that arrive | On disk | React it accepts |
|---|---|---:|---:|---|
| **@amset-ui/react** | @amset-ui/react 0.50.0 | 1 | 70.0 MB | `^18.3.0 \|\| ^19.0.0` |
| react-aria-components | react-aria-components 1.23.0 | 13 | 29.8 MB | `^16.8.0 \|\| ^17.0.0-rc.1 \|\| ^18.0.0 \|\| ^19.0.0-rc.1` |
| shadcn/ui | @base-ui/react 1.10.0, @fontsource-variable/geist 5.3.1, @tailwindcss/vite 4.3.5, class-variance-authority 0.7.1, cn 0.5.2, date-fns 4.4.0, lucide-react 1.94.0, react-day-picker 10.0.3, shadcn 4.24.1, tailwindcss 4.3.5, tw-animate-css 1.5.0 | 272 | 168.2 MB | `^17 \|\| ^18 \|\| ^19` |
| HeroUI | @heroui/react 3.2.9 | 19 | 35.0 MB | `>=19.0.0` |
| antd | antd 6.7.4 | 70 | 73.8 MB | `>=18.0.0` |
| MUI | @mui/material 9.6.0, @emotion/react 11.14.0, @emotion/styled 11.14.1, @mui/x-date-pickers 9.20.0, dayjs 1.11.23 | 88 | 30.1 MB | `^17.0.0 \|\| ^18.0.0 \|\| ^19.0.0` |
| Mantine | @mantine/core 9.9.1, @mantine/hooks 9.9.1, @mantine/dates 9.9.1, dayjs 1.11.23 | 22 | 17.3 MB | `^19.2.0` |

- **Packages that arrive**: everything npm installs, with the dependencies of the dependencies. Each one is code by
  another author that enters the project and has to be kept up to date.
- **On disk**: the sum of the size of the files in `node_modules`. It is not what reaches the browser (that is the two
  tables above): it is what is downloaded on install and what it takes in every copy of the project and every CI build.
- **React it accepts**: the `peerDependencies.react` of the main package, exactly as published.
- **What the 70.0 MB of @amset-ui/react are made of**: 19.9 MB of source maps (`.js.map`, for debugging), 16.5 MB of JavaScript, 11.5 MB of JSON (data, translations and the documentation tools read), 5.5 MB of component source code (`.tsx`), 5.0 MB of source code (`.ts`) and 11.6 MB of everything else. That is what it takes once installed; the browser only gets what is imported, which are the figures above.
- **shadcn/ui has no package of its own**: the list is the one its installer writes into the project's `package.json`, with Tailwind and its Vite plugin. The `shadcn` package is the installer itself and it is on the list because the style sheet it generates imports one of its files. Without it there would be 56 packages and 113.3 MB.

## Versions

| Library | Measured packages |
|---|---|
| @amset-ui/react | @amset-ui/react 0.50.0 |
| react-aria-components | react-aria-components 1.23.0 |
| shadcn/ui | shadcn 4.24.1, @base-ui/react 1.10.0, class-variance-authority 0.7.1, cn 0.5.2, lucide-react 1.94.0, react-day-picker 10.0.3, date-fns 4.4.0, tailwindcss 4.3.5, @tailwindcss/vite 4.3.5, tw-animate-css 1.5.0, @fontsource-variable/geist 5.3.1, @tanstack/react-table 9.3.4, recharts 3.8.0, sonner 2.0.8, next-themes 0.4.6 |
| HeroUI | @heroui/react 3.2.9 |
| antd | antd 6.7.4, @ant-design/cssinjs 2.2.0, dayjs 1.11.23, @ant-design/icons 6.3.4, @ant-design/plots 2.6.8 |
| MUI | @mui/material 9.6.0, @mui/x-date-pickers 9.20.0, @emotion/react 11.14.0, @emotion/styled 11.14.1, dayjs 1.11.23, @mui/icons-material 9.6.0, @mui/x-charts 9.20.0 |
| Mantine | @mantine/core 9.9.1, @mantine/dates 9.9.1, @mantine/hooks 9.9.1, dayjs 1.11.23, @mantine/notifications 9.9.1, @mantine/charts 9.9.1, recharts 3.8.0, @tabler/icons-react 3.61.0 |
| Shared by all | react 19.3.1, react-dom 19.3.1, vite 8.4.5, playwright 1.63.0, axe-core 4.14.1 |

## What these tables do not say

- **It is not a feature comparison.** `Table` from @amset-ui/react sorts, filters, groups, virtualises, edits in the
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
  what it generates today with its default configuration (`base-nova` style: Base UI, `cva`, `cn`, lucide,
  `react-day-picker` and `date-fns`), untouched; where each file comes from is in `apps/shadcn/ORIGIN.md`. Another
  style or another base (Radix) would give other figures.
- **MUI and antd put the CSS inside the JS** (Emotion and its CSS-in-JS engine). In the apps, antd also writes it into
  the server HTML with `extractStyle`, as it documents, and MUI leaves it in `<style>` tags inside the HTML with
  Emotion: that is why their HTML weighs more than the others'.
- **The Mantine, antd and shadcn apps change their theme**: with the default one they fail AA contrast (axe: Mantine,
  white text on its blue at 3.55:1 and errors in red at 3.28:1; antd, the placeholder text at 1.83:1, the primary button
  and the danger text; shadcn, its destructive button, red on that same red at 10%, at 4.0:1 in the table and 3.82:1 in
  the dialog). It is fixed with their own theme settings (`primaryShade` and the error variable in Mantine, three
  tokens in antd, the `--destructive` variable in shadcn). The weight it adds is negligible, but it is stated.
- **The screen is in Spanish, on purpose.** Every library has to be told a language other than its default, which is
  part of what a real project does. Since 0.46 the texts of @amset-ui/react come out in English unless told otherwise,
  so its app sits inside `LocaleProvider locale="es-ES"`; Spanish ships inside each component and no separate
  catalogue is loaded. The others carry their own locale provider too.
- **antd cannot be walked entirely by role**: the list you see has no `role=option` (the accessible one is a hidden
  copy that only exposes part of the options). The script clicks the option by its class; it is the only exception and
  it is in `exercise.mjs` and, for the panel, in `exercise-admin.mjs`. Besides, the required asterisk becomes part of each field's name (“* Cliente”) and the
  buttons of its number field are announced in English even though the language is Spanish.
- **The panels change a few more things for contrast, and each change is in the code with its reason.** MUI: the
  `contrastThreshold` of its palette at 4.5 and a darker gray for the avatar. Mantine: `primaryShade`, the `dot`
  variant of its badge, the `filled` variant of the navigation links and `withInitialFocusPlaceholder={false}` in the
  menu, which axe flags as a menu with a child that is not an item. antd: its blue, green and gold from a darker step
  of its own palette, the pale backgrounds of the tags and the hover of the primary button. shadcn:
  `--muted-foreground` and `--destructive` one step darker, which also darkens every muted text of the panel. Where a
  library ships a piece with an English accessible name (the close button of a dialog, the toggle of the sidebar, the
  region of the notices), the panel gives it a Spanish name or, when `admin/shared` has no Spanish text for it, takes
  the button out and leaves Cancel to close.
- **Each panel brings its own companions, and they weigh.** The chart is `@mui/x-charts` in MUI, `@mantine/charts`
  (recharts) in Mantine, `@ant-design/plots` in antd and `recharts` behind the `chart` of shadcn; @amset-ui/react draws
  it with its own `BarChart` and brings no extra package. The icons are `lucide-react`, `@mui/icons-material`,
  `@tabler/icons-react` and `@ant-design/icons`. A bigger gap between two panels can come from one of those and not
  from the library itself: the versions table lists them all.
- **@amset-ui/react renders the table as a `grid`**: it is sorted by pressing the header itself, which is what that
  ARIA pattern asks for. MUI, Mantine and shadcn put a button inside the header. Both are valid.
- **Hydration time depends on the machine** and varies between runs: it is good for comparing the apps of one run with
  each other, not as an absolute figure. The machine of this measurement is a working one and was not idle (other tasks
  using the CPU); that is why the median and the range are given, and the rounds are interleaved. The weights do not
  depend on that: they come out identical on every run.
- **Not measured**: build time, memory, performance while typing or sorting thousands of rows, or the weight with other
  bundlers (webpack, Turbopack, esbuild on its own).
