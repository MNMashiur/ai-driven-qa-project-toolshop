# Toolshop Software Requirements Specification v1.0

## Change history
| Version | Date | Change | Source |
|---|---|---|---|
| v1.0 | 2026-12-27 | Initial complete SRS draft from live app and OpenAPI spec v5.0.0 | Initial |

## 1. Introduction
### Purpose
This document defines the functional, API, and non-functional requirements for the **Toolshop** web application (`https://practicesoftwaretesting.com`) and its REST API (`https://api.practicesoftwaretesting.com`). It serves as the single source of truth for QA design, BDD acceptance criteria, test cases, automation, and defect reporting.

### Scope (In / Out)
- **In Scope:** User registration/login/auth, product catalog (browse, search, filter, sort, details), shopping cart, checkout/invoices/payments, favorites, contact form, admin management, REST API contracts, and measurable NFRs.
- **Out of Scope:** Third-party email delivery infrastructure, real payment processor settlement, production load/stress testing, and Bug Hunting mode defects (tracked separately in `docs/evidence/bugs-found.md`).

### Glossary
- **FR:** Functional Requirement
- **API:** Application Programming Interface requirement
- **NFR:** Non-Functional Requirement
- **JWT:** JSON Web Token used for Bearer authentication
- **TOTP:** Time-based One-Time Password (2FA)
- **P1 / P2 / P3:** Priority 1 (must work), Priority 2 (important), Priority 3 (nice to have)
- **`[verify]`:** Unconfirmed behavior requiring live-app verification in Task A7

### References
- Toolshop UI: `https://practicesoftwaretesting.com`
- Toolshop API Spec: `docs/evidence/openapi.json` (OpenAPI 3.2.0, version 5.0.0)
- Feature Inventory: `docs/evidence/feature-inventory.md`

## 2. Overall Description
### User Classes
- **Guest:** Unauthenticated visitor who can browse/search/filter products, manage a cart, submit contact messages, register, and perform guest checkout.
- **Customer (User):** Authenticated user who can manage their profile, change password, save favorites, view their own invoices and messages, and check out.
- **Admin:** Authenticated administrator who can manage products, brands, categories, users, all invoices, all contact messages, and view sales reports.

### Environment
- Web UI: Chromium, Firefox, and WebKit (desktop viewports)
- API Base URL: `https://api.practicesoftwaretesting.com`
- Auth Mechanism: Bearer JWT (`apiAuth` security scheme)

### Constraints
- Automated tests must run against the **normal** Toolshop version, never the Bug Hunting version.
- Tests must use their own registered accounts and clean up created data via API.
- Passwords and tokens must live only in `.env` (never committed to Git).

### Assumptions
- All items tagged `[verify]` below are assumptions pending live UI/DevTools confirmation during Task A7.

---

## 3. Functional Requirements

### 3.1 Authentication & User Management (`AUTH`)

