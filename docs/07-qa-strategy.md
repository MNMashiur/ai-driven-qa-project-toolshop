# Toolshop QA Strategy — v2 (Task A10)

## Change History

| Version | Date | Change | Source |
| --- | --- | --- | --- |
| v1.0 | 2026-12-28 | Initial AI-drafted QA strategy for Toolshop | Initial Draft |
| v2.0 | 2026-12-28 | Updated after `STRATEGY-R1` review (8 findings decided) | `docs/00-ai-review-log.md` (`STRATEGY-R1`) |

## 1. Objectives & Scope

* **Application Under Test:** Toolshop Web UI (`https://practicesoftwaretesting.com`) & REST API (`https://api.practicesoftwaretesting.com`)
* **In Scope:** Functional UI flows, REST API contracts, E2E checkout journey, cross-browser parity (Chromium, Firefox, WebKit), user data isolation, accessibility smoke scan (`axe-core`), and CI regression.
* **Out of Scope:** Performance/load testing beyond single-user response-time checks, third-party email delivery, real payment settlement, and RFC 10008 `QUERY` variants.

## 2. Risk-Based Testing Table

| Risk ID | Area / Module | Risk Description | Impact (1–3) | Likelihood (1–3) | Score | Priority | Mitigation Strategy | SRS IDs |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **RSK-01** | Auth & Lockout | Repeated failed login tests lock the shared test account (`HTTP 423`), breaking CI runs. | 3 | 3 | 9 | P1 | Isolate negative login tests to disposable/non-existent emails; authenticate once via API setup (`ADR-0002`). | FR-AUTH-04, FR-AUTH-05, FR-AUTH-06 |
| **RSK-02** | Checkout & Payment | Broken cart-to-invoice calculation or missing validation lets invalid orders succeed. | 3 | 2 | 6 | P1 | Cover full E2E checkout + API schema & negative validation (`422`) tests. | FR-CHK-01, FR-CHK-03 |
| **RSK-03** | Data Isolation | Authenticated user views another user's invoices, favorites, or messages. | 3 | 2 | 6 | P1 | Add dedicated multi-user API data-isolation tests asserting 0 leaked records. | FR-CHK-06, FR-CONT-03, NFR-05 |
| **RSK-04** | JWT Expiry | Short token TTL (`expires_in: 120` s `[verify]`) causes mid-suite `401` failures. | 2 | 3 | 6 | P1 | Refresh token or generate fresh token per worker in Playwright fixture. | FR-AUTH-04, FR-AUTH-10 |
| **RSK-05** | Shared Public Env | External users modify catalog data on `practicesoftwaretesting.com` during runs. | 2 | 3 | 6 | P2 | Create and clean up test-specific carts/favorites via API; avoid hardcoding mutable IDs. | FR-CART-01..05, FR-FAV-01..03 |
| **RSK-06** | Cross-Browser UI | Layout or JS issues break P1 flows on Firefox or WebKit. | 2 | 2 | 4 | P1 | Run all P1 UI tests on Chromium, Firefox, and WebKit in Playwright CI. | NFR-07 |
| **RSK-07** | Accessibility | Public catalog fails baseline keyboard/ARIA checks. | 2 | 2 | 4 | P2 | Run automated `@axe-core/playwright` smoke scan for WCAG 2.1 A/AA. | NFR-08 |
| **RSK-08** | Secrets Leakage | Credentials or tokens accidentally committed to Git history. | 3 | 1 | 3 | P1 | Enforce `.gitignore` for `.env`, use `.env.example`, and inject CI credentials via GitHub Secrets. | NFR-06 |

## 3. Test Mix & Targets

