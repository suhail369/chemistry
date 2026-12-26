import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  workers: 4,
  timeout: 90_000,
  expect: { timeout: 8_000 },
  reporter: [['list']],
  use: { baseURL: 'http://localhost:5180', ...devices['Desktop Chrome'], viewport: { width: 1024, height: 700 }, trace: 'retain-on-failure', actionTimeout: 8_000 },
  webServer: [
    { command: 'npx vite --port 5180 --strictPort', url: 'http://localhost:5180', env: { VITE_EMULATOR: '1' }, reuseExistingServer: true },
    // The finished site, which can open without internet.
    { command: 'npx vite build --outDir node_modules/.cache/e2e-site && npx vite preview --outDir node_modules/.cache/e2e-site --port 5181 --strictPort', url: 'http://localhost:5181', env: { VITE_EMULATOR: '1' } },
  ],
})
