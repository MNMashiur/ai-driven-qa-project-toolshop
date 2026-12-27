const { test, expect } = require('../../src/fixtures/testFixtures');

test.describe('API: Cart, Favorites & Contact', () => {
    test('TC-CART-001/002/006/011 @P1 FR-CART-01/02/03/06: Full cart lifecycle via API', async ({ apiClient }) => {
        // Get a real product ID
        const prodRes = await apiClient.getProducts({ page: 1 });
        const prodBody = await prodRes.json();
        const productId = prodBody.data[0].id;

        // Create cart
        const createRes = await apiClient.createCart();
        expect(createRes.status()).toBe(201);
        const { id: cartId } = await createRes.json();
        expect(cartId).toBeTruthy();

        // Add item
        const addRes = await apiClient.addItemToCart(cartId, productId, 1);
        expect(addRes.status()).toBe(200);
        const addBody = await addRes.json();
        expect(addBody.result).toBe('item added or updated');

        // Get cart
        const getRes = await apiClient.getCart(cartId);
        expect(getRes.status()).toBe(200);

        // Cleanup: delete cart
        const delRes = await apiClient.deleteCart(cartId);
        expect(delRes.status()).toBe(204);
    });

    test('TC-CART-004 @P1 FR-CART-02: Add item with quantity 0 returns 422', async ({ apiClient }) => {
        const prodRes = await apiClient.getProducts({ page: 1 });
        const productId = (await prodRes.json()).data[0].id;

        const createRes = await apiClient.createCart();
        const { id: cartId } = await createRes.json();

        const addRes = await apiClient.addItemToCart(cartId, productId, 0);
        expect([404, 422]).toContain(addRes.status());

        await apiClient.deleteCart(cartId);
    });

    test('TC-FAV-001/005 @P1 FR-FAV-01/03: Add and remove favorite with cleanup', async ({ apiClient }) => {
        const favEmail = `qa_fav_${Date.now()}@example.com`;
        const favPassword = 'Str0ng!Password#2026';

        await apiClient.register({
            first_name: 'QA',
            last_name: 'Fav',
            address: {
                street: '123 Test St',
                city: 'Amsterdam',
                state: 'NH',
                country: 'NL',
                postal_code: '1234AA',
            },
            dob: '1995-05-10',
            phone: '0612345678',
            email: favEmail,
            password: favPassword,
        });

        const loginRes = await apiClient.login(favEmail, favPassword);
        expect(loginRes.status()).toBe(200);
        const { access_token } = await loginRes.json();

        const prodRes = await apiClient.getProducts({ page: 1 });
        const productId = (await prodRes.json()).data[0].id;

        const favRes = await apiClient.addFavorite(access_token, productId);
        expect([200, 201, 409]).toContain(favRes.status());

        if (favRes.status() === 200 || favRes.status() === 201) {
            const { id: favId } = await favRes.json();
            const delRes = await apiClient.deleteFavorite(access_token, favId);
            expect(delRes.status()).toBe(204);
        }

        const regRes = await apiClient.register({
            first_name: 'QA',
            last_name: 'Fav',
            address: {
                street: '123 Test St',
                city: 'Amsterdam',
                state: 'NH',
                country: 'NL',
                postal_code: '1234AA',
            },
            dob: '1995-05-10',
            phone: '0612345678',
            email: favEmail,
            password: favPassword,
        });
        if (regRes.status() !== 201) {
            throw new Error(`Register failed (${regRes.status()}): ${await regRes.text()}`);
        }

    });


    test('TC-CONT-001 @P1 FR-CONT-01: Submit valid contact message', async ({ apiClient }) => {
        const res = await apiClient.sendMessage({
            name: 'QA Automation',
            email: 'qa-bot@example.com',
            subject: 'Test Inquiry',
            message: 'This is a valid automated QA contact message check.',
        });
        expect(res.status()).toBe(200);
        const body = await res.json();
        expect(body).toHaveProperty('id');
        expect(body.name).toBe('QA Automation');

    });
});
