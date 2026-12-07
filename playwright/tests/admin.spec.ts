import { test, expect } from '@playwright/test';
import { env } from './helpers';

test.describe('Admin smoke @smoke', () => {
  test('SMOKE-06 admin can log in and see products [TC-021]', async ({ page }) => {
    await page.goto(`${env.adminUrl}/login`);
    await page.locator('input[name="email"]').fill(env.adminEmail);
    await page.locator('input[name="password"]').fill(env.adminPassword);
    await page.getByRole('button', { name: /continue|sign in|log in/i }).click();

    // Run 1 failure: the test navigated to /products before the session cookie was set,
    // so it bounced back to /login. Wait until the app has actually left the login page.
    await page.waitForURL((url) => !url.pathname.endsWith('/login'));

    await page.goto(`${env.adminUrl}/products`);
    await expect(page.getByRole('heading', { name: /products/i }).first()).toBeVisible();
  });

  test('SMOKE-07 wrong admin password is rejected', async ({ page }) => {
    await page.goto(`${env.adminUrl}/login`);
    await page.locator('input[name="email"]').fill(env.adminEmail);
    await page.locator('input[name="password"]').fill('definitely-wrong-password');
    await page.getByRole('button', { name: /continue|sign in|log in/i }).click();

    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByText(/invalid|incorrect|wrong/i).first()).toBeVisible();
  });
});
