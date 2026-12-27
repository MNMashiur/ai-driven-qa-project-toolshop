const { test, expect } = require('../../src/fixtures/testFixtures');

test.describe('API: Product Catalog, Search & Performance', () => {
  test('TC-PROD-001 @P1 FR-PROD-01 NFR-01: GET /products returns paginated list < 2000ms', async ({ apiClient }) => {
    const start = Date.now();
    const res = await apiClient.getProducts({ page: 1 });
    const duration = Date.now() - start;

    expect(res.status()).toBe(200);
    expect(duration).toBeLessThan(2000);

    const body = await res.json();
    expect(body.current_page).toBe(1);
    expect(Array.isArray(body.data)).toBe(true);
    expect(body.data.length).toBeGreaterThan(0);

    const first = body.data[0];
    expect(first).toHaveProperty('id');
    expect(first).toHaveProperty('name');
    expect(first).toHaveProperty('price');
    expect(first).toHaveProperty('in_stock');
  });

  test('TC-PROD-009 @P1 FR-PROD-04 NFR-02: Search products by keyword < 2000ms', async ({ apiClient }) => {
    const start = Date.now();
    const res = await apiClient.searchProducts('hammer');
    const duration = Date.now() - start;

    expect(res.status()).toBe(200);
    expect(duration).toBeLessThan(2000);

    const body = await res.json();
    expect(body.data.length).toBeGreaterThan(0);
    for (const item of body.data) {
      expect(item.name.toLowerCase()).toContain('hammer');
    }
  });

  test('TC-PROD-010 @P1 FR-PROD-04: Search with unmatched keyword returns empty list', async ({ apiClient }) => {
    const res = await apiClient.searchProducts('zzzznoitem999');
    expect([200, 404]).toContain(res.status());

    if (res.status() === 200) {
      const body = await res.json();
      expect(body.data.length).toBe(0);
    }
  });

  test('TC-PROD-012 @P1 FR-PROD-05: Invalid product ID returns 404', async ({ apiClient }) => {
    const res = await apiClient.getProductById('invalid-id-99999');
    expect(res.status()).toBe(404);
  });

  test('TC-PROD-004 @P1 FR-PROD-02: Filter products by price range', async ({ apiClient }) => {
    const res = await apiClient.getProducts({ between: 'price,10,30' });
    expect(res.status()).toBe(200);

    const body = await res.json();
    for (const item of body.data) {
      expect(item.price).toBeGreaterThanOrEqual(10);
      expect(item.price).toBeLessThanOrEqual(30);
    }
  });
});
