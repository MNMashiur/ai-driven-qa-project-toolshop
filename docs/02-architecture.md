# Toolshop System Architecture & API Design (Task A4)

## 1. System Context Diagram

```text
+---------------+       HTTPS (UI)       +-----------------------------------+
|  Guest / User | ---------------------> |  Toolshop Web Frontend (Angular)  |
|    / Admin    | <--------------------- |  https://practicesoftwaretesting  |
+---------------+                        +-----------------------------------+
                                                           |
                                                      REST API (JSON)
                                                      Bearer JWT Auth
                                                           v
                                         +-----------------------------------+
                                         |      Toolshop REST API (v5.0)     |
                                         |  api.practicesoftwaretesting.com  |
                                         +-----------------------------------+
                                                |                     |
                                                v                     v
                                         +-------------+     +------------------+
                                         |  Database   |     | External / Stub  |
                                         | (Users,     |     | Services (Email, |
                                         |  Products,  |     | Postcode Lookup) |
                                         |  Carts, etc)|     +------------------+
                                         +-------------+
```

## 2. Authentication Flow (JWT Bearer)

1. User submits `email` and `password` to `POST /users/login`.
2. API validates credentials and returns HTTP `200` with `access_token`, `token_type: "Bearer"`, and `expires_in: 120` (seconds `[verify]`).
3. Client attaches `Authorization: Bearer <access_token>` header to all protected endpoints (`/users/me`, `/invoices`, `/favorites`, `/messages`, `/totp/*`, and admin routes).
4. If the token expires, the client calls `GET /users/refresh` to obtain a new token.
5. On logout, the client calls `GET /users/logout` to invalidate the token.

## 3. Complete API Endpoints Table (from `openapi.json`)

