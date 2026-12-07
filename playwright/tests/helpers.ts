import { expect, type Page } from '@playwright/test';

export const env = {
  adminUrl: process.env.ADMIN_URL || 'http://localhost:9000/app',
  adminEmail: process.env.ADMIN_EMAIL || 'admin@test.com',
  adminPassword: process.env.ADMIN_PASSWORD || 'supersecret',
};

/** Product links on the storefront listing (the starter prefixes paths with a country code). */
export const productLinks = (page: Page) => page.locator('a[href*="/products/"]');

/** Opens the store listing and clicks the first product. */
export async function openFirstProduct(page: Page) {
  await page.goto('/store');
  await productLinks(page).first().click();
  await expect(page).toHaveURL(/\/products\//);
}

/**
 * Picks the first value in every option group, then adds the variant to the cart.
 * Lesson from run 1 (SMOKE-04): a product with several options (size + colour) keeps
 * Add to cart disabled until *every* group has a selection, so pick one per group.
 */
export async function addCurrentProductToCart(page: Page) {
  const groups = page.locator('[data-testid="product-options"]');
  const groupCount = await groups.count();
  for (let i = 0; i < groupCount; i++) {
    await groups.nth(i).locator('[data-testid="option-button"]').first().click();
  }

  const addButton = page
    .getByTestId('add-product-button')
    .or(page.getByRole('button', { name: /add to cart/i }))
    .first();
  await expect(addButton).toBeEnabled();
  await addButton.click();

  // The nav cart link reads "Cart (n)"; wait until it shows at least one item
  // instead of guessing with networkidle.
  await expect(page.getByTestId('nav-cart-link')).toHaveText(/\(\s*[1-9]\d*\s*\)/);
}
