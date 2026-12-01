import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { expect, test } from '@playwright/test';

test('captures finished responsive homepage', async ({ page }, testInfo) => {
  await page.goto(`${process.env.PLAYWRIGHT_BASE_URL || 'http://127.0.0.1:4173/'}#/`);
  await expect(page.getByRole('heading', { name: /Beyond/ })).toBeVisible();
  await page.locator('main img').evaluateAll(async (images) => {
    await Promise.all(images.map(async (image) => {
      const photo = image as HTMLImageElement;
      photo.loading = 'eager';
      await photo.decode();
    }));
  });
  const path = testInfo.outputPath('home.png');
  mkdirSync(dirname(path), { recursive: true });
  await page.screenshot({ path, fullPage: testInfo.project.name === 'chromium' });
});
