const { test, expect } = require('../../src/fixtures/testFixtures');

const uniqueEmail = `qa_auth_${Date.now()}@example.com`;
const testPassword = 'Str0ng!Password#2026';

test.describe('API: Authentication & User Management', () => {
  test.beforeAll(async ({ apiClient }) => {
    const regRes = await apiClient.register({
      first_name: 'QA',
      last_name: 'Tester',
      address: {
        street: '123 Test St',
        city: 'Amsterdam',
        state: 'NH',
        country: 'NL',
        postal_code: '1234AA',
      },
      dob: '1995-05-10',
      phone: '0612345678',
      email: uniqueEmail,
      password: testPassword,
    });
    if (regRes.status() !== 201) {
      throw new Error(`Register failed (${regRes.status()}): ${await regRes.text()}`);
    }
  });


  test('TC-AUTH-016 @P1 FR-AUTH-04: Login returns Bearer JWT token', async ({ apiClient }) => {
    const res = await apiClient.login(uniqueEmail, testPassword);
    expect(res.status()).toBe(200);

    const body = await res.json();
    expect(body.token_type.toLowerCase()).toBe('bearer');
    expect(typeof body.access_token).toBe('string');
    expect(body.access_token.length).toBeGreaterThan(20);
    expect(body.expires_in).toBeGreaterThan(0);
  });

  test('TC-AUTH-017 @P1 FR-AUTH-05: Login rejects wrong password with 401', async ({ apiClient }) => {
    const res = await apiClient.login(uniqueEmail, 'WrongPassword123!');
    expect(res.status()).toBe(401);
  });

  test('TC-AUTH-021 @P1 FR-AUTH-08: Authenticated user can fetch /users/me', async ({ apiClient }) => {
    const loginRes = await apiClient.login(uniqueEmail, testPassword);
    expect(loginRes.status()).toBe(200);
    const { access_token } = await loginRes.json();

    const meRes = await apiClient.getMe(access_token);
    expect(meRes.status()).toBe(200);

    const profile = await meRes.json();
    expect(profile.email).toBe(uniqueEmail);
  });

  test('TC-AUTH-022 @P1 FR-AUTH-08: Unauthenticated /users/me returns 401', async ({ request }) => {
    const baseUrl = process.env.API_BASE_URL || 'https://api.practicesoftwaretesting.com';
    const res = await request.get(`${baseUrl}/users/me`);
    expect(res.status()).toBe(401);
  });

  test('TC-AUTH-003 @P1 FR-AUTH-03: Register rejects empty payload with 422', async ({ apiClient }) => {
    const res = await apiClient.register({});
    expect(res.status()).toBe(422);
  });

  test('TC-AUTH-023 @P1 FR-AUTH-09: Logout invalidates JWT token', async ({ apiClient }) => {
    const loginRes = await apiClient.login(uniqueEmail, testPassword);
    expect(loginRes.status()).toBe(200);
    const { access_token } = await loginRes.json();

    const logoutRes = await apiClient.logout(access_token);
    expect(logoutRes.status()).toBe(200);

    const meAfterLogout = await apiClient.getMe(access_token);
    expect(meAfterLogout.status()).toBe(401);
  });
});
