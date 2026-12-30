import { expect, test } from '@playwright/test';

const featured = ['Medirecords', 'Performativ', 'Clinic To Cloud', 'Adally'];
const moreWork = ['Databased', 'Meegle', 'Meegle Monitoring', 'Helpbert', 'Dejablog (CMS)'];

test.describe('Projects Section', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('featured projects come first, starting with Medirecords', async ({ page }) => {
    await expect(page.locator('#Projects').getByRole('heading', { level: 3 })).toHaveText([...featured, ...moreWork]);
  });

  for (const project of ['Medirecords', 'Databased']) {
    for (const action of ['My role', 'Team']) {
      test(`${project}: "${action}" opens a dialog that closes on Escape`, async ({ page }) => {
        // Focusing first mirrors keyboard use, which must uncover buttons sitting under a featured screenshot.
        const button = page.getByRole('button', { name: `${action} at ${project}` });
        await button.focus();
        await button.click();
        const dialog = page.getByRole('dialog');
        await expect(dialog).toBeVisible();
        await page.keyboard.press('Escape');
        await expect(dialog).not.toBeVisible();
      });
    }
  }

  for (const project of moreWork) {
    test(`${project}: thumbnail opens an image preview`, async ({ page }) => {
      await page.getByRole('button', { name: `Preview ${project}`, exact: true }).click();
      const dialog = page.getByRole('dialog', { name: `${project} preview` });
      await expect(dialog.getByRole('img', { name: `${project} screenshot` })).toBeVisible();
      await dialog.getByRole('button', { name: 'Close' }).click();
      await expect(dialog).not.toBeVisible();
    });
  }
});
