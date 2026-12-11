import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  outputDir: './test-results',
  timeout: 90000,
  expect: { timeout: 15000 },
  workers: 1,
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:8081',
    browserName: 'chromium',
    colorScheme: 'dark',
    deviceScaleFactor: 1,
    geolocation: { latitude: 3.139, longitude: 101.6869 },
    headless: true,
    permissions: ['geolocation'],
    viewport: { width: 1280, height: 900 },
  },
  webServer: {
    command: 'npx -y --package=node@22.23.4 npm run web -- --port 8081 --clear',
    url: 'http://127.0.0.1:8081',
    timeout: 120000,
    reuseExistingServer: !process.env.CI,
    stdout: 'ignore',
    stderr: 'pipe',
  },
});
