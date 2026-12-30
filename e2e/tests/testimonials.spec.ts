import { expect, test } from '@playwright/test';

test.describe('Testimonials Section', () => {
  test('starts with Ameer and advances on its own', async ({ page }) => {
    await page.goto('/');
    const section = page.locator('#Testimonials');
    await section.scrollIntoViewIfNeeded();
    await expect(section.getByText('Ameer Khalaf')).toBeVisible();
    await expect(section.getByText('Tina Raftopoulos')).toBeVisible({ timeout: 10000 });
  });

  test('pause, next and previous controls work', async ({ page }) => {
    await page.goto('/');
    const section = page.locator('#Testimonials');
    await section.getByRole('button', { name: 'Pause' }).click();
    await section.getByRole('button', { name: 'Next quote' }).click();
    await expect(section.getByText('Tina Raftopoulos')).toBeVisible();
    await section.getByRole('button', { name: 'Previous quote' }).click();
    await expect(section.getByText('Ameer Khalaf')).toBeVisible();
    await expect(section.getByRole('button', { name: 'Play' })).toBeVisible();
  });

  test('does not auto-play with reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const section = page.locator('#Testimonials');
    await section.scrollIntoViewIfNeeded();
    await expect(section.getByRole('button', { name: 'Pause' })).toHaveCount(0);
    await page.waitForTimeout(6000);
    await expect(section.getByText('Ameer Khalaf')).toBeVisible();
  });
});
