# 🛠️ Toolshop — AI-Driven End-to-End QA Automation Project

![CI/CD Pipeline](https://github.com/MNMashiur/ai-driven-qa-project-toolshop/actions/workflows/ci.yml/badge.svg)
![Playwright](https://img.shields.io/badge/Tested%20with-Playwright-45ba4b?logo=playwright&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?logo=node.js&logoColor=white)
![OpenAPI](https://img.shields.io/badge/API-OpenAPI%20v5.0.0-85EA2D?logo=openapiinitiative&logoColor=black)

An end-to-end, AI-assisted Software Quality Assurance (SQA) project built for the **Toolshop** e-commerce platform (`practicesoftwaretesting.com`). This project covers the full QA lifecycle—from SRS engineering, DFDs/ER modeling, and multi-round AI review logs to BDD scenarios, manual test suites, Playwright API/UI automation (POM), accessibility checks (`axe-core`), real defect hunting, and a green GitHub Actions CI/CD pipeline.

---

## 🎥 Project Walkthrough & Demo Video

> **📺 Demo Video:** **[Watch the 5-Minute Walkthrough Here](https://drive.google.com/drive/folders/1-pP4fYPPnPb4vRWp_Y9h_qCzq7ivh-TI?usp=sharing)**  

---

## 🎯 Application Under Test (AUT)

* **Application:** Toolshop (Practice Software Testing)
* **Frontend URL:** `https://practicesoftwaretesting.com`
* **API Base URL:** `https://api.practicesoftwaretesting.com` (OpenAPI v5.0.0)
* **Why chosen:** Real-world e-commerce workflows (authentication, catalog search/filtering, cart lifecycle, favorites, contact form, checkout) paired with a live REST API and authentic frontend/backend defects.

---

## 🤖 AI Tools & Models Used

| Tool / Model | Role in This Project |
| :--- | :--- |
| **Gemini** | SRS drafting & iteration (v1.0–v1.2), AI review logs (`SRS-R1`, `DESIGN-R1`, `STRATEGY-R1`, `TC-R1`), BDD feature design, Playwright POM scaffolding, CI/CD debugging, and executive reporting |
| **Playwright + axe-core** | Automated API & cross-browser UI testing (Chromium, Firefox, WebKit) and WCAG accessibility auditing |
| **GitHub Actions** | Automated CI/CD execution, HTML report/trace artifacts, and pipeline verification |

---

## 📊 QA Lifecycle & Architecture Flow

```text
  [1. Requirements & Design]       [2. Test Planning & Review]       [3. Automation & CI/CD]          [4. Reporting & Release]
  ──────────────────────────       ───────────────────────────       ───────────────────────          ────────────────────────
  • SRS v1.0 → v1.2                • QA Strategy v2                  • Playwright (JS) + POM          • Execution Report (B8)
  • DFDs (L0/L1) & ER Model   ──▶  • Master Test Plan (B1)      ──▶  • 15 API Tests (OpenAPI)   ──▶   • 8 Real Defects (B9)
  • Interfaces & ADRs              • 32 BDD Scenarios (Gherkin)      • 18 UI Tests (3 Browsers)       • RTM Traceability (B10)
  • 40+ AI Review Findings         • 83 Manual Cases (CSV)           • GitHub Actions (GREEN ✅)      • Executive Summary (B11)
```

---

## 📂 Project Structure

```text
ai-driven-qa-project-toolshop/
├── .github/
│   └── workflows/
│       └── ci.yml                         # GitHub Actions CI/CD pipeline (API + 3-browser UI)
├── docs/
│   ├── 01-srs.md ... 10-test-plan.md      # Part A & B: SRS v1.2, DFDs, ER, ADRs, Strategy v2, Master Test Plan
│   ├── 11-execution-report.md             # Task B8: 3-run stability, browser breakdown & CI results
│   ├── 12-defect-summary.md               # Task B9: 8 real bugs with severity, repro steps & screenshots
│   ├── 13-traceability.md                 # Task B10: End-to-end Requirements Traceability Matrix (RTM)
│   ├── 14-test-summary.md                 # Task B11: Executive Test Summary & Go/No-Go recommendation
│   └── evidence/
│       ├── bugs-found.md                  # Raw bug hunting notes
│       └── screenshots/                   # PNG evidence for BUG-01 through BUG-08
├── src/
│   ├── api/                               # Reusable Playwright API client wrapper
│   ├── fixtures/                          # Custom Playwright fixtures (API client + Page Objects)
│   └── pages/                             # Page Object Model (POM) classes (HomePage, ProductPage, etc.)
├── tests/
│   ├── api/
│   │   ├── auth.api.spec.js               # Auth, JWT login/logout, /users/me & registration tests
│   │   ├── cart-and-favorites.api.spec.js # Cart lifecycle, invalid qty, favorites & contact tests
│   │   └── products.api.spec.js           # Catalog pagination, search, filtering & SLA (<2000ms) tests
│   ├── ui/
│   │   ├── cart-and-auth.ui.spec.js       # Account access & add-to-cart toast flows
│   │   └── catalog.ui.spec.js             # Home catalog, search, product details & axe-core a11y tests
│   ├── bdd/                               # 32 Gherkin feature scenarios
│   └── manual/                            # 83 manual test cases (CSV)
├── .env.example                           # Environment variable template (never commit real .env)
├── package.json                           # Dependencies & npm scripts
├── playwright.config.js                   # Playwright config (projects, retries, reporters, traces)
└── README.md                              # Project documentation (this file)
```

---

## ⚙️ Local Setup Instructions

### 1. Prerequisites
* **Node.js** v20+ and **npm**
* **Git**

### 2. Clone & Install Dependencies
```bash
git clone [https://github.com/YOUR_USERNAME/ai-driven-qa-project-toolshop.git](https://github.com/YOUR_USERNAME/ai-driven-qa-project-toolshop.git)
cd ai-driven-qa-project-toolshop
npm ci
```

### 3. Install Playwright Browsers
```bash
npx playwright install --with-deps
```

### 4. Configure Environment Variables
Create a **`.env`** file in the project root (already ignored by `.gitignore`):

```env
BASE_URL=[https://practicesoftwaretesting.com](https://practicesoftwaretesting.com)
API_BASE_URL=[https://api.practicesoftwaretesting.com](https://api.practicesoftwaretesting.com)
TEST_USER_EMAIL=your_test_email_here
TEST_USER_PASSWORD=your_test_password_here
```

> **Note:** The API authentication and favorites tests automatically self-register fresh, unique users on the fly so CI runs stay isolated and resilient against public demo database resets.

---

## ▶️ How to Run Tests

### Run API Test Suite (15 tests)
```bash
npx playwright test --project=api
```

### Run Cross-Browser UI Test Suite (18 tests across Chromium, Firefox & WebKit)
```bash
npx playwright test --project=chromium --project=firefox --project=webkit
```

### Run a Single Browser
```bash
npx playwright test --project=chromium
```

### Run Everything & View HTML Report
```bash
npx playwright test
npx playwright show-report
```

---

## ✅ Latest CI/CD Highlights

* **API Suite:** `15 / 15 passed` (Auth, JWT lifecycle, Cart CRUD, Favorites cleanup, Contact, Product catalog, Search, Filtering, and `< 2000ms` response SLAs)
* **UI Suite:** `18 / 18 passed` across **Chromium**, **Firefox**, and **WebKit** (including `0` critical `axe-core` accessibility violations on Home)
* **Artifacts:** Playwright HTML reports, failure screenshots, videos, and traces are automatically uploaded on every GitHub Actions run.

---

## 🐞 Defects Discovered (Summary)

During exploratory and automated testing, **8 real defects** were logged and documented with screenshots in [`docs/12-defect-summary.md`](docs/12-defect-summary.md), including:
* Broken product quantity `+` / `-` buttons (`BUG-08`, High / P1)
* Broken filter/search behavior & localization typos (`Contakt`, `Oeps` toast)
* Navigation and empty UI button issues (`Home → Contact`, blank address button)
* User profile data lookup and broken logo defects

---

## 📄 Key Documentation Links

* [Master Test Plan & Strategy](docs/10-test-plan.md)
* [Test Execution Report (B8)](docs/11-execution-report.md)
* [Defect Summary & Screenshots (B9)](docs/12-defect-summary.md)
* [Requirements Traceability Matrix (B10)](docs/13-traceability.md)
* [Executive Test Summary Report (B11)](docs/14-test-summary.md)