| ID | Requirement | Priority | Acceptance Criteria | Source |
|---|---|---|---|---|
| FR-AUTH-01 | A guest can register a new customer account with valid details. | P1 | Given valid `first_name` (<=40 chars), `last_name` (<=20 chars), `email` (<=256 chars), `password` (>=8 chars with uppercase, lowercase, number, and symbol), `dob` (18–75 years ago), `phone` (<=24 chars), and `address` fields, submitting registration creates the account and returns HTTP `201` with user details. | API: `POST /users/register` |
| FR-AUTH-02 | Registration rejects duplicate email addresses. | P1 | Given an email that already exists, submitting registration returns HTTP `409 Conflict` with a duplicate conflict message and does not create a second account. | API: `POST /users/register` |
| FR-AUTH-03 | Registration rejects invalid or missing required fields. | P1 | Given missing `first_name`, `last_name`, `email`, or `password`, or a password shorter than 8 chars / missing required character classes, or a `dob` outside 18–75 years ago, registration returns HTTP `422 Unprocessable Entity`. | API: `POST /users/register` |
| FR-AUTH-04 | A registered user can log in with valid email and password. | P1 | Given a registered email and matching password, submitting login returns HTTP `200` with `access_token`, `token_type: "Bearer"`, and `expires_in: 120`, and redirects the user to their account view. `[verify]` redirect destination in live UI. | API: `POST /users/login`, Screen: Login |
| FR-AUTH-05 | Login rejects invalid credentials. | P1 | Given an unregistered email or wrong password, login returns HTTP `401 Unauthorized` and displays an error message without issuing a token. `[verify]` exact UI error message text. | API: `POST /users/login` |
| FR-AUTH-06 | Login locks out accounts after too many failed attempts. | P2 | After repeated failed login attempts, `POST /users/login` returns HTTP `423 Locked` ("Account locked, too many failed attempts"). `[verify]` exact failed attempt threshold in live app. | API: `POST /users/login` |
| FR-AUTH-07 | Login denies disabled accounts. | P2 | Given an account with `enabled: false`, login returns HTTP `403 Forbidden` ("Account disabled"). | API: `POST /users/login` |
| FR-AUTH-08 | An authenticated user can view their own profile. | P1 | With a valid Bearer token, `GET /users/me` returns HTTP `200` with `first_name`, `last_name`, `email`, `address`, `phone`, `dob`, and `totp_enabled`. Without a token, it returns HTTP `401 Unauthorized`. | API: `GET /users/me` |
| FR-AUTH-09 | An authenticated user can log out and invalidate their token. | P1 | Calling `GET /users/logout` with a valid Bearer token returns HTTP `200` with message `"Successfully logged out"`, and subsequent authenticated calls with that token return HTTP `401`. | API: `GET /users/logout` |
| FR-AUTH-10 | A user can refresh an active JWT token. | P2 | Calling `GET /users/refresh` with a valid Bearer token returns HTTP `200` with a new `access_token`, `token_type: "Bearer"`, and `expires_in: 120`. Invalid/expired tokens return HTTP `400` or `401`. | API: `GET /users/refresh` |
| FR-AUTH-11 | A user can request a password reset via forgot password. | P2 | Submitting `POST /users/forgot-password` with a valid email returns HTTP `200` (`success: true`) and resets the password to `welcome02` per the API spec. `[verify]` live UI confirmation message. | API: `POST /users/forgot-password` |
| FR-AUTH-12 | An authenticated user can change their password. | P2 | Submitting `POST /users/change-password` with matching `current_password`, `new_password`, and `new_password_confirmation` returns HTTP `200` (`success: true`). Unauthenticated requests return HTTP `401`. | API: `POST /users/change-password` |
| FR-AUTH-13 | An authenticated user can set up and verify TOTP 2FA. | P3 | `POST /totp/setup` returns HTTP `200` with `secret` and `qrCodeUrl`; `POST /totp/verify` with a valid 6-digit code returns HTTP `200` ("TOTP enabled successfully") and an invalid code returns HTTP `400` ("Invalid TOTP"). | API: `POST /totp/setup`, `POST /totp/verify` |

### 3.2 Product Catalog, Search & Details (`PROD`)

