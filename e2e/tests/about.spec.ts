import { expect, test } from '@playwright/test';

test.describe('About Section', () => {
  test('statement is present', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#About').getByRole('heading')).toContainText('AI orchestration');
  });

  test('stats count up to their final values', async ({ page }) => {
    await page.goto('/');
    await page.getByText('Years of experience').scrollIntoViewIfNeeded();
    const numbers = page.locator('dl dd span[aria-hidden]');
    await expect(numbers).toHaveText(['10+', '10+', '5+'], { timeout: 8000 });
  });

  test('stats show final values immediately with reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await expect(page.locator('dl dd span[aria-hidden]')).toHaveText(['10+', '10+', '5+']);
  });
});
