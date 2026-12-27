# AI Project Instructions — Toolshop QA

## 1. Project Overview

This repository contains an individual AI-driven QA engineering project for the Practice Software Testing Toolshop application.

- Application: Practice Software Testing Toolshop
- Website: https://practicesoftwaretesting.com/
- API documentation: https://api.practicesoftwaretesting.com/docs/api-docs.json
- AI assistant: ChatGPT
- Automation framework: Playwright
- Programming language: JavaScript
- Test architecture: Page Object Model (POM)

The objective is to produce evidence-based requirements, system design, test documentation, automated tests, defect reports, and traceability.

## 2. Core Working Principles

- The AI drafts; the project owner reviews and decides.
- Never treat generated content as verified without supporting evidence.
- Every design element, test case, automated test, and defect report must trace to an SRS requirement ID wherever applicable.
- Prefer accuracy and traceability over generating unnecessary content.
- Work incrementally, following the assignment task order.
- Do not modify unrelated files without permission.

## 3. Application Evidence Rules

Use the following sources of truth:

1. Verified observations from the live Toolshop application.
2. Screenshots and notes stored in `docs/evidence/`.
3. The official API specification stored in `docs/evidence/openapi.json` or verified API notes.
4. Approved project requirements and decisions.

Never invent:

- Application features or user roles.
- API endpoints, HTTP methods, or request fields.
- Response properties or status codes.
- Validation rules, error messages, or business rules.
- Database entities or relationships.
- Authentication and authorization behavior.

If information is missing or uncertain, mark it `[verify]` and explain what evidence is needed.

Clearly distinguish confirmed behavior, assumptions, proposed targets, and unresolved questions.

## 4. Requirements and Traceability

- Use unique, consistent requirement IDs.
- Functional requirements use `FR-<AREA>-XX`.
- API requirements use `API-XX`.
- Non-functional requirements use `NFR-XX`.
- Assign P1, P2, or P3 priorities.
- Write measurable, pass/fail acceptance criteria.
- Record the source of every requirement.
- Do not use vague terms such as "fast", "easy", "properly", or "user-friendly".
- Every assumption must be marked `[verify]` and listed in the SRS Open Questions section.

## 5. Coding and Automation Rules

- Use JavaScript with Playwright.
- Follow the Page Object Model (POM).
- Keep page locators and page actions in appropriate page classes.
- Separate API utilities from UI page objects.
- Reuse fixtures and shared test utilities where appropriate.
- Use clear, descriptive test names.
- Keep tests independent and repeatable.
- Avoid hard-coded credentials.
- Store sensitive configuration in environment variables.
- Create and clean up test data where appropriate.
- Use stable, meaningful locators.
- Never weaken assertions simply to make a test pass.
- Do not hide real application defects by skipping or loosening tests without justification.

## 6. Security Rules

- Never commit `.env` files.
- Never include passwords, access tokens, API keys, or other secrets in source code, prompts, screenshots, or documentation.
- Use `.env.example` only for placeholder variable names and example values.
- Do not modify or delete other users' application data.
- Use project-owned test accounts and test data.

## 7. Documentation Rules

Keep project documentation under `docs/`.

Important files:

- `docs/00-ai-usage-log.md`
- `docs/00-ai-review-log.md`
- `docs/01-srs.md`
- `docs/02-architecture.md`
- `docs/03-data-model.md`
- `docs/04-interfaces.md`
- `docs/06-compliance-review.md`
- `docs/07-qa-strategy.md`
- `docs/08-test-plan.md`
- `docs/10-test-cases.csv`
- `docs/13-traceability.md`
- `docs/14-test-summary.md`

Store reusable AI prompts in `docs/prompts/` and supporting screenshots, API specifications, and test evidence in `docs/evidence/`.

## 8. AI Review and Decision Rules

- Review AI-generated outputs critically.
- Record meaningful findings in `docs/00-ai-review-log.md`.
- Each finding must have a severity, decision, and reason.
- Decisions must be Accepted, Changed, or Rejected.
- Never fabricate review findings or claim that an unperformed verification was completed.
- Preserve original AI drafts when useful for documenting review decisions.

## 9. Git Rules

- Make a meaningful commit after completing each assignment task.
- Use descriptive commit messages.
- Do not combine unrelated tasks into one commit.
- Review `git status` before committing.
- Ensure no secrets or generated temporary files are committed.

## 10. Collaboration Instructions

Before making significant changes:

1. Explain the intended changes.
2. Identify the files that will be affected.
3. Check whether the necessary evidence is available.
4. Mark uncertainties instead of guessing.

After completing a task:

1. Summarize what was created or changed.
2. Identify anything requiring manual verification.
3. Check consistency with existing documentation.
4. Suggest an appropriate Git commit message.

Always follow the assignment instructions and the project owner's decisions.