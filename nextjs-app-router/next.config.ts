import type { NextConfig } from 'next'

const config: NextConfig = {
  reactStrictMode: true,
  // Every @amset-ui/react component is its own module with its own stylesheet, so Next
  // only compiles and ships the ones a page imports, not the whole index.
  experimental: { optimizePackageImports: ['@amset-ui/react'] },
  // A page that moved keeps its search ranking with a permanent (308) redirect.
  redirects: async () => [{ source: '/product', destination: '/products/arc-desk-lamp', permanent: true }],
}

export default config
