import { test, expect } from '@playwright/test';
import { addCurrentProductToCart, openFirstProduct, productLinks } from './helpers';

test.describe('Storefront smoke @smoke', () => {
  test('SMOKE-01 storefront home loads', async ({ page }) => {
    const res = await page.goto('/');
    expect(res?.status()).toBeLessThan(400);
    await expect(page.locator('body')).toBeVisible();
  });

  test('SMOKE-02 store page lists products [TC-001]', async ({ page }) => {
    await page.goto('/store');
    await expect(productLinks(page).first()).toBeVisible();
  });

  test('SMOKE-03 product detail has add-to-cart [TC-002]', async ({ page }) => {
    await openFirstProduct(page);
    await expect(page.getByRole('heading').first()).toBeVisible();
    await expect(
      page.getByTestId('add-product-button').or(page.getByRole('button', { name: /add to cart|select/i })).first(),
    ).toBeVisible();
  });

  test('SMOKE-04 add product to cart [TC-005]', async ({ page }) => {
    await openFirstProduct(page);
    await addCurrentProductToCart(page);

    await page.goto('/cart');
    // Each cart line in the starter is a table row with data-testid="product-row".
    await expect(page.getByTestId('product-row').first()).toBeVisible();
  });

  test('SMOKE-05 account page shows sign-in [TC-018]', async ({ page }) => {
    await page.goto('/account');
    await expect(
      page.getByTestId('sign-in-button').or(page.getByRole('button', { name: /sign in|log in/i })).first(),
    ).toBeVisible();
  });
});

test.describe('Storefront end-to-end @e2e', () => {
  test('E2E-01 guest checkout with manual payment [TC-010]', async ({ page }) => {
    const email = `qa.user+e2e${Date.now()}@example.com`;

    await openFirstProduct(page);
    await addCurrentProductToCart(page);
    await page.goto('/cart');
    await page.getByRole('button', { name: /go to checkout/i }).or(page.getByRole('link', { name: /go to checkout/i })).first().click();

    // Address step: fields located by name attribute (lesson from SMOKE-06, run 1).
    await page.locator('input[name="shipping_address.first_name"]').fill('QA');
    await page.locator('input[name="shipping_address.last_name"]').fill('Tester');
    await page.locator('input[name="shipping_address.address_1"]').fill('1 Test Street');
    await page.locator('input[name="shipping_address.postal_code"]').fill('10115');
    await page.locator('input[name="shipping_address.city"]').fill('Testville');
    const country = page.locator('select[name="shipping_address.country_code"]');
    if (!(await country.inputValue())) {
      await country.selectOption({ index: 1 });
    }
    await page.locator('input[name="email"]').fill(email);
    await page.getByRole('button', { name: /continue to delivery/i }).click();

    // Delivery step: take the first shipping option.
    await page.getByTestId('delivery-option-radio').first().click();
    await page.getByRole('button', { name: /continue to payment/i }).click();

    // Payment step: manual / system default provider is pre-selected when it is the only one.
    const manual = page.getByText(/manual payment/i).first();
    if (await manual.isVisible()) await manual.click();
    await page.getByRole('button', { name: /continue to review/i }).click();

    await page.getByRole('button', { name: /place order/i }).click();

    await expect(page).toHaveURL(/\/order\/.+\/confirmed/);
    await expect(page.getByText(/thank you/i).first()).toBeVisible();
    await expect(page.getByText(email).first()).toBeVisible();
  });
});
