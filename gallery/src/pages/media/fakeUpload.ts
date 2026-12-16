const STEP_MS = 120
const STEP_PERCENT = 20
const FULL = 100

/** Pretends to send a file: reports progress in steps and stops if the person cancels. Nothing leaves the browser. */
export function fakeUpload(onProgress: (percent: number) => void, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    let percent = 0
    const timer = window.setInterval(() => {
      percent = Math.min(FULL, percent + STEP_PERCENT)
      onProgress(percent)
      if (percent >= FULL) {
        window.clearInterval(timer)
        resolve()
      }
    }, STEP_MS)
    signal?.addEventListener('abort', () => {
      window.clearInterval(timer)
      reject(new DOMException('Upload cancelled', 'AbortError'))
    })
  })
}
