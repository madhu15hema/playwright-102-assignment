import { defineConfig } from '@playwright/test';

const isTestMuGrid = process.env.TESTMU_GRID === 'true';

export default defineConfig({
  testDir: '../tests',

  reporter: [
    ['list'],
    ['html', { outputFolder: '../playwright-report', open: 'always' }]
  ],
  use: {
    screenshot: isTestMuGrid ? 'off' : 'on',
    video: isTestMuGrid ? 'off' : 'on',
    trace: isTestMuGrid ? 'off' : 'on'
  }
});