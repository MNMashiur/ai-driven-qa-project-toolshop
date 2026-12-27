# Toolshop Master Test Plan (Task B1)

* **Document Version:** v1.0
* **Date:** 2026-12-28
* **Application Under Test:** Toolshop (`https://practicesoftwaretesting.com`)
* **API Base URL:** `https://api.practicesoftwaretesting.com`
* **Based On:** `docs/01-srs.md` v1.2, `docs/02-architecture.md`, `docs/04-interfaces.md`, `docs/07-qa-strategy.md` v2

## 1. Test Scope

### In Scope

* **Functional UI Testing:** Authentication (register, login, logout, profile), Product Catalog (browse, search, filter, sort, details), Shopping Cart, Checkout, Favorites, and Contact Form.
* **REST API Testing:** All core endpoints defined in `docs/04-interfaces.md` (`IF-01`–`IF-16`), schema validation against `openapi.json`, auth/RBAC (`401`/`403`), conflict (`409`), and validation (`422`) responses.
* **End-to-End (E2E) Journey:** Guest/Customer → Browse/Search → Add to Cart → Checkout → Verify Invoice.
* **Security & Isolation Checks:** Multi-user data isolation (`NFR-05`), zero secrets in Git (`NFR-06`).
* **Accessibility & Compatibility:** `axe-core` WCAG 2.1 A/AA smoke scan (`NFR-08`) and P1 UI tests across Chromium, Firefox, and WebKit (`NFR-07`).
* **Defect Hunting:** Exploratory testing on the deliberately buggy version of Toolshop to log 5+ reproducible defects (`B9`).

### Out of Scope

* High-volume load/stress testing (e.g., k6) against the shared public server.
* Real payment gateway settlement and external email delivery infrastructure.
* RFC 10008 HTTP `QUERY` method variants.
* Mobile native apps (iOS / Android).

## 2. Test Approach & Levels

| Test Level | Description | Tools / Location | Owner |
| --- | --- | --- | --- |
| **API / Contract Testing** | Validate status codes, JSON schemas, auth, CRUD, and data isolation directly against the REST API. | Playwright `APIRequestContext` (`tests/api/`) | QA Engineer |
| **UI Component & Functional** | Test user flows, form validation, error messages, and navigation using Page Object Model (POM). | Playwright + JS (`src/pages/`, `tests/ui/`) | QA Engineer |
| **System / E2E Testing** | Verify complete business journeys connecting UI and backend state. | Playwright (`tests/ui/`) | QA Engineer |
| **Non-Functional (a11y / Compat)** | Accessibility smoke scan with `@axe-core/playwright` and cross-browser runs. | Playwright Projects + `axe-core` | QA Engineer |
| **Exploratory / Defect Hunting** | Manual session on the Toolshop Bug Hunting version to capture real defects. | Browser DevTools (`docs/evidence/bugs-found.md`) | QA Engineer |
| **CI Regression** | Automated execution on every `git push` with HTML report artifact upload. | GitHub Actions (`.github/workflows/tests.yml`) | QA Engineer |

## 3. Test Environments & Data Management

* **Target URL (Normal):** `https://practicesoftwaretesting.com`
* **Target API:** `https://api.practicesoftwaretesting.com`
* **Bug Hunting URL (B9 only):** Bug Hunting mode of Toolshop
* **Browsers:** Chromium, Firefox, WebKit (latest Playwright-managed binaries)
* **OS:** Windows (local dev) and `ubuntu-latest` (GitHub Actions CI)
* **Test Data Strategy (`ADR-0002`):**
  * Load `BASE_URL`, `API_BASE_URL`, `TEST_USER_EMAIL`, and `TEST_USER_PASSWORD` from `.env` (local) and GitHub Secrets (CI).
  * Create unique users, carts, and favorites via API where state changes occur; clean up via `DELETE` endpoints.
  * Never use shared primary credentials for negative lockout (`423`) or forgot-password tests.

## 4. Schedule & Milestones

