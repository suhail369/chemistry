import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import { readFileSync } from 'node:fs'
import { defineConfig } from 'vitest/config'

const testMode = !!process.env.VITE_EMULATOR
const testLogin = testMode ? JSON.parse(readFileSync('scripts/local-family.json', 'utf8')).login : ''

export default defineConfig({
  define: { __TEST_MODE__: JSON.stringify(testMode), __TEST_LOGIN__: JSON.stringify(testLogin) },
  plugins: [
    react(),
    VitePWA({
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
  build: { chunkSizeWarningLimit: 900 },
  test: { include: ['src/**/*.test.{ts,tsx}'], environment: 'node' },
})
