// Checks that the gallery uses every public component of @amset-ui/react.
// The list comes from the package itself (`@amset-ui/react/api.json`), so a component added
// to the library and missing here fails `npm run coverage`.
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join } from 'node:path'

const SOURCE_DIR = new URL('../src', import.meta.url).pathname
const IMPORT_FROM_LIBRARY = /import\s*(?:type\s*)?\{([^}]*)\}\s*from\s*'@amset-ui\/react(?:\/[a-z-]+)?'/g
const SOURCE_FILE = /\.tsx?$/
const TEST_FILE = /\.test\.tsx?$/

/** Internal pieces the API lists but no app imports on its own. */
const NOT_FOR_APPS = new Set(['BoardInner', 'SortableListInner'])
/** Providers that `AmsetProvider` already mounts: using it is using them. */
const INSIDE_AMSET_PROVIDER = ['ConfirmProvider', 'NotificationProvider', 'TooltipProvider', 'LocaleProvider']

function sourceFiles(dir) {
  return readdirSync(dir).flatMap((entry) => {
    const path = join(dir, entry)
    if (statSync(path).isDirectory()) return sourceFiles(path)
    return SOURCE_FILE.test(entry) && !TEST_FILE.test(entry) ? [path] : []
  })
}

function importedNames(files) {
  const names = new Set()
  for (const file of files) {
    for (const match of readFileSync(file, 'utf8').matchAll(IMPORT_FROM_LIBRARY)) {
      for (const part of match[1].split(',')) {
        const name = part.trim().replace(/^type\s+/, '').split(/\s+/)[0]
        if (name !== '') names.add(name)
      }
    }
  }
  return names
}

const require = createRequire(import.meta.url)
const { components } = require('@amset-ui/react/api.json')
const publicNames = [...new Set(components.map((component) => component.name))].filter((name) => !NOT_FOR_APPS.has(name))
const used = importedNames(sourceFiles(SOURCE_DIR))
if (used.has('AmsetProvider')) for (const name of INSIDE_AMSET_PROVIDER) used.add(name)
const missing = publicNames.filter((name) => !used.has(name))

console.log(`${publicNames.length - missing.length} of ${publicNames.length} components are in the gallery.`)
if (missing.length > 0) {
  console.error(`Missing: ${missing.join(', ')}`)
  process.exit(1)
}
