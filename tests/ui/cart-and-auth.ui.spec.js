const { test, expect } = require('../../src/fixtures/testFixtures');

test.describe('UI: Authenticated Account & Cart Flows', () => {
  test('TC-AUTH-016 @P1 FR-AUTH-04: Logged-in user can access /account page', async ({ page }) => {
    await page.goto('/account');
    await expect(page).toHaveURL(/\/account/);
  });

  test('TC-CART-002 @P1 FR-CART-02: User can add a product to cart from details page', async ({ homePage, productPage }) => {
    await homePage.goto();
    await homePage.openFirstProduct();
    await expect(productPage.addToCartBtn).toBeEnabled();
    await productPage.addToCart();
    await expect(productPage.toastMessage).toBeVisible();
  });
});