| ID | Requirement | Priority | Acceptance Criteria | Source |
|---|---|---|---|---|
| FR-PROD-01 | Guests and users can browse the paginated product catalog. | P1 | `GET /products` returns HTTP `200` with pagination metadata (`current_page`, `last_page`, `per_page`, `total`) and a `data` array of products. | API: `GET /products` |
| FR-PROD-02 | Users can filter products by brand, category, rental flag, and price range. | P1 | Calling `GET /products` with `by_brand`, `by_category`, `is_rental`, or `between=price,min,max` returns HTTP `200` containing only matching products. `[verify]` price slider bounds in live UI. | API: `GET /products` |
| FR-PROD-03 | Users can sort the product catalog by name or price. | P2 | Calling `GET /products` with `sort=name,asc`, `sort=name,desc`, `sort=price,asc`, or `sort=price,desc` returns HTTP `200` with `data` ordered strictly by the chosen field and direction. | API: `GET /products` |
| FR-PROD-04 | Users can search products by name keyword. | P1 | Calling `GET /products/search?q=<phrase>` returns HTTP `200` with paginated products whose `name` matches `<phrase>`. `[verify]` empty/no-result UI message. | API: `GET /products/search` |
| FR-PROD-05 | Users can view a single product's full details. | P1 | Calling `GET /products/{productId}` returns HTTP `200` with `name`, `description`, `price`, `in_stock`, `is_rental`, `co2_rating`, `is_eco_friendly`, `brand`, `category`, and `product_image`. Unknown ID returns HTTP `404`. | API: `GET /products/{productId}` |
| FR-PROD-06 | Users can view related products on a product details page. | P2 | Calling `GET /products/{productId}/related` returns HTTP `200` with an array of related products. Invalid `productId` returns HTTP `404`. | API: `GET /products/{productId}/related` |
| FR-PROD-07 | Users can view technical specifications for a product. | P3 | Calling `GET /products/{productId}/specs` returns HTTP `200` with an array of spec objects (`spec_name`, `spec_value`, `spec_unit`). | API: `GET /products/{productId}/specs` |
| FR-PROD-08 | Users can browse the category hierarchy including subcategories. | P2 | `GET /categories/tree` (optional `by_category_slug`) returns HTTP `200` with nested `sub_categories`; `GET /categories` returns the flat list. | API: `GET /categories/tree`, `GET /categories` |
| FR-PROD-09 | Users can browse and search available brands. | P2 | `GET /brands` returns HTTP `200` with all brands (`id`, `name`, `slug`); `GET /brands/search?q=<phrase>` returns matching brands. | API: `GET /brands`, `GET /brands/search` |

### 3.3 Shopping Cart (`CART`)

| ID | Requirement | Priority | Acceptance Criteria | Source |
|---|---|---|---|---|
| FR-CART-01 | A user or guest can create a new shopping cart. | P1 | `POST /carts` returns HTTP `201` with a JSON object containing the created cart `id`. | API: `POST /carts` |
| FR-CART-02 | Users can add a product and quantity to an existing cart. | P1 | `POST /carts/{id}` with valid `product_id` and `quantity` returns HTTP `200` with `{"result": "item added or updated"}`. Missing fields or invalid quantity returns HTTP `422`. | API: `POST /carts/{id}` |
| FR-CART-03 | Users can retrieve their current cart contents. | P1 | `GET /carts/{cartId}` returns HTTP `200` with the cart data. An unknown `cartId` returns HTTP `404` ("Requested item not found"). | API: `GET /carts/{cartId}` |
| FR-CART-04 | Users can update the quantity of an item in their cart. | P1 | `PUT /carts/{cartId}/product/quantity` with `product_id` and positive integer `quantity` returns HTTP `200` (`success: true`). Invalid values return HTTP `422`. `[verify]` min/max quantity limit in UI. | API: `PUT /carts/{cartId}/product/quantity` |
| FR-CART-05 | Users can remove a specific product from their cart. | P1 | `DELETE /carts/{cartId}/product/{productId}` returns HTTP `204 No Content`. Non-existent cart or product returns HTTP `404`. | API: `DELETE /carts/{cartId}/product/{productId}` |
| FR-CART-06 | Users can delete an entire cart. | P2 | `DELETE /carts/{cartId}` returns HTTP `204 No Content`. Unknown `cartId` returns HTTP `404`. | API: `DELETE /carts/{cartId}` |

### 3.4 Checkout, Payments & Invoices (`CHK`)

