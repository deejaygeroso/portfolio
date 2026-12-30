import { expect, test } from '@playwright/test';

test.describe('Theme', () => {
  for (const [colorScheme, theme] of [
    ['light', 'light'],
    ['dark', 'dark-slate'],
  ] as const) {
    test(`follows an operating system set to ${colorScheme}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme });
      await page.goto('/');
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
    });
  }

  test('reacts when the operating system setting changes', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await page.emulateMedia({ colorScheme: 'dark' });
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark-slate');
  });

  test('toggle overrides the system, is remembered, and can be undone', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('/');
    const html = page.locator('html');
    const toggle = page.getByRole('button', { name: 'Switch between light and dark' });

    await toggle.click();
    await expect(html).toHaveAttribute('data-theme', 'dark-slate');
    await page.reload();
    await expect(html).toHaveAttribute('data-theme', 'dark-slate');

    await toggle.click();
    await expect(html).toHaveAttribute('data-theme', 'light');
    await page.emulateMedia({ colorScheme: 'dark' });
    await expect(html).toHaveAttribute('data-theme', 'dark-slate');
  });
});
