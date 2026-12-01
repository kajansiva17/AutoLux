import { expect, test } from '@playwright/test';

test('discovers, saves, and compares a vehicle', async ({ page }) => {
  await page.goto(`${process.env.PLAYWRIGHT_BASE_URL || 'http://127.0.0.1:4173/'}#/`);
  await expect(page.getByRole('heading', { name: /Beyond/ })).toBeVisible();
  await page.locator('.hero-actions a[href="#/vehicles"]').click();
  await expect(page).toHaveURL(/vehicles/);
  await page.getByRole('link', { name: 'View details' }).first().click();
  await page.locator('.detail-actions').getByRole('button', { name: /Save vehicle/ }).click();
  await page.locator('.detail-actions').getByRole('button', { name: /Compare/ }).click();
});

test('finance calculator renders an amortisation schedule', async ({ page }) => {
  await page.goto(`${process.env.PLAYWRIGHT_BASE_URL || 'http://127.0.0.1:4173/'}#/finance`);
  await expect(page.getByText('Estimated monthly payment')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Amortisation schedule' })).toBeVisible();
});
