import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { installAmsetTestEnvironment } from '@amset-ui/react/testing'
import { afterEach } from 'vitest'

// jsdom lacks <dialog>, popover and the Web Animations API that overlays use: this adds them.
installAmsetTestEnvironment()

afterEach(() => {
  cleanup()
})
