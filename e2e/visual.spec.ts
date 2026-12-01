import { mkdirSync } from 'node:fs';
import { expect, test } from '@playwright/test';

test('captures finished responsive homepage', async ({ page }, testInfo) => {
  mkdirSync('docs/screenshots', { recursive: true });
  await page.goto(`${process.env.PLAYWRIGHT_BASE_URL || 'http://127.0.0.1:4173/'}#/`);
  await expect(page.getByRole('heading', { name: /Beyond/ })).toBeVisible();
  await page.locator('main img').evaluateAll(async (images) => {
    await Promise.all(images.map(async (image) => {
      const photo = image as HTMLImageElement;
      photo.loading = 'eager';
      await photo.decode();
    }));
  });
  await page.screenshot({ path: `docs/screenshots/home-${testInfo.project.name}.png`, fullPage: testInfo.project.name === 'chromium' });
});
