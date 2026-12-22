/**
 * What the measures share: where @amset-ui/react comes from and how everything is bundled.
 *
 * By default @amset-ui/react is the package installed from npm, at the version pinned in `package.json`: the same
 * files anyone gets with `npm install`. With `--local` it is the `dist/` of the library repository this folder lives
 * in (`examples/benchmark` inside amset-ui), copied to a `node_modules/@amset-ui/react` so Vite reads its
 * `package.json` (`sideEffects`, `exports`) as it would in an application. The copy lives inside this folder so its
 * `import 'react'` finds the same React as every other library, the one in `benchmark/node_modules`.
 */
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'

export const HERE = path.dirname(fileURLToPath(import.meta.url))
/** Measure the local build of the library instead of the package published on npm. */
export const LOCAL_BUILD = process.argv.includes('--local')
/** Only exists when this folder is inside the library repository; `--local` needs it. */
const LIBRARY_ROOT = path.resolve(HERE, '..', '..')
/**
 * Everything generated while measuring goes here and is deleted at the end (and it is in `.gitignore`).
 * `BENCHMARK_WORK` gives it another name (`.work-mui`), so that two runs at the same time do not delete each other's
 * folder.
 */
export const WORK_DIR = path.join(HERE, process.env.BENCHMARK_WORK ?? '.work')
const LOCAL_PACKAGE = path.join(WORK_DIR, 'node_modules', '@amset-ui', 'react')
const AMSET_NAME = '@amset-ui/react'

/**
 * shadcn components import each other through `@/components/ui/...`, as in the project its installer generates.
 * This is the project of the orders screen and of the single pieces; the admin panel has its own (see `apps.mjs`).
 */
export const SHADCN_APP = path.join(HERE, 'apps', 'shadcn')

/** With `--local` the name points at the copy of the local build; otherwise Vite finds the package in `node_modules`. */
const AMSET_ALIAS = LOCAL_BUILD ? { [AMSET_NAME]: LOCAL_PACKAGE } : {}

/** The same settings for every library: Vite in production mode with its default minifier, automatic JSX. */
export const SHARED_VITE = {
  configFile: false,
  logLevel: 'silent',
  oxc: { jsx: { runtime: 'automatic' } },
  resolve: { alias: { ...AMSET_ALIAS, '@': SHADCN_APP } },
  define: { 'process.env.NODE_ENV': process.env.BENCHMARK_DEBUG === '1' ? '"development"' : '"production"' },
}

/**
 * Mantine 9.9 names that module `Button.module.css.mjs`; until then it was `Button.module.mjs`. Almost all of them
 * live in `esm/components/`; the one that lays out the label of a checkbox, a radio and a switch (`InlineInput`) is in
 * `esm/utils/` and has its own sheet too.
 */
const MANTINE_CLASSES = /@mantine[\\/]core[\\/]esm[\\/](?:components|utils)[\\/].*[\\/](\w+)\.module(?:\.css)?\.mjs$/
const MANTINE_SHEET = /@mantine[\\/]core[\\/]styles[\\/]([\w-]+)\.css$/
const MANTINE_GLOBAL_SHEETS = ['baseline', 'default-css-variables', 'global']

/**
 * Mantine splits its CSS into one sheet per component and lets the user choose which ones to import. To neither add
 * nor remove weight, EXACTLY the sheets of the components that end up in the bundle are imported (the ones whose
 * class module survives tree-shaking) plus the three global ones its documentation asks for. This plugin checks it at
 * build time.
 *
 * `onResult` receives the sheets that are missing and the ones that are not needed, compared with what was imported.
 */
export function mantineStylesAudit(onResult) {
  return {
    name: 'benchmark:mantine-styles-audit',
    generateBundle(_, bundle) {
      const used = new Set(MANTINE_GLOBAL_SHEETS)
      const imported = new Set()
      for (const chunk of Object.values(bundle)) {
        if (chunk.type !== 'chunk') continue
        for (const [id, info] of Object.entries(chunk.modules)) {
          const classes = MANTINE_CLASSES.exec(id)
          if (classes !== null && info.renderedLength > 0) used.add(classes[1])
        }
      }
      if (used.size === MANTINE_GLOBAL_SHEETS.length) {
        throw new Error('No Mantine class module was recognised in the bundle: have those files been renamed?')
      }
      for (const id of this.getModuleIds()) {
        const sheet = MANTINE_SHEET.exec(id)
        if (sheet !== null) imported.add(sheet[1])
      }
      onResult({
        missing: [...used].filter((name) => !imported.has(name)).sort(),
        extra: [...imported].filter((name) => !used.has(name)).sort(),
        used: [...used].sort(),
      })
    },
  }
}

function copyLocalBuild() {
  const dist = path.join(LIBRARY_ROOT, 'dist')
  if (!existsSync(path.join(dist, 'index.js'))) {
    throw new Error('--local needs the dist/ of @amset-ui/react: run `npm run build` at the root of the library repository first.')
  }
  mkdirSync(LOCAL_PACKAGE, { recursive: true })
  cpSync(dist, path.join(LOCAL_PACKAGE, 'dist'), { recursive: true })
  cpSync(path.join(LIBRARY_ROOT, 'package.json'), path.join(LOCAL_PACKAGE, 'package.json'))
}

/** Leaves the working folder clean and, with `--local`, the local build of the library where Vite will look for it. */
export function prepareWorkDir() {
  rmSync(WORK_DIR, { recursive: true, force: true })
  mkdirSync(WORK_DIR, { recursive: true })
  if (LOCAL_BUILD) copyLocalBuild()
  process.on('exit', () => {
    rmSync(WORK_DIR, { recursive: true, force: true })
  })
}

export function gzipBytes(content) {
  return gzipSync(content).length
}

export function toKb(bytes) {
  return Math.round((bytes / 1024) * 10) / 10
}

function manifestVersion(manifest) {
  return JSON.parse(readFileSync(manifest, 'utf8')).version
}

/** The version actually installed from npm, not the one `package.json` asks for: it is the one that was measured. */
export function installedVersion(name) {
  return manifestVersion(path.join(HERE, 'node_modules', name, 'package.json'))
}

/** Which @amset-ui/react went into the bundles: the published package or the local build, and its version. */
export function measuredAmset() {
  if (LOCAL_BUILD) return { version: manifestVersion(path.join(LIBRARY_ROOT, 'package.json')), source: 'local' }
  return { version: installedVersion(AMSET_NAME), source: 'npm' }
}
