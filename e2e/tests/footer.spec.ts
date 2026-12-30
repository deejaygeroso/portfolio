import { expect, test } from '@playwright/test';

test.describe('Footer', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.locator('#Footer').scrollIntoViewIfNeeded();
  });

  test('contact heading and LinkedIn button are visible', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Let’s talk.' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Message me on LinkedIn' })).toBeVisible();
  });

  for (const name of ['Facebook', 'GitHub', 'Instagram', 'LinkedIn', 'X']) {
    test(`${name} icon links to a profile`, async ({ page }) => {
      const link = page.locator('#Footer').getByRole('link', { name, exact: true });
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute('href', /deejaygeroso/);
    });
  }
});
