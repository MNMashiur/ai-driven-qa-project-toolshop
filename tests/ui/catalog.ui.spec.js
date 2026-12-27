const { test, expect } = require('../../src/fixtures/testFixtures');
const AxeBuilder = require('@axe-core/playwright').default;

test.describe('UI: Product Catalog, Search & Accessibility', () => {
  test('TC-PROD-001 @P1 FR-PROD-01: Home page loads product cards', async ({ homePage }) => {
    await homePage.goto();
    await expect(homePage.productCards.first()).toBeVisible();
    const count = await homePage.productCards.count();
    expect(count).toBeGreaterThan(0);
  });

  test('TC-PROD-009 @P1 FR-PROD-04: Search displays matching products', async ({ homePage }) => {
    await homePage.goto();
    await homePage.searchProduct('hammer');
    await expect(homePage.productCards.first()).toBeVisible();
    const firstCardText = await homePage.productCards.first().innerText();
    expect(firstCardText.toLowerCase()).toContain('hammer');
  });

  test('TC-PROD-011 @P1 FR-PROD-05: User can open product details page', async ({ homePage, productPage }) => {
    await homePage.goto();
    await homePage.openFirstProduct();
    await expect(productPage.productName).toBeVisible();
    await expect(productPage.unitPrice).toBeVisible();
    await expect(productPage.addToCartBtn).toBeVisible();
  });

  test('TC-NFR-003 @P2 NFR-08: Home page has 0 critical axe-core violations', async ({ page, homePage }) => {
    await homePage.goto();
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    const critical = results.violations.filter((v) => v.impact === 'critical');
    expect(critical).toEqual([]);
  });
});
