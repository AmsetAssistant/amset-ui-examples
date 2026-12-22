/**
 * What gets installed: how many packages and how much disk each library puts in `node_modules`, and which React it
 * accepts.
 *
 * For each one an empty folder is created with React and the packages the benchmark screen needs, at the measured
 * versions, and installed with npm. What React takes on its own is subtracted from the result. `@amset-ui/react` is
 * always installed from npm here, as anyone would: never from the local build `--local` uses to weigh the bundle.
 */
import { spawn } from 'node:child_process'
import { mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import path from 'node:path'

import { WORK_DIR, installedVersion } from './setup.mjs'

const INSTALL_DIR = path.join(WORK_DIR, 'install')
const BASE_PACKAGES = ['react', 'react-dom']
const NPM_ARGS = ['install', '--ignore-scripts', '--no-audit', '--no-fund', '--loglevel=error']
/** The public package comes from npm even if the machine points that scope at another registry. */
const NPMRC = '@amset-ui:registry=https://registry.npmjs.org/\n'
/** Two-part extensions `path.extname` would cut in half. */
const COMPOUND_KINDS = ['.js.map', '.d.ts']

/**
 * `main` is the package the accepted React is read from. The shadcn ones are those its installer writes into the
 * project's `package.json` for the components of the screen (see `apps/shadcn/ORIGIN.md`): it has no component
 * package of its own, so the accepted React is the one of Base UI, which is what they are built on.
 *
 * `without` repeats the installation without that package, to say how much of the figure is its own: the `shadcn`
 * package is the whole installer and it is on the list because the style sheet it generates imports one of its
 * files. `breakdown` splits the disk of the main package by file type, to explain what its size is made of.
 */
export const INSTALLS = [
  { library: '@amset-ui/react', main: '@amset-ui/react', packages: ['@amset-ui/react'], breakdown: true },
  { library: 'react-aria-components', main: 'react-aria-components', packages: ['react-aria-components'] },
  {
    library: 'shadcn/ui',
    main: '@base-ui/react',
    without: 'shadcn',
    packages: [
      '@base-ui/react',
      '@fontsource-variable/geist',
      '@tailwindcss/vite',
      'class-variance-authority',
      'cn',
      'date-fns',
      'lucide-react',
      'react-day-picker',
      'shadcn',
      'tailwindcss',
      'tw-animate-css',
    ],
  },
  { library: 'HeroUI', main: '@heroui/react', packages: ['@heroui/react'] },
  { library: 'antd', main: 'antd', packages: ['antd'] },
  { library: 'MUI', main: '@mui/material', packages: ['@mui/material', '@emotion/react', '@emotion/styled', '@mui/x-date-pickers', 'dayjs'] },
  { library: 'Mantine', main: '@mantine/core', packages: ['@mantine/core', '@mantine/hooks', '@mantine/dates', 'dayjs'] },
]

/** Runs npm and returns what it writes. The Node options of whoever measures are not for npm: with them it may not start. */
function runNpm(args, directory) {
  return new Promise((resolve, reject) => {
    const env = { ...process.env, NODE_OPTIONS: '' }
    const child = spawn('npm', args, { cwd: directory, env, shell: true, stdio: ['ignore', 'pipe', 'pipe'] })
    const written = { out: '', errors: '' }
    child.stdout.on('data', (chunk) => {
      written.out += String(chunk)
    })
    child.stderr.on('data', (chunk) => {
      written.errors += String(chunk)
    })
    child.on('error', (error) => {
      reject(new Error(`Could not start npm in ${directory}`, { cause: error }))
    })
    child.on('close', (code) => {
      if (code === 0) resolve(written.out.trim())
      else reject(new Error(`npm ${args[0]} failed in ${directory} (exit code ${String(code)}): ${written.errors.trim()}`))
    })
  })
}

function folderBytes(directory) {
  let bytes = 0
  for (const entry of readdirSync(directory, { withFileTypes: true, recursive: true })) {
    if (entry.isFile()) bytes += statSync(path.join(entry.parentPath, entry.name)).size
  }
  return bytes
}

/** The packages npm has really left there, counted in its own record of what is installed. */
function installedPackages(modules) {
  const lock = JSON.parse(readFileSync(path.join(modules, '.package-lock.json'), 'utf8'))
  return Object.keys(lock.packages).length
}

async function install(id, packages) {
  const directory = path.join(INSTALL_DIR, id)
  rmSync(directory, { recursive: true, force: true })
  mkdirSync(directory, { recursive: true })
  const dependencies = Object.fromEntries([...BASE_PACKAGES, ...packages].map((name) => [name, installedVersion(name)]))
  writeFileSync(path.join(directory, 'package.json'), JSON.stringify({ name: `install-${id}`, private: true, dependencies }, null, 2))
  writeFileSync(path.join(directory, '.npmrc'), NPMRC)
  await runNpm(NPM_ARGS, directory)
  const modules = path.join(directory, 'node_modules')
  return { modules, count: installedPackages(modules), bytes: folderBytes(modules) }
}

function reactPeer(modules, main) {
  const manifest = JSON.parse(readFileSync(path.join(modules, main, 'package.json'), 'utf8'))
  return manifest.peerDependencies?.react ?? null
}

function kindOf(name) {
  return COMPOUND_KINDS.find((kind) => name.endsWith(kind)) ?? path.extname(name)
}

/** The disk of a package split by file type, largest first. */
function bytesByKind(directory) {
  const kinds = new Map()
  for (const entry of readdirSync(directory, { withFileTypes: true, recursive: true })) {
    if (!entry.isFile()) continue
    const kind = kindOf(entry.name)
    kinds.set(kind, (kinds.get(kind) ?? 0) + statSync(path.join(entry.parentPath, entry.name)).size)
  }
  return [...kinds].map(([kind, bytes]) => ({ kind, bytes })).sort((first, second) => second.bytes - first.bytes)
}

async function measureEntry(entry, id, base) {
  const installed = await install(id, entry.packages)
  const result = {
    library: entry.library,
    packages: entry.packages.map((name) => `${name} ${installedVersion(name)}`),
    count: installed.count - base.count,
    bytes: installed.bytes - base.bytes,
    reactPeer: reactPeer(installed.modules, entry.main),
  }
  if (entry.breakdown === true) result.breakdown = bytesByKind(path.join(installed.modules, entry.main))
  if (entry.without !== undefined) {
    const trimmed = await install(`${id}-without`, entry.packages.filter((name) => name !== entry.without))
    result.without = { name: entry.without, count: trimmed.count - base.count, bytes: trimmed.bytes - base.bytes }
  }
  return result
}

export async function measureInstalls({ onProgress }) {
  onProgress?.('installing React on its own')
  const base = await install('base', [])
  const results = []
  for (const [number, entry] of INSTALLS.entries()) {
    onProgress?.(`installing ${entry.library}`)
    results.push(await measureEntry(entry, String(number), base))
  }
  const npm = await runNpm(['--version'], INSTALL_DIR)
  return { platform: process.platform, npm, base: { count: base.count, bytes: base.bytes }, results }
}