| ID | Requirement | Priority | Acceptance Criteria | Source |
|---|---|---|---|---|
| FR-CHK-01 | An authenticated user can place an order (create an invoice). | P1 | `POST /invoices` with valid Bearer token, `cart_id`, billing address fields (`billing_street`, `billing_city`, `billing_state`, `billing_country`, `billing_postal_code`), `payment_method`, and `payment_details` returns HTTP `200` with `invoice_number`, `subtotal`, `total`, and `invoicelines`. | API: `POST /invoices` |
| FR-CHK-02 | A guest can complete checkout without logging in. | P2 | `POST /invoices/guest` with required invoice fields plus `guest_email`, `guest_first_name`, and `guest_last_name` returns HTTP `200` with `InvoiceResponse`. Invalid payload returns HTTP `422`. | API: `POST /invoices/guest` |
| FR-CHK-03 | Checkout rejects missing billing or payment details. | P1 | Submitting `POST /invoices` with missing required billing fields or invalid `payment_method` (not in `bank-transfer`, `cash-on-delivery`, `credit-card`, `buy-now-pay-later`, `gift-card`) returns HTTP `422`. | API: `POST /invoices` |
| FR-CHK-04 | Users can validate payment details before finalizing an order. | P2 | `POST /payment/check` with valid `payment_method` and `payment_details` returns HTTP `200` with a confirmation `message`. `[verify]` error status for invalid card/gift card numbers. | API: `POST /payment/check` |
| FR-CHK-05 | Users can look up address details by country and postcode. | P3 | `GET /postcode-lookup?country=<c>&postcode=<p>` returns HTTP `200` with `street`, `city`, `state`, `country`, and `postcode`. Invalid parameters return HTTP `422`. | API: `GET /postcode-lookup` |
| FR-CHK-06 | An authenticated user can view their own invoice history. | P1 | `GET /invoices` with a customer Bearer token returns HTTP `200` with only that user's paginated invoices (no other user's invoices). Without token returns HTTP `401`. | API: `GET /invoices` |
| FR-CHK-07 | An authenticated user can view a specific invoice by ID. | P2 | `GET /invoices/{invoiceId}` returns HTTP `200` with full invoice details and `invoicelines`. Unknown ID returns HTTP `404`. | API: `GET /invoices/{invoiceId}` |
| FR-CHK-08 | Users can check status and download an invoice PDF. | P3 | `GET /invoices/{invoice_number}/download-pdf-status` returns `INITIATED`, `IN_PROGRESS`, or `COMPLETED`; `GET /invoices/{invoice_number}/download-pdf` returns HTTP `200`. | API: `GET /invoices/{invoice_number}/download-pdf*` |

### 3.5 Favorites & Contact Form (`FAV`, `CONT`)

| ID | Requirement | Priority | Acceptance Criteria | Source |
|---|---|---|---|---|
| FR-FAV-01 | An authenticated user can add a product to favorites. | P1 | `POST /favorites` with `product_id` and valid Bearer token returns HTTP `200` with `FavoriteResponse` (`id`, `user_id`, `product_id`). Unauthenticated returns HTTP `401`; duplicate returns HTTP `409`. | API: `POST /favorites` |
| FR-FAV-02 | An authenticated user can view their saved favorites. | P2 | `GET /favorites` returns HTTP `200` with an array of `FavoriteWithProductResponse` objects for the logged-in user only. | API: `GET /favorites` |
| FR-FAV-03 | An authenticated user can remove a product from favorites. | P2 | `DELETE /favorites/{favoriteId}` returns HTTP `204 No Content`. Unauthenticated returns HTTP `401`; unknown ID returns HTTP `404`. | API: `DELETE /favorites/{favoriteId}` |
| FR-CONT-01 | A guest or user can submit a contact message. | P1 | `POST /messages` with required `subject` (<=120 chars), `message` (<=250 chars), `name` (<=120 chars), and `email` (<=256 chars, required if unauthenticated) returns HTTP `200` with `{"success": true}`. | API: `POST /messages` |
| FR-CONT-02 | Users can attach a file to a submitted contact message. | P2 | `POST /messages/{messageId}/attach-file` (`multipart/form-data`, `file` field) returns HTTP `200` with `{"success": true}`. `[verify]` exact max file size and allowed extensions in live UI. | API: `POST /messages/{messageId}/attach-file` |
| FR-CONT-03 | An authenticated user can view only their own contact messages. | P2 | `GET /messages` with a user Bearer token returns HTTP `200` with paginated messages related to that user only. Without token returns HTTP `401`. | API: `GET /messages` |

