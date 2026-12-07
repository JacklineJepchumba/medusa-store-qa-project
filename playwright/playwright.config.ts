import { defineConfig, devices } from '@playwright/test';

// Load playwright/.env if present (Node 20.12+). Real env vars still win.
try {
  process.loadEnvFile('.env');
} catch {
  /* no .env file: fall back to defaults below */
}

export default defineConfig({
  testDir: './tests',
  // Medusa in dev mode (especially with a remote DB) is slow on first hits.
  timeout: 90_000,
  expect: { timeout: 20_000 },
  fullyParallel: false, // tests share one store and one cart cookie per context
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1,
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['junit', { outputFile: 'test-results/junit.xml' }],
  ],
  use: {
    baseURL: process.env.STORE_URL || 'http://localhost:8000',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