| Domain | Method | Path | Auth Required | Purpose | SRS ID |
| --- | --- | --- | --- | --- | --- |
| **Auth / User** | POST | `/users/register` | No | Register a new customer | FR-AUTH-01, FR-AUTH-02, FR-AUTH-03 |
| **Auth / User** | POST | `/users/login` | No | Log in and get JWT token | FR-AUTH-04, FR-AUTH-05, FR-AUTH-06, FR-AUTH-07 |
| **Auth / User** | POST | `/users/forgot-password` | No | Reset password to `welcome02` | FR-AUTH-11 |
| **Auth / User** | POST | `/users/change-password` | Bearer | Change current user password | FR-AUTH-12 |
| **Auth / User** | GET | `/users/me` | Bearer | Get current user profile | FR-AUTH-08 |
| **Auth / User** | GET | `/users/logout` | Bearer | Invalidate current token | FR-AUTH-09 |
| **Auth / User** | GET | `/users/refresh` | Bearer | Refresh JWT token | FR-AUTH-10 |
| **Auth / User** | GET | `/users` | Bearer (Admin) | List all users | FR-ADM-03 |
| **Auth / User** | GET / QUERY | `/users/search` | Bearer (Admin) | Search users by name/city | FR-ADM-03 |
| **Auth / User** | GET / PUT / PATCH / DELETE | `/users/{userId}` | Bearer (DELETE: Admin) | Get/update/delete user | FR-ADM-03 |
| **TOTP** | POST | `/totp/setup` | Bearer | Generate TOTP secret & QR | FR-AUTH-13 |
| **TOTP** | POST | `/totp/verify` | Bearer | Verify 6-digit TOTP code | FR-AUTH-13 |
| **Products** | GET / QUERY | `/products` | No | Browse, filter, sort products | FR-PROD-01, FR-PROD-02, FR-PROD-03 |
| **Products** | POST | `/products` | Bearer (Admin) | Create a product | FR-ADM-01 |
| **Products** | GET / QUERY | `/products/search` | No | Search products by name | FR-PROD-04 |
| **Products** | GET | `/products/{productId}` | No | Get product details | FR-PROD-05 |
| **Products** | PUT / PATCH / DELETE | `/products/{productId}` | Bearer (Admin) | Update/delete product | FR-ADM-01 |
| **Products** | GET | `/products/{productId}/related` | No | Get related products | FR-PROD-06 |
| **Product Specs** | GET / POST | `/products/{productId}/specs` | GET: No, POST: Bearer | List/add product specs | FR-PROD-07 |
| **Product Specs** | GET / PUT / DELETE | `/products/{productId}/specs/{specId}` | GET: No, Write: Bearer | Manage a specific spec | FR-PROD-07 |
| **Product Specs** | GET | `/product-specs/names` | No | List distinct spec names | FR-PROD-07 |
| **Brands** | GET / POST | `/brands` | GET: No, POST: Admin | List/create brands | FR-PROD-09, FR-ADM-02 |
| **Brands** | GET / QUERY | `/brands/search` | No | Search brands by name | FR-PROD-09 |
| **Brands** | GET / PUT / PATCH / DELETE | `/brands/{brandId}` | DELETE: Admin | Manage specific brand | FR-PROD-09, FR-ADM-02 |
| **Categories** | GET / QUERY | `/categories/tree` | No | Category tree & subcategories | FR-PROD-08 |
| **Categories** | GET | `/categories/tree/{categoryId}` | No | Specific category tree | FR-PROD-08 |
| **Categories** | GET / POST | `/categories` | GET: No, POST: Admin | List/create categories | FR-PROD-08, FR-ADM-02 |
| **Categories** | GET / QUERY | `/categories/search` | No | Search categories | FR-PROD-08 |
| **Categories** | PUT / PATCH / DELETE | `/categories/{categoryId}` | DELETE: Admin | Update/delete category | FR-ADM-02 |
| **Images** | GET | `/images` | No | List all product images | FR-PROD-01 |
| **Carts** | POST | `/carts` | No | Create new cart | FR-CART-01 |
| **Carts** | POST | `/carts/{id}` | No | Add item to cart | FR-CART-02 |
| **Carts** | GET / DELETE | `/carts/{cartId}` | No | Get/delete cart | FR-CART-03, FR-CART-06 |
| **Carts** | PUT | `/carts/{cartId}/product/quantity` | No | Update item quantity | FR-CART-04 |
| **Carts** | DELETE | `/carts/{cartId}/product/{productId}` | No | Remove product from cart | FR-CART-05 |
| **Favorites** | GET / POST | `/favorites` | Bearer | List/add favorites | FR-FAV-01, FR-FAV-02 |
| **Favorites** | GET / DELETE | `/favorites/{favoriteId}` | Bearer | Get/delete favorite | FR-FAV-03 |
| **Invoices** | GET / POST | `/invoices` | Bearer | List own/all or create invoice | FR-CHK-01, FR-CHK-06 |
| **Invoices** | POST | `/invoices/guest` | No | Guest checkout invoice | FR-CHK-02 |
| **Invoices** | GET / QUERY | `/invoices/search` | Bearer | Search invoices | FR-CHK-06 |
| **Invoices** | GET / PUT / PATCH | `/invoices/{invoiceId}` | Bearer | Get/update invoice | FR-CHK-07 |
| **Invoices** | PUT | `/invoices/{invoiceId}/status` | Bearer (Admin) | Update invoice status | FR-ADM-04 |
| **Invoices** | GET | `/invoices/{invoice_number}/download-pdf` | Bearer | Download invoice PDF | FR-CHK-08 |
| **Invoices** | GET | `/invoices/{invoice_number}/download-pdf-status` | Bearer | Poll PDF generation status | FR-CHK-08 |
| **Payment** | POST | `/payment/check` | No | Validate payment details | FR-CHK-04 |
| **Postcode** | GET | `/postcode-lookup` | No | Lookup address by postcode | FR-CHK-05 |
| **Contact** | GET | `/messages` | Bearer | List own/all messages | FR-CONT-03 |
| **Contact** | POST | `/messages` | No / Optional | Submit contact message | FR-CONT-01 |
| **Contact** | POST | `/messages/{messageId}/attach-file` | No | Attach file to message | FR-CONT-02 |
| **Contact** | GET | `/messages/{messageId}` | Bearer | View specific message | FR-CONT-03 |
| **Contact** | POST | `/messages/{messageId}/reply` | Bearer (Admin) | Reply to message | FR-ADM-04 |
| **Contact** | PUT | `/messages/{messageId}/status` | Bearer (Admin) | Update message status | FR-ADM-04 |
| **Reports** | GET | `/reports/total-sales-per-country` | Bearer (Admin) | Sales per country report | FR-ADM-05 |
| **Reports** | GET | `/reports/top10-purchased-products` | Bearer (Admin) | Top 10 products report | FR-ADM-05 |
| **Reports** | GET | `/reports/top10-best-selling-categories` | Bearer (Admin) | Top 10 categories report | FR-ADM-05 |
| **Reports** | GET | `/reports/total-sales-of-years` | Bearer (Admin) | Yearly sales report | FR-ADM-05 |
| **Reports** | GET | `/reports/average-sales-per-month` | Bearer (Admin) | Monthly sales averages | FR-ADM-05 |
| **Reports** | GET | `/reports/average-sales-per-week` | Bearer (Admin) | Weekly sales averages | FR-ADM-05 |
| **Reports** | GET | `/reports/customers-by-country` | Bearer (Admin) | Customers by country | FR-ADM-05 |
| **Stream** | GET | `/sales-stream` | No | SSE live sales feed | Out of scope (UI demo) |

## 4. Test Seams (Where We Hook Our Automation)

1. **API Auth Seam:** Use `POST /users/login` in Playwright global setup to fetch a JWT once and reuse it across authenticated tests.
2. **Test Data Seam:** Create fresh users (`POST /users/register`), carts (`POST /carts`), and favorites (`POST /favorites`) via API before tests, and delete them afterward.
3. **Contract Seam:** Validate API JSON responses directly against `openapi.json` schemas (`UserResponse`, `ProductResponse`, `InvoiceResponse`).
4. **UI-to-API Seam:** Intercept network responses in Playwright to assert the UI shows the exact price, product name, and error messages returned by the backend.

## 5. Testability Risks

1. **Short JWT Expiry (`expires_in: 120`):** Tokens expiring quickly during long UI test runs may cause sudden `401` failures unless refreshed or re-authenticated per worker.
2. **Account Lockout (`423 Locked`):** Repeated negative login tests on the same shared test account can lock it out and break subsequent tests.
3. **Shared Public Environment:** Because `practicesoftwaretesting.com` is a shared demo site, other users may add/modify products or data at the same time.
4. **Hardcoded Forgot-Password Reset:** `POST /users/forgot-password` resets passwords to `welcome02`, so running it against the main test account breaks login tests.
5. **Async PDF Generation:** Invoice PDF downloads require polling `/download-pdf-status`, which can cause flaky timeouts in CI if not handled cleanly.
6. **Non-standard HTTP `QUERY` Method:** Several search endpoints also expose an RFC 10008 `QUERY` method, which some HTTP clients do not support natively.