### 3.6 Admin Management & Reporting (`ADM`)

| ID | Requirement | Priority | Acceptance Criteria | Source |
|---|---|---|---|---|
| FR-ADM-01 | Admin can create, update, and delete products. | P2 | `POST /products` returns `200`; `PUT`/`PATCH /products/{productId}` returns `200`; `DELETE /products/{productId}` requires Admin token (`204` success, `403` for non-admin, `409` if used elsewhere). | API: `/products` |
| FR-ADM-02 | Admin can create, update, and delete brands and categories. | P3 | `POST`/`PUT`/`PATCH` on `/brands` and `/categories` persist changes; `DELETE` requires Admin token (`204` success, `401` unauthenticated). | API: `/brands`, `/categories` |
| FR-ADM-03 | Admin can list, search, update, and delete user accounts. | P2 | `GET /users`, `GET /users/search?q=`, `PUT`/`PATCH /users/{userId}`, and `DELETE /users/{userId}` require Bearer auth (`DELETE` requires Admin role, returns `204` or `403`). | API: `/users` |
| FR-ADM-04 | Admin can update invoice status and reply to contact messages. | P2 | `PUT /invoices/{invoiceId}/status` accepts `AWAITING_FULFILLMENT`, `ON_HOLD`, `AWAITING_SHIPMENT`, `SHIPPED`, `COMPLETED` with `status_message` (5–50 chars). `POST /messages/{messageId}/reply` and `PUT /messages/{messageId}/status` (`NEW`, `ON_HOLD`, `IN_PROGRESS`, `RESOLVED`) return HTTP `200`. | API: `/invoices/{id}/status`, `/messages/{id}/*` |
| FR-ADM-05 | Admin can retrieve sales and customer reports. | P3 | Calling `/reports/total-sales-per-country`, `/reports/top10-purchased-products`, `/reports/top10-best-selling-categories`, `/reports/total-sales-of-years`, `/reports/average-sales-per-month`, `/reports/average-sales-per-week`, or `/reports/customers-by-country` with Admin token returns HTTP `200`. Unauthenticated returns `401`. | API: `/reports/*` |

---

## 4. API Requirements

| ID | Method & Path | Requirement | Priority | Acceptance Criteria | Source |
|---|---|---|---|---|---|
| API-01 | `POST /users/login` | Issue JWT Bearer token for valid credentials. | P1 | Returns HTTP `200` with `access_token`, `token_type: "Bearer"`, `expires_in: 120`; returns `401` for invalid credentials, `403` disabled, `423` locked. | `openapi.json` |
| API-02 | `POST /users/register` | Register a new user with schema validation. | P1 | Returns HTTP `201` on valid input; `409` on duplicate email; `422` on validation failure. | `openapi.json` |
| API-03 | `GET /users/me` | Return authenticated user profile. | P1 | Returns HTTP `200` matching `UserResponse` schema with valid Bearer token; `401` without token. | `openapi.json` |
| API-04 | `GET /products` | Return paginated, filterable, sortable product list. | P1 | Returns HTTP `200` with `current_page`, `per_page`, `total`, and `data` matching `ProductResponse` schema. | `openapi.json` |
| API-05 | `GET /products/search` | Search products by `name` via `q` parameter. | P1 | Returns HTTP `200` with paginated matching products. | `openapi.json` |
| API-06 | `GET /products/{productId}` | Retrieve single product details. | P1 | Returns HTTP `200` matching `ProductResponse`; `404` for unknown ID. | `openapi.json` |
| API-07 | `POST /carts` | Create a new empty cart. | P1 | Returns HTTP `201` with non-empty string `id`. | `openapi.json` |
| API-08 | `POST /carts/{id}` | Add or update product in cart. | P1 | Returns HTTP `200` with `result: "item added or updated"`; `422` on invalid payload. | `openapi.json` |
| API-09 | `PUT /carts/{cartId}/product/quantity` | Update quantity of existing cart item. | P1 | Returns HTTP `200` with `success: true`; `404` if cart/item missing. | `openapi.json` |
| API-10 | `POST /invoices` | Create authenticated invoice from cart. | P1 | Returns HTTP `200` matching `InvoiceResponse` with `invoicelines`; `401` unauthenticated; `422` invalid payload. | `openapi.json` |
| API-11 | `GET /favorites` | Retrieve user's favorites with product details. | P2 | Returns HTTP `200` array with valid token; `401` without token. | `openapi.json` |
| API-12 | `POST /messages` | Submit contact message. | P2 | Returns HTTP `200` with `success: true`; respects field max lengths (`name` 120, `email` 256, `subject` 120, `message` 250). | `openapi.json` |

