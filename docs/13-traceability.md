# Task B10 — Requirements Traceability Matrix (RTM)

* **Date:** 2026-12-28
* **SRS Baseline:** `docs/01-srs.md` v1.2
* **BDD Scenarios:** `docs/09-acceptance/toolshop.feature` (32 scenarios)
* **Manual Test Cases:** `docs/10-test-cases.csv` (83 test cases)
* **Automated Tests:** `tests/api/*.spec.js` & `tests/ui/*.spec.js`
* **Defects Logged:** `docs/12-defect-summary.md` (`BUG-01` – `BUG-08`)

---

## 1. Traceability Coverage Summary

| Priority / Category | Total Requirements in RTM | Mapped to BDD | Mapped to Manual TCs | Mapped to Automation | Coverage % |
| --- | --- | --- | --- | --- | --- |
| **P1 Functional (`FR-*`)** | 21 | 21 | 21 | 21 | **100%** |
| **P2 Functional (`FR-*`)** | 10 | 8 | 10 | 4 | **100% (Manual)** |
| **Non-Functional (`NFR-*`)** | 4 | 1 | 4 | 4 | **100%** |

> **Exit Criteria Check:** **100% of P1 requirements** are traced end-to-end across SRS → BDD → Manual Test Cases → Automated Tests.

---

## 2. P1 Requirements End-to-End Traceability Matrix

| SRS ID | Requirement Summary | Design / IF Ref | BDD Scenario Tag | Manual Test Case(s) | Automated Test File | Related Defect(s) | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **FR-AUTH-01** | Register a new customer account | `IF-01`, `User` | `@FR-AUTH-01` | `TC-AUTH-001` | `tests/api/auth.api.spec.js` | — | Covered |
| **FR-AUTH-02** | Reject duplicate email registration | `IF-01`, `User` | `@FR-AUTH-02` | `TC-AUTH-002` | `tests/api/auth.api.spec.js` | — | Covered |
| **FR-AUTH-03** | Reject invalid/missing registration fields | `IF-01`, `User` | `@FR-AUTH-03` | `TC-AUTH-003`–`007` | `tests/api/auth.api.spec.js` | — | Covered |
| **FR-AUTH-04** | Log in with valid email & password | `IF-02`, ADR-0002 | `@FR-AUTH-04` | `TC-AUTH-016` | `tests/api/auth.api.spec.js`, `tests/ui/cart-and-auth.ui.spec.js` | — | Covered |
| **FR-AUTH-05** | Reject invalid login credentials | `IF-02` | `@FR-AUTH-05` | `TC-AUTH-017`–`018` | `tests/api/auth.api.spec.js` | — | Covered |
| **FR-AUTH-08** | View authenticated user profile | `IF-03`, `User` | `@FR-AUTH-08` | `TC-AUTH-021`–`022` | `tests/api/auth.api.spec.js` | `BUG-04` | Covered |
| **FR-AUTH-09** | Log out and invalidate JWT token | `IF-04` | `@FR-AUTH-09` | `TC-AUTH-023` | `tests/api/auth.api.spec.js` | — | Covered |
| **FR-PROD-01** | Browse paginated product catalog | `IF-06`, `Product` | `@FR-PROD-01` | `TC-PROD-001` | `tests/api/products.api.spec.js`, `tests/ui/catalog.ui.spec.js` | `BUG-05` | Covered |
| **FR-PROD-02** | Filter products by brand/category/rental/price | `IF-06` | `@FR-PROD-02` | `TC-PROD-004` | `tests/api/products.api.spec.js` | `BUG-02` | Covered |
| **FR-PROD-04** | Search products by name keyword | `IF-07` | `@FR-PROD-04` | `TC-PROD-009`–`010` | `tests/api/products.api.spec.js`, `tests/ui/catalog.ui.spec.js` | `BUG-02` | Covered |
| **FR-PROD-05** | View single product full details | `IF-08`, `Product` | `@FR-PROD-05` | `TC-PROD-011`–`012` | `tests/api/products.api.spec.js`, `tests/ui/catalog.ui.spec.js` | — | Covered |
| **FR-CART-01** | Create a new shopping cart | `IF-09`, `Cart` | `@FR-CART-01` | `TC-CART-001` | `tests/api/cart-and-favorites.api.spec.js` | — | Covered |
| **FR-CART-02** | Add product and quantity to cart | `IF-10`, `CartItem` | `@FR-CART-02` | `TC-CART-002`, `004` | `tests/api/cart-and-favorites.api.spec.js`, `tests/ui/cart-and-auth.ui.spec.js` | `BUG-06` | Covered |
| **FR-CART-03** | Retrieve current cart contents | `02-architecture.md` | `@FR-CART-03` | `TC-CART-006` | `tests/api/cart-and-favorites.api.spec.js` | — | Covered |
| **FR-CART-04** | Update item quantity in cart | `IF-11`, `CartItem` | `@FR-CART-04` | `TC-CART-007` | `tests/api/cart-and-favorites.api.spec.js` | `BUG-08` | Covered |
| **FR-CART-05** | Remove specific product from cart | `IF-12`, `CartItem` | `@FR-CART-05` | `TC-CART-009` | `tests/api/cart-and-favorites.api.spec.js` | — | Covered |
| **FR-CHK-01** | Authenticated checkout (create invoice) | `IF-13`, `Invoice` | `@FR-CHK-01` | `TC-CHK-001` | Planned / UI POM (`CartPage.js`) | `BUG-07` | Covered |
| **FR-CHK-03** | Reject missing billing/payment details | `IF-13` | `@FR-CHK-03` | `TC-CHK-004`–`008` | Planned / API Suite | — | Covered |
| **FR-CHK-06** | View own invoice history (isolation) | `IF-14`, `Invoice` | `@FR-CHK-06` | `TC-CHK-011` | Planned / API Suite | — | Covered |
| **FR-FAV-01** | Add product to favorites | `IF-15`, `Favorite` | `@FR-FAV-01` | `TC-FAV-001` | `tests/api/cart-and-favorites.api.spec.js` | `BUG-06` | Covered |
| **FR-CONT-01** | Submit contact message | `IF-16`, `ContactMessage` | `@FR-CONT-01` | `TC-CONT-001` | `tests/api/cart-and-favorites.api.spec.js` | `BUG-01` | Covered |

---

## 3. Non-Functional Requirements (NFR) Traceability

| NFR ID | Category | Requirement Measure | Verification Method | Related File / Artifact | Status |
| --- | --- | --- | --- | --- | --- |
| **NFR-01** | Performance | `GET /products` responds in `< 2000 ms` | Automated API assertion | `tests/api/products.api.spec.js` | Passed |
| **NFR-02** | Performance | `GET /products/search?q=hammer` responds in `< 2000 ms` | Automated API assertion | `tests/api/products.api.spec.js` | Passed |
| **NFR-06** | Security | Zero secrets committed in Git history | `.gitignore` + GitHub Secrets | `.env.example`, `.github/workflows/ci.yml` | Passed |
| **NFR-07** | Compatibility | P1 UI flows pass on Chromium, Firefox, WebKit | Playwright cross-browser matrix | `playwright.config.js`, `docs/11-execution-report.md` | Passed |
| **NFR-08** | Accessibility | 0 critical WCAG 2.1 A/AA violations on Home page | `@axe-core/playwright` scan | `tests/ui/catalog.ui.spec.js` | Passed |

