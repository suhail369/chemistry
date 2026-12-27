import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import type { Plugin } from 'vite'
import { defineConfig } from 'vitest/config'

const testMode = !!process.env.VITE_EMULATOR
/** The public demo. It swaps the two files that talk to Firebase, so none of that code is in it. */
const demo = !!process.env.VITE_DEMO
const at = (path: string) => fileURLToPath(new URL(path, import.meta.url))
const swaps: Record<string, string> = { [at('src/data/store.ts')]: at('src/demo/store.ts'), [at('src/data/pin.ts')]: at('src/demo/pin.ts') }
const demoSwap: Plugin = {
  name: 'demo-swap',
  enforce: 'pre',
  async resolveId(source, importer, options) {
    if (!importer) return null
    const found = await this.resolve(source, importer, { ...options, skipSelf: true })
    return found && swaps[found.id] ? swaps[found.id] : null
  },
}
const testLogin = testMode ? JSON.parse(readFileSync('scripts/local-family.json', 'utf8')).login : ''

export default defineConfig({
  define: { __TEST_MODE__: JSON.stringify(testMode), __TEST_LOGIN__: JSON.stringify(testLogin), __DEMO__: JSON.stringify(demo) },
  // The demo never reads the family's settings file.
  ...(demo ? { envDir: at('src/demo') } : {}),
  plugins: [
    react(),
    ...(demo ? [demoSwap] : []),
    VitePWA({
      disable: demo,
      registerType: 'prompt',
      manifest: {
        name: 'Element Tray',
        short_name: 'Element Tray',
        description: 'Learn the periodic table, a few elements a day.',
        display: 'standalone',
        start_url: '/',
        background_color: '#0e4a42',
        theme_color: '#0e4a42',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: { globPatterns: ['**/*.{js,css,html,svg,png,woff2}'], navigateFallbackDenylist: [/^\/__/] },
    }),
  ],
  build: { chunkSizeWarningLimit: 900, ...(demo ? { outDir: 'dist-demo' } : {}) },
  test: { include: ['src/**/*.test.{ts,tsx}'], environment: 'node' },
})
