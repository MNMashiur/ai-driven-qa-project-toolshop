# Prompt 01 — SRS Generation

## Role

Act as a senior Business Analyst and Software Requirements Engineer with experience preparing Software Requirements Specifications (SRS) for web applications and QA teams.

## Project Context

I am working on an individual AI-driven QA engineering project.

- **Application:** Practice Software Testing Toolshop
- **Application URL:** https://practicesoftwaretesting.com/
- **API documentation:** https://api.practicesoftwaretesting.com/docs/api-docs.json
- **AI tool:** ChatGPT
- **Automation stack:** Playwright with JavaScript

The goal is to produce a clear, accurate, testable SRS that will be used for system design, test planning, test case development, automation, and traceability.

## Input Evidence

I will provide the following evidence when available:

1. `docs/evidence/feature-inventory.md`
2. `docs/evidence/openapi.json` or `docs/evidence/api-notes.md`
3. Screenshots of application pages, forms, validation messages, and user interactions.
4. Any additional verified notes about the application.

Use the supplied evidence as the primary source of truth.

## Instructions

### 1. Understand the application

Identify the application's user roles, major features, user journeys, and available API capabilities from the supplied evidence.

Potential feature areas include:

- Registration and login
- Product catalog (browsing, searching, filtering, and sorting)
- Product details
- Shopping cart
- Checkout
- My account (profile and orders)
- Contact form
- Admin functionality, if verified in the application

Do not assume every potential area exists or is accessible. Verify it against the evidence.

### 2. Generate functional requirements

Create functional requirements for each verified feature area.

Rules:

- Target at least **40 functional requirements across at least 6 feature areas**.
- Each requirement must describe one clear behavior.
- Use unique IDs in this format: `FR-<AREA>-01`, `FR-<AREA>-02`, etc.
- Assign a priority:
  - P1 — Must work for release.
  - P2 — Important functionality.
  - P3 — Nice-to-have functionality.
- Include measurable, pass/fail acceptance criteria.
- Include positive, negative, and boundary scenarios where applicable.
- Record the source of every requirement.

Use this table:

| ID | Requirement | Priority | Acceptance Criteria | Source |
|---|---|---|---|---|

Examples of acceptable sources:

- `Screen: Login`
- `Screen: Product Details`
- `API: POST /users/login`
- `Assumption [verify]`

Do not invent exact messages, validation limits, fields, or behavior.

### 3. Generate API requirements

Use the supplied OpenAPI specification or verified API notes.

Rules:

- Target at least **10 API requirements**.
- Assign unique IDs such as `API-01`, `API-02`, etc.
- Include HTTP method, endpoint, purpose, relevant request data, expected response, authentication requirements, and error behavior where supported by the specification.
- Identify the related functional requirement IDs where possible.
- Do not invent endpoints, request fields, response properties, status codes, or authentication rules.

Use a table:

| ID | Method | Endpoint | Requirement | Expected Behavior | Related SRS ID | Source |
|---|---|---|---|---|---|---|

### 4. Generate non-functional requirements

Target at least **10 non-functional requirements**.

Consider relevant categories such as:

- Performance
- Security
- Accessibility
- Compatibility
- Reliability
- Usability
- Maintainability

Rules:

- Every NFR must have a measurable threshold or a clearly defined pass/fail verification method.
- Include a unit for every numeric measurement.
- Do not invent performance guarantees or security controls.
- If a target is not documented or measured, label it as a proposed target or assumption and mark it `[verify]`.

Use this table:

| ID | Category | Requirement | Measure / Verification Method | Source |
|---|---|---|---|---|

### 5. Follow the required SRS structure

Prepare the content for `docs/01-srs.md` using these headings:

# Toolshop — Software Requirements Specification v1.0

## Change history

| Version | Date | Change | Source |
|---|---|---|---|

## 1. Introduction

- Purpose
- Scope
- In-scope features
- Out-of-scope features
- Glossary
- References

## 2. Overall Description

- Product perspective
- User classes and roles
- Operating environment
- Constraints
- Assumptions and dependencies

## 3. Functional Requirements

Organize requirements into separate tables by feature area.

## 4. API Requirements

## 5. Non-Functional Requirements

## 6. Open Questions

List all unresolved questions and assumptions that require verification.

## Quality Rules

1. Every requirement must have a unique ID.
2. Every requirement must have a priority and source.
3. Every acceptance criterion must be testable.
4. Avoid vague words such as "fast", "easy", "properly", "smoothly", and "user-friendly".
5. Every assumption must be marked `[verify]` and listed in the Open Questions section.
6. Every numeric requirement must include a unit.
7. P1 requirements must cover the application's essential user journeys.
8. Do not silently fill gaps with assumptions.
9. Do not claim that a feature exists unless the evidence supports it.
10. Preserve traceability between functional requirements and API requirements.

## Working Method

Do not generate the entire SRS in one response.

First, review the supplied evidence and propose the feature areas.

Then generate the functional requirements for **one feature area at a time**.

After completing the functional requirements, generate the API requirements and then the non-functional requirements.

Finally, check the document against the quality rules and minimum counts.

## Final Output

Provide:

1. The SRS content in Markdown.
2. A list of assumptions marked `[verify]`.
3. A list of missing evidence or questions.
4. A requirement count summary showing functional, API, and non-functional requirements.
5. A list of requirements that need manual verification.

Do not mark the SRS as complete if the minimum requirements or evidence checks have not been satisfied.