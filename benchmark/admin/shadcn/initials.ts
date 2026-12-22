const INITIAL_COUNT = 2

/** «Marta Gil» → «MG»: what the avatar shows when there is no picture. */
export function initialsOf(name: string): string {
  return name
    .split(' ')
    .map((word) => word.charAt(0))
    .join('')
    .slice(0, INITIAL_COUNT)
    .toUpperCase()
}
