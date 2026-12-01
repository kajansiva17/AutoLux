import { expect, test } from '@playwright/test';

const routes = [
  ['', /Beyond/i],
  ['vehicles', /Find the one/],
  ['vehicles/bmw-m4-competition', /M4 Competition/],
  ['compare', /Compare without compromise/],
  ['brands', /Icons of engineering/],
  ['brands/bmw', /^BMW$/],
  ['electric', /Power, reimagined/],
  ['finance', /Clarity in every calculation/],
  ['ownership-cost', /Plan beyond the purchase/],
  ['favourites', /Saved vehicles/],
  ['saved-configurations', /Saved configurations/],
  ['test-drive', /Your drive starts here/],
  ['about', /Crafted for the joy of discovery/],
  ['contact', /Start a conversation/],
  ['faq', /Frequently asked questions/],
  ['privacy', /Simple by design/],
  ['missing-page', /Road not found/],
] as const;

test('all routes open directly and survive refresh', async ({ page, baseURL }) => {
  test.setTimeout(90_000);
  for (const [route, heading] of routes) {
    await page.goto(new URL(`#/${route}`, baseURL).href, { waitUntil: 'domcontentloaded' });
    const title = page.getByRole('heading', { level: 1, name: heading });
    await expect(title, route || 'homepage').toBeVisible();
    await page.reload({ waitUntil: 'domcontentloaded' });
    await expect(title, `refresh: ${route || 'homepage'}`).toBeVisible();
  }
});

test('navigation preserves hash routes and the skip link focuses content', async ({ page, baseURL }) => {
  await page.goto(new URL('#/vehicles', baseURL).href);
  await page.getByRole('link', { name: 'Skip to content' }).focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  await expect(page).toHaveURL(/#\/vehicles$/);

  const menu = page.getByRole('button', { name: 'Toggle menu' });
  if (await menu.isVisible()) {
    await menu.click();
    await page.locator('.mobile-menu').getByRole('link', { name: 'Brands' }).click();
  } else {
    await page.locator('.desktop-nav').getByRole('link', { name: 'Brands' }).click();
  }
  await expect(page).toHaveURL(/#\/brands$/);
  await page.getByRole('contentinfo').getByRole('link', { name: 'Privacy' }).click();
  await expect(page.getByRole('heading', { level: 1, name: /Simple by design/ })).toBeVisible();
});

for (const slug of ['bmw-m4-competition', 'bmw-i4', 'audi-rs7']) {
  test(`3D studio renders and reloads for ${slug}`, async ({ page, baseURL }) => {
    test.skip(test.info().project.name === 'mobile', 'WebGL verified in desktop Chrome');
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    const hdr = page.waitForResponse(new URL('potsdamer_platz_1k.hdr', baseURL).href);
    await page.goto(new URL(`#/configure/${slug}`, baseURL).href);
    const lighting = await hdr;
    expect(lighting.ok()).toBe(true);
    expect((await lighting.body()).subarray(0, 10).toString()).toBe('#?RADIANCE');
    const canvas = page.locator('main canvas');
    await expect(canvas).toBeVisible();
    expect(await canvas.evaluate((element: HTMLCanvasElement) => Boolean(element.getContext('webgl2')))).toBe(true);
    await page.getByRole('button', { name: 'Pause rotation' }).click();
    await expect(page.getByRole('button', { name: 'Auto rotate' })).toBeVisible();
    await page.getByTitle('Racing Red').click();
    await expect(page.locator('.option-title').first()).toContainText('Racing Red');
    await page.reload();
    await expect(canvas).toBeVisible();
    expect(errors).toEqual([]);
  });
}
