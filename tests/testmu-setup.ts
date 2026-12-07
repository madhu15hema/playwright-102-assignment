import { chromium, test as base } from '@playwright/test';
import type { BrowserContext, Page } from '@playwright/test';
import { env } from 'node:process';

type TestFixtures = {
  page: Page;
};

export const test = base.extend<TestFixtures>({
  page: async ({ page: localPage }, use, testInfo) => {
    if (env.TESTMU_GRID !== 'true') {
      await use(localPage);
      return;
    }

    const username = env.LT_USERNAME;
    const accessKey = env.LT_ACCESS_KEY;

    if (!username || !accessKey) {
      throw new Error(
        'TestMu grid runs require LT_USERNAME and LT_ACCESS_KEY environment variables.'
      );
    }

    const capabilities = {
      browserName: 'Chrome',
      browserVersion: 'latest',
      'LT:Options': {
        platform: 'Windows 10',
        build: 'Playwright Certification Assignment',
        name: testInfo.title,
        user: username,
        accessKey,
        network: true,
        video: true,
        visual: true,
        console: true
      }
    };

    const browser = await chromium.connect(
      `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(
        JSON.stringify(capabilities)
      )}`
    );

    let context: BrowserContext | undefined;

    try {
      context = await browser.newContext({
        viewport: { width: 1280, height: 720 }
      });
      await context.tracing.start({
        screenshots: true,
        snapshots: true,
        sources: true
      });

      const remotePage = await context.newPage();

      try {
        await use(remotePage);
      } finally {
        const testStatus = {
          action: 'setTestStatus',
          arguments: {
            status: testInfo.status === 'passed' ? 'passed' : 'failed',
            remark: testInfo.error?.message
          }
        };

        await remotePage.evaluate(
          (_action: string) => {},
          `lambdatest_action: ${JSON.stringify(testStatus)}`
        );

        const tracePath = testInfo.outputPath('trace.zip');
        await context.tracing.stop({ path: tracePath });
        await testInfo.attach('trace', {
          path: tracePath,
          contentType: 'application/zip'
        });
      }
    } finally {
      try {
        if (context) {
          await context.close();
        }
      } finally {
        await browser.close();
      }
    }
  }
});
