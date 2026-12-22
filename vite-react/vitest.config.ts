import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test-setup.ts'],
    // @amset-ui/react imports its own CSS: let Vite process the package instead of handing it to Node.
    server: { deps: { inline: ['@amset-ui/react'] } },
  },
})
