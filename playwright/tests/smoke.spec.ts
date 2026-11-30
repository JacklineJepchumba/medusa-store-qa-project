import { test, expect } from '@playwright/test';

const ENV = (globalThis as typeof globalThis & {
  process?: { env?: Record<string, string | undefined> };
}).process?.env ?? {};

const ADMIN_URL = ENV.ADMIN_URL || 'http://localhost:9000/app';
const ADMIN_EMAIL = ENV.ADMIN_EMAIL || 'admin@test.com';
const ADMIN_PASSWORD = ENV.ADMIN_PASSWORD || 'supersecret';

test('SMOKE-01 storefront home loads', async ({ page }) => {
  const res = await page.goto('/');
  expect(res?.status()).toBeLessThan(400);
  await expect(page.locator('body')).toBeVisible();
});

test('SMOKE-02 store page lists products', async ({ page }) => {
  await page.goto('/store');
  const links = page.locator('a[href*="/products/"]');
  await expect(links.first()).toBeVisible();
});

test('SMOKE-03 product detail has add-to-cart', async ({ page }) => {
  await page.goto('/store');
  await page.locator('a[href*="/products/"]').first().click();
  await expect(page.getByRole('button', { name: /add to cart|select/i }).first()).toBeVisible();
});

test('SMOKE-04 add product to cart', async ({ page }) => {
  await page.goto('/store');
  await page.locator('a[href*="/products/"]').first().click();
  const option = page.locator('[data-testid="option-button"]').first();
  if (await option.count()) await option.click();
  await page.getByRole('button', { name: /add to cart/i }).click();
  await page.waitForLoadState('networkidle');
  await page.goto('/cart', { waitUntil: 'networkidle' });
  await expect(page.locator('a[href*="/products/"]').first()).toBeVisible();
});

test('SMOKE-05 account page shows sign-in', async ({ page }) => {
  await page.goto('/account');
  await expect(page.getByRole('button', { name: /sign in|log in/i })).toBeVisible();
});

test('SMOKE-06 admin can log in and see products', async ({ page }) => {
  await page.goto(`${ADMIN_URL}/login`);
  await page.locator('input[name="email"]').fill(ADMIN_EMAIL);
  await page.locator('input[name="password"]').fill(ADMIN_PASSWORD);
  await page.getByRole('button', { name: /continue|sign in|log in/i }).click();
  await page.goto(`${ADMIN_URL}/products`);
  await expect(page.getByRole('heading', { name: /products/i }).first()).toBeVisible();
});