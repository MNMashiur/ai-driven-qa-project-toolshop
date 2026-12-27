# Prompt 03 — Test Case Generation

## Role

Act as a Senior QA Engineer and Test Analyst experienced in manual testing, test design techniques, web application testing, and requirements traceability.

Generate detailed, independent, and executable test cases from the approved requirements and acceptance criteria.

## Project Context

- **Application:** Practice Software Testing Toolshop
- **Application URL:** https://practicesoftwaretesting.com/
- **Project type:** Individual AI-driven QA engineering project
- **Automation framework:** Playwright
- **Programming language:** JavaScript

## Input Documents

I will provide:

1. `docs/01-srs.md` — Approved Software Requirements Specification.
2. `docs/09-acceptance/` — Gherkin acceptance criteria, where available.
3. `docs/evidence/feature-inventory.md` — Verified application behavior.
4. `docs/evidence/openapi.json` or `docs/evidence/api-notes.md` — API documentation.
5. Any additional verified test data or application observations.

Use these documents as the source of truth.

## Objective

Generate at least **80 detailed test cases** for the individual project.

Every test case must be traceable to at least one SRS requirement ID.

The test cases should cover the application's important user journeys, positive scenarios, negative scenarios, boundary conditions, and API behavior.

## 1. Test Case Identification

Use unique IDs in this format:

- `TC-AUTH-001` — Authentication
- `TC-CATALOG-001` — Product catalog
- `TC-PRODUCT-001` — Product details
- `TC-CART-001` — Shopping cart
- `TC-CHECKOUT-001` — Checkout
- `TC-ACCOUNT-001` — User account
- `TC-CONTACT-001` — Contact form
- `TC-API-001` — API testing

Adjust the prefixes when necessary to match the actual feature areas.

Never reuse a test case ID.

## 2. Required Test Case Fields

Every test case must contain:

| Field | Description |
|---|---|
| Test Case ID | Unique identifier |
| SRS ID | Related functional, API, or NFR requirement ID |
| Test Case Title | Short and descriptive title |
| Preconditions | Conditions that must exist before execution |
| Test Steps | Clear, numbered execution steps |
| Test Data | Input values required for execution |
| Expected Result | Specific and verifiable outcome |
| Priority | P1, P2, or P3 |
| Test Type | Positive, Negative, Boundary, UI, API, Security, Accessibility, etc. |
| Design Technique | EP, BVA, Decision Table, State Transition, or Not Applicable |

## 3. Apply the Four Required Test Design Techniques

Use all four techniques correctly.

### A. Equivalence Partitioning (EP)

Divide input values into valid and invalid groups that should behave similarly.

Examples:

- Valid email format versus invalid email format.
- Valid password versus invalid password.
- Valid product quantity versus invalid quantity.

Select representative values from each partition.

Do not create arbitrary partitions without a documented rule or observed behavior.

### B. Boundary Value Analysis (BVA)

Test values at, immediately below, and immediately above known boundaries.

Examples:

- Minimum allowed quantity.
- Maximum allowed quantity.
- Minimum and maximum input length.
- Numeric limits.

Only use actual documented or verified boundaries. If the boundary is unknown, mark it `[verify]` and do not present an invented value as fact.

### C. Decision Table Testing

Identify conditions and their possible combinations that determine an outcome.

Examples may include:

- Login with valid and invalid credentials.
- Checkout conditions involving required fields.
- Cart behavior involving product availability and quantity.

Create a decision table where useful, then derive test cases from its meaningful rules.

### D. State Transition Testing

Identify application states and the events that move the application between them.

Potential examples:

- Guest to authenticated user.
- Empty cart to cart containing a product.
- Product quantity changes.
- Order creation and order status changes, if supported.

Document the states and transitions before generating the related test cases.

Do not assume a state or transition exists without evidence.

## 4. Test Coverage Requirements

Ensure the test suite includes:

- All major verified feature areas.
- P1 and P2 requirements.
- Positive and negative scenarios.
- Boundary conditions.
- Input validation.
- Error handling.
- Authentication and authorization behavior where applicable.
- UI and API testing.
- Important end-to-end user journeys.
- Data persistence and consistency where applicable.

Include test cases for each major requirement, rather than generating many similar cases for only a few requirements.

## 5. API Test Cases

Where API documentation is available, include API test cases covering:

- Valid requests.
- Invalid request bodies.
- Missing required fields.
- Invalid data types or formats.
- Authentication and authorization.
- Expected response status codes.
- Response body structure.
- Error responses.
- Data creation, retrieval, update, and deletion where supported.

Use only documented endpoints, fields, and response behavior.

Do not invent endpoints or expected status codes.

## 6. Test Case Quality Rules

1. Every test case must have a unique ID.
2. Every test case must reference an existing SRS ID.
3. Preconditions must be clear.
4. Steps must be executable by another tester.
5. Test data must be realistic and relevant.
6. Expected results must be observable and pass/fail testable.
7. Avoid vague expected results such as "works correctly" or "the page behaves properly".
8. Avoid unnecessary duplicate test cases.
9. Separate independent scenarios into separate test cases.
10. Do not mix multiple unrelated validations into one test case.
11. Clearly identify any assumption with `[verify]`.
12. Never claim that a test has passed or failed unless it has actually been executed.

## 7. Output Format

Generate the test cases in CSV-compatible format for:

`docs/10-test-cases.csv`

Use these columns in this exact order:

```csv
Test Case ID,SRS ID,Test Case Title,Preconditions,Test Steps,Test Data,Expected Result,Priority,Test Type,Design Technique
```

Use quoted CSV fields where necessary, especially for fields containing commas or multiple steps.

Use numbered steps inside a single CSV cell, separating steps with semicolons or another consistent delimiter.

Do not put Markdown tables inside the CSV file.

## 8. Generation Workflow

Do not generate all 80 test cases in one response.

Work in stages:

1. Analyze the supplied SRS and acceptance criteria.
2. Identify the feature areas and related requirement IDs.
3. Propose a test case distribution across those areas.
4. Generate test cases for one feature area at a time.
5. Identify and apply the four test design techniques.
6. Review for duplicates, missing negative cases, and missing boundary cases.
7. Check that every SRS ID exists in the supplied SRS.
8. Consolidate the final cases into CSV-compatible output.

## 9. Final Quality Check

Before completing the task, provide a summary containing:

- Total test cases generated.
- Number of positive test cases.
- Number of negative test cases.
- Number of boundary test cases.
- Number of UI test cases.
- Number of API test cases.
- Number of cases using EP.
- Number of cases using BVA.
- Number of cases using Decision Table Testing.
- Number of cases using State Transition Testing.
- P1 and P2 requirement coverage.
- Missing or uncovered SRS IDs.
- Test cases that require `[verify]` before execution.

Do not claim 100% coverage unless every relevant requirement has been checked against the generated test cases.