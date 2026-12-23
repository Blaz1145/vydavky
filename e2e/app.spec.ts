import { expect, test } from '@playwright/test';

test('opens the overview tab by default', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/tabs\/tab1$/);
  await expect(page.locator('ion-tab-bar')).toContainText('Výdavky');
});
