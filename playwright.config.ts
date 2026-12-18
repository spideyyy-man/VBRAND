import { defineConfig, devices } from '@playwright/test'

/**
 * The project already runs its own headless QA scripts against a preview
 * server. This config gives us the real test runner so failures are
 * repeatable, reported per-assertion, and runnable in CI.
 *
 * `webServer` builds nothing — it expects `qa:server` (vite preview) to be
 * the single source of truth, matching how the other QA scripts operate.
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: 1,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : [['list']],
  timeout: 60_000,
  expect: { timeout: 8_000 },

  use: {
    baseURL: process.env.QA_URL || 'http://localhost:4180',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'off',
  },

  projects: [
    {
      name: 'desktop',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } },
    },
    {
      // Chromium at the phone viewport the project's own QA uses. WebKit would
      // be the truest iPhone engine but pulls a second ~100MB browser for a
      // layout check that is engine-independent.
      name: 'mobile',
      use: {
        ...devices['Pixel 7'],
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
      },
    },
  ],
})
