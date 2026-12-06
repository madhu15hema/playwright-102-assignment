import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: '../tests',

  reporter: [
    ['list'],
    ['html', { outputFolder: '../playwright-report', open: 'always' }]
  ],
  use: {
    screenshot: 'on',
    video: 'on',
    trace: 'on'
  }
});