---

## 5. Non-Functional Requirements

| ID | Category | Requirement | Measure |
|---|---|---|---|
| NFR-01 | Performance | Catalog and product API responses complete promptly. | `GET /products` and `GET /products/{id}` respond in `< 2000 ms` at p95 under single-user test runs. |
| NFR-02 | Performance | Search returns results quickly. | `GET /products/search?q=hammer` responds in `< 2000 ms` for 95% of requests. |
| NFR-03 | Security | Protected endpoints enforce JWT authentication. | 100% of secured endpoints (`apiAuth`) return HTTP `401` when called with missing or invalidated Bearer tokens. |
| NFR-04 | Security | Admin endpoints enforce role-based access control. | Customer tokens calling `DELETE /products/{id}`, `DELETE /brands/{id}`, or `DELETE /users/{id}` return HTTP `403`. |
| NFR-05 | Security | User data isolation is maintained across accounts. | `GET /invoices`, `GET /favorites`, and `GET /messages` return 0 records belonging to other non-admin users. |
| NFR-06 | Security | Zero secrets committed in source control. | 0 occurrences of `.env`, passwords, or JWT tokens anywhere in Git history or prompts. |
| NFR-07 | Compatibility | P1 UI flows work across major desktop browsers. | 100% of P1 Playwright UI tests pass on Chromium, Firefox, and WebKit. |
| NFR-08 | Accessibility | Core public pages meet baseline accessibility standards. | `axe-core` smoke scan on Home/Product Catalog reports 0 critical or serious WCAG violations. `[verify]` actual baseline scan count. |
| NFR-09 | Reliability | Automated test suite executes deterministically. | Full test suite achieves >= 95% pass rate across 3 consecutive runs with 0 unaddressed flaky tests. |
| NFR-10 | Maintainability | All test artifacts trace back to SRS IDs. | 100% of P1 requirements are mapped in `docs/13-traceability.md` to BDD scenarios, test cases, and automated tests. |

---

## 6. Open Questions
1. `[verify]` **FR-AUTH-04:** Confirm exact redirect URL after successful UI login (e.g., `/account`).
2. `[verify]` **FR-AUTH-05:** Record exact UI error message displayed on invalid login credentials.
3. `[verify]` **FR-AUTH-06:** Confirm exact number of failed login attempts required to trigger HTTP `423 Locked`.
4. `[verify]` **FR-AUTH-11:** Record exact UI confirmation message after submitting Forgot Password.
5. `[verify]` **FR-PROD-02:** Confirm minimum and maximum bounds of the UI price range slider.
6. `[verify]` **FR-PROD-04:** Record exact UI message when a product search returns zero results.
7. `[verify]` **FR-CART-04:** Confirm whether there is a minimum (`1`) or maximum quantity cap in the cart UI.
8. `[verify]` **FR-CHK-04:** Confirm HTTP status code and error message returned by `POST /payment/check` for invalid payment details.
9. `[verify]` **FR-CONT-02:** Confirm exact allowed file extensions and max file size for contact form attachments in the normal app.
10. `[verify]` **NFR-08:** Run initial `axe-core` scan on the live Toolshop Home page to verify baseline critical/serious violation count.