| Test Layer | Tooling | Target Count (Toolshop) | Focus |
| --- | --- | --- | --- |
| **UI Automated Tests** | Playwright + JS (POM) | **40+** | P1/P2 user journeys, catalog, cart, checkout, contact, auth |
| **API Automated Tests** | Playwright `APIRequestContext` | **30+** | CRUD, contract validation (`openapi.json`), auth, `401`/`403`/`409`/`422`, data isolation |
| **E2E Journey** | Playwright UI + API | **1+** | Register/Login → Browse/Search → Cart → Checkout → Verify Invoice |
| **Data Isolation** | Playwright API | **1+** | Customer A cannot read Customer B's invoices/favorites/messages |
| **Accessibility Smoke** | `@axe-core/playwright` | **1+** | Home / Catalog page WCAG 2.1 Level A & AA smoke check |
| **Cross-Browser Matrix** | Playwright Projects | **3 browsers** | P1 UI tests pass on **Chromium, Firefox, and WebKit** |

## 4. Measurable Entry & Exit Criteria

### Entry Criteria

* `docs/01-srs.md` v1.2, `docs/02-architecture.md`, `docs/03-data-model.md`, and `docs/04-interfaces.md` are committed.
* Target environment (`https://practicesoftwaretesting.com` & API) responds with HTTP `200` on `/products`.
* `.env` is configured locally with valid registered credentials (never committed).

### Exit Criteria

* **100%** of P1 requirements are traced in `docs/13-traceability.md` to BDD scenarios, test cases, and automated tests.
* **40+ UI tests** and **30+ API tests** are implemented and executed 3 consecutive times (`docs/11-execution-report.md`).
* Pass rate is **≥ 95%** across all 3 runs, with every flaky test explained, fixed, or quarantined.
* **100%** of P1 UI tests pass on Chromium, Firefox, and WebKit.
* **5+ real defects** are logged as GitHub Issues with evidence (`docs/12-defect-summary.md`).
* GitHub Actions CI pipeline (`.github/workflows/tests.yml`) is **green** on the final commit with HTML report artifact uploaded.
* **0** secrets, `.env` files, passwords, or tokens appear anywhere in Git history.

## 5. `STRATEGY-R1` Review Findings (Copy into `docs/00-ai-review-log.md`)

| Review ID | Artifact | Finding | Severity | Decision | Reason |
| --- | --- | --- | --- | --- | --- |
| STRATEGY-R1-01 | `docs/07-qa-strategy.md` | Exit criteria initially said "most tests pass" instead of a measurable percentage. | High | Accepted | Updated to explicit `≥ 95%` pass rate across 3 runs and `100%` P1 cross-browser pass rate. |
| STRATEGY-R1-02 | `docs/07-qa-strategy.md` | Strategy proposed running k6 load tests against the public Toolshop server. | High | Rejected | Running load tests against a shared public demo site is irresponsible and out of scope; kept to single-user `< 2000 ms` p95 API checks. |
| STRATEGY-R1-03 | `docs/07-qa-strategy.md` | Missing explicit risk for HTTP `423` account lockout on shared test credentials. | High | Accepted | Added `RSK-01` (score 9, P1) with isolation mitigation per `ADR-0002`. |
| STRATEGY-R1-04 | `docs/07-qa-strategy.md` | Suggested using mock/stub backend instead of the live Toolshop API. | Medium | Rejected | The project requires testing the real UI + REST API integration end-to-end; stubbing the whole backend hides real defects. |
| STRATEGY-R1-05 | `docs/07-qa-strategy.md` | Cross-browser scope only listed Chromium. | High | Accepted | Expanded `RSK-06` and exit criteria to require Chromium, Firefox, and WebKit (`NFR-07`). |
| STRATEGY-R1-06 | `docs/07-qa-strategy.md` | No mention of cleaning up created carts/favorites via API. | Medium | Accepted | Added API cleanup mitigation to `RSK-05` to keep the shared environment clean. |
| STRATEGY-R1-07 | `docs/07-qa-strategy.md` | Suggested skipping accessibility testing because it is not P1. | Medium | Rejected | `@axe-core/playwright` smoke test is a mandatory deliverable for Task B6 and required by `NFR-08`. |
| STRATEGY-R1-08 | `docs/07-qa-strategy.md` | Missing explicit secrets check in exit criteria. | Medium | Accepted | Added `0 secrets in Git history` (`NFR-06`) as a hard exit criterion. |