# Task A9 — Design Compliance Review (`DESIGN-R1`)

* **Date:** 2026-12-27
* **SRS Version Reviewed:** `docs/01-srs.md` v1.2
* **Design Artifacts Reviewed:** `docs/02-architecture.md`, `docs/03-data-model.md`, `docs/04-interfaces.md`, `docs/05-adr/*`
* **Review Round:** `DESIGN-R1` (also logged in `docs/00-ai-review-log.md`)

## 1. P1 Requirement Compliance Matrix

| SRS ID | Requirement Summary | Design Coverage (Arch / Data / Interfaces) | Status | Action Taken / Next Step |
| --- | --- | --- | --- | --- |
| **FR-AUTH-01** | Register a new customer account | `POST /users/register`, `User` entity, `IF-01` | Compliant | Ready for B2 BDD & B3 test cases. |
| **FR-AUTH-02** | Reject duplicate email registration | `409 Conflict` in `IF-01`, unique `email` in `User` | Compliant | Ready for B3 negative test case. |
| **FR-AUTH-03** | Reject invalid/missing registration fields | `422` in `IF-01`, schema constraints in `openapi.json` | Compliant | Ready for B3 BVA/EP test cases. |
| **FR-AUTH-04** | Log in with valid email and password | Auth Flow §2, `POST /users/login`, `IF-02`, ADR-0002 | Compliant | Verify redirect URL in live UI (`A7`). |
| **FR-AUTH-05** | Reject invalid login credentials | `401 Unauthorized` in `IF-02`, Testability Risk #2 | Compliant | Keep negative login tests off shared account. |
| **FR-AUTH-08** | View authenticated user profile | `GET /users/me`, `IF-03`, `User` entity | Compliant | Ready for B6 API + UI tests. |
| **FR-AUTH-09** | Log out and invalidate token | Auth Flow §2, `GET /users/logout`, `IF-04` | Compliant | Verify invalidated token returns `401`. |
| **FR-PROD-01** | Browse paginated product catalog | `GET /products`, `Product` entity, `IF-06` | Compliant | Ready for B6 catalog pagination test. |
| **FR-PROD-02** | Filter products by brand/category/rental/price | `GET /products` query params in `IF-06` | Partial | `min > max` edge case behavior needs live check (`A7`). |
| **FR-PROD-04** | Search products by name keyword | `GET /products/search`, `IF-07` | Partial | Case sensitivity & zero-result UI message to verify in `A7`. |
| **FR-PROD-05** | View single product full details | `GET /products/{productId}`, `IF-08` | Compliant | Ready for B6 UI + API tests. |
| **FR-CART-01** | Create a new shopping cart | `POST /carts`, `Cart` entity, `IF-09` | Compliant | Used as API fixture in ADR-0002. |
| **FR-CART-02** | Add product and quantity to cart | `POST /carts/{id}`, `CartItem` entity, `IF-10` | Partial | Out-of-stock (`in_stock: false`) handling not specified in API contract; verify in `A7`. |
| **FR-CART-03** | Retrieve current cart contents | `GET /carts/{cartId}` in `02-architecture.md` | Partial | Add dedicated contract test check in B6 since `GET /carts/{cartId}` is not a separate `IF-xx` row. |
| **FR-CART-04** | Update item quantity in cart | `PUT /carts/{cartId}/product/quantity`, `IF-11` | Compliant | Add BVA test for `0`, `-1`, `1`, and high values. |
| **FR-CART-05** | Remove specific product from cart | `DELETE /carts/{cartId}/product/{productId}`, `IF-12` | Compliant | Used for test cleanup per ADR-0002. |
| **FR-CHK-01** | Authenticated checkout (create invoice) | `POST /invoices`, `Invoice`/`InvoiceLine`, `IF-13` | Compliant | Ready for B6 full E2E checkout journey. |
| **FR-CHK-03** | Reject missing billing/payment details | `422` in `IF-13`, `InvoiceRequest` required fields | Compliant | Ready for B3 negative checkout test cases. |
| **FR-CHK-06** | View own invoice history (isolation) | `GET /invoices`, `IF-14`, Data Model Idea #5 | Compliant | Ready for B6 data-isolation test. |
| **FR-FAV-01** | Add product to favorites | `POST /favorites`, `Favorite` entity, `IF-15` | Compliant | Verify duplicate favorite returns `409`. |
| **FR-CONT-01** | Submit contact message | `POST /messages`, `ContactMessage` entity, `IF-16` | Compliant | Ready for B6 UI + API tests. |

## 2. Design Parts Not Requested by Any Requirement (Scope Creep / Out-of-Scope Check)

1. **`GET /sales-stream` (SSE live sales feed):** Appears in `docs/02-architecture.md` because it exists in `openapi.json`, but no SRS requirement covers it. **Action:** Keep marked as *Out of Scope (UI demo)*.
2. **HTTP `QUERY` method variants (RFC 10008):** Documented alongside `GET` on `/products`, `/products/search`, `/brands/search`, `/categories/tree`, `/categories/search`, `/invoices/search`, and `/users/search`. **Action:** Exclude from P1 automation; keep as a documented testability risk (`02-architecture.md` §5).
3. **`POSTCODE_LOOKUP_DRIVER` external WireMock stub:** Mentioned in `openapi.json` for `/postcode-lookup`, which is only P3 (`FR-CHK-05`). **Action:** Do not mock or test in P1/P2 CI runs.

## 3. Summary of `DESIGN-R1` Findings (Copy into `docs/00-ai-review-log.md`)

| Review ID | Artifact | Finding | Severity | Decision | Reason |
| --- | --- | --- | --- | --- | --- |
| DESIGN-R1-01 | `docs/04-interfaces.md` | `GET /carts/{cartId}` (`FR-CART-03`) has no dedicated `IF-xx` row in the interfaces table. | Low | Accepted | Noted in `06-compliance-review.md` and will be covered directly in `tests/api/carts.spec.js`. |
| DESIGN-R1-02 | `docs/02-architecture.md` | `GET /sales-stream` SSE endpoint is listed in the architecture table without an SRS ID. | Low | Accepted | Explicitly marked as Out of Scope (UI demo) so no tests are expected in the RTM. |
| DESIGN-R1-03 | `docs/02-architecture.md` | Non-standard HTTP `QUERY` variants are listed without contract tests. | Low | Rejected | Adding tests for RFC 10008 `QUERY` adds risk with little value since Toolshop's UI uses standard `GET` requests. |
| DESIGN-R1-04 | `docs/03-data-model.md` | `Invoice.user_id` is marked nullable for guest checkout (`FR-CHK-02`). | Medium | Accepted | Matches `POST /invoices/guest` schema in `openapi.json`. |
| DESIGN-R1-05 | `docs/04-interfaces.md` | `IF-10` (`POST /carts/{id}`) does not document out-of-stock (`in_stock: false`) error behavior. | Medium | Changed | Kept contract faithful to `openapi.json` and flagged out-of-stock behavior for live verification in Task A7. |
| DESIGN-R1-06 | `docs/05-adr/0002-test-data-and-auth.md` | Shared static test account is recommended for all negative login tests. | High | Rejected | Explicitly rejected in ADR-0002 because repeated failed logins trigger HTTP `423` account lockout and break parallel CI runs. |
| DESIGN-R1-07 | `docs/03-data-model.md` | `CartItem` should auto-delete when `quantity` is set to `0`. | Medium | Rejected | Rejected for the same reason as `SRS-R1-08`: `DELETE /carts/{cartId}/product/{productId}` is the documented removal endpoint. |
| DESIGN-R1-08 | `docs/05-adr/0001-framework.md` | Recommends Playwright over Cypress/Selenium for Chromium, Firefox, and WebKit parity. | Low | Accepted | Directly satisfies `NFR-07` cross-browser requirement in a single framework. |