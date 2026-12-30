import { expect, test } from '@playwright/test';

const viewports = {
  Desktop: { width: 1280, height: 800 },
  Mobile: { width: 390, height: 844 },
};

for (const [name, viewport] of Object.entries(viewports)) {
  test.describe(`Navigation - ${name}`, () => {
    test.use({ viewport });

    test('links scroll to the correct sections', async ({ page }) => {
      await page.goto('/');
      const nav = page.getByRole('navigation', { name: 'Site navigation' });

      await nav.getByRole('link', { name: 'About' }).click();
      await expect(page.locator('#About')).toBeInViewport();

      await nav.getByRole('link', { name: 'Work' }).click();
      await expect(page.locator('#Projects')).toBeInViewport();

      await nav.getByRole('link', { name: 'Contact' }).click();
      await expect(page.locator('#Footer')).toBeInViewport();
    });

    test('page does not scroll sideways', async ({ page }) => {
      await page.goto('/');
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  });
}