| Phase | Tasks | Deliverable | Est. Effort |
| --- | --- | --- | --- |
| **Planning & Design** | B1–B2 | `docs/08-test-plan.md`, `docs/09-acceptance/*.feature` | 4 hours |
| **Test Case Design & Review** | B3–B4 | `docs/10-test-cases.csv`, `TC-R1` in `docs/00-ai-review-log.md` | 4 hours |
| **Automation & CI** | B5–B7 | `src/`, `tests/ui/`, `tests/api/`, `.github/workflows/tests.yml` | 8 hours |
| **Execution & Defects** | B8–B9 | `docs/11-execution-report.md`, GitHub Issues, `docs/12-defect-summary.md` | 3 hours |
| **Traceability & Summary** | B10–B11 | `docs/13-traceability.md`, `docs/14-test-summary.md`, 5-min video | 3 hours |

## 5. Roles & Responsibilities

* **QA Engineer (Human Owner):** Reviews all AI drafts, executes exploratory/live verification, manages `.env` & GitHub Secrets, approves test code, logs defects, and makes final Go/No-Go recommendation.
* **AI Assistant:** Drafts plans, BDD scenarios, test cases, Page Objects, and review suggestions under human supervision (`docs/00-ai-usage-log.md`).

## 6. Risks & Mitigations

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Shared account lockout (`HTTP 423`) | High | Isolate negative login tests to non-existent/disposable accounts. |
| Short JWT token TTL (`expires_in: 120` s) | Medium | Refresh/re-authenticate tokens in Playwright API fixtures. |
| External changes on public demo server | Medium | Generate isolated test data via API and avoid hardcoding mutable IDs. |
| Flaky UI tests in CI | Medium | Use Playwright auto-waiting, semantic locators, and run suite 3x to analyze stability (`B8`). |
| Secret leakage in Git | Critical | Strict `.gitignore` for `.env`; credentials stored only in GitHub Secrets. |

## 7. Entry, Exit & Suspension Criteria

### Entry Criteria

* Part A deliverables (`A1`–`A10`) are complete and committed.
* Target environment responds with HTTP `200` on `GET /products`.
* `.env` is configured locally with valid test credentials.

### Exit Criteria

* **100%** of P1 requirements traced end-to-end in `docs/13-traceability.md`.
* **40+ UI** and **30+ API** automated tests executed 3 times with **≥ 95%** pass rate.
* **100%** of P1 UI tests pass on Chromium, Firefox, and WebKit.
* **5+ real defects** reported in GitHub Issues and summarized in `docs/12-defect-summary.md`.
* GitHub Actions CI pipeline is **green** with HTML report artifact uploaded.
* **0** secrets anywhere in Git history.

### Suspension & Resumption Criteria

* **Suspend testing** if the public Toolshop UI or API is unreachable (HTTP `5xx` or network timeout) for > 15 minutes, or if a critical blocker prevents login/checkout entirely.
* **Resume testing** once `GET /products` and `POST /users/login` consistently return HTTP `200`.

## 8. Deliverables

* `docs/08-test-plan.md` (this file)
* `docs/09-acceptance/*.feature` (30+ BDD scenarios)
* `docs/10-test-cases.csv` (80+ test cases using EP, BVA, Decision Table, State Transition)
* `src/` & `tests/` (Playwright POM framework, 40+ UI + 30+ API tests)
* `.github/workflows/tests.yml` (CI pipeline)
* `docs/11-execution-report.md` (3-run stability & flaky analysis)
* `docs/12-defect-summary.md` + GitHub Issues (5+ real defects)
* `docs/13-traceability.md` (RTM with 100% P1 coverage)
* `docs/14-test-summary.md` + 5-minute demo video link in `README.md`

## 9. AI Review Decisions on Test Plan

| Finding | Decision | Reason |
| --- | --- | --- |
| Include suspension/resumption criteria for the public demo server. | Accepted | Added Section 7.3 so CI downtime is handled systematically. |
| Combine UI and API execution counts into a single 70-test target without split. | Rejected | The project brief explicitly requires separate minimums: **40+ UI** and **30+ API** tests. |
| Require full database reset scripts before every test run. | Rejected | We do not own the public `practicesoftwaretesting.com` database; API-based data isolation and cleanup is the realistic approach. |