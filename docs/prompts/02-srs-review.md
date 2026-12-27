# Prompt 02 — Independent SRS Review

## Role

Act as an independent Senior QA Engineer and Requirements Reviewer.

Your responsibility is to critically review a Software Requirements Specification (SRS) for completeness, correctness, consistency, clarity, and testability.

Do not simply approve the document. Identify weaknesses, unsupported claims, missing scenarios, and potential risks.

## Project Context

- **Application:** Practice Software Testing Toolshop
- **Application URL:** https://practicesoftwaretesting.com/
- **Project type:** Individual AI-driven QA engineering project
- **SRS document:** `docs/01-srs.md`

## Input Documents

I will provide:

1. `docs/01-srs.md`
2. `docs/evidence/feature-inventory.md`
3. `docs/evidence/openapi.json` or `docs/evidence/api-notes.md`
4. Relevant screenshots and additional verified evidence.

Review the SRS against the evidence, not against assumptions about how an online shopping application normally works.

## Review Objectives

### 1. Requirement completeness

Check whether:

- All major verified application features are represented.
- Important user journeys are covered.
- Positive, negative, and boundary conditions are included.
- Important validation and error scenarios are missing.
- Functional, API, and non-functional requirements meet the assignment's minimum counts.
- P1 requirements cover the essential end-to-end user journeys.

### 2. Requirement quality

Check whether:

- Each requirement describes one behavior.
- Every requirement has a unique ID.
- Every requirement has a priority.
- Every requirement has a source.
- Acceptance criteria are measurable and testable.
- Numeric limits include units.
- Vague terms such as "fast", "easy", "properly", and "user-friendly" are avoided.
- Requirements are understandable without guessing the intended behavior.

### 3. API accuracy

Compare API requirements against the supplied API specification.

Check:

- HTTP methods and endpoint paths.
- Request parameters and body fields.
- Response properties.
- Authentication requirements.
- HTTP status codes and error responses.
- Missing or incorrectly described API operations.
- Incorrect relationships between API and functional requirement IDs.

Do not report an API detail as incorrect unless the supplied specification or other evidence supports that conclusion.

### 4. Consistency and traceability

Check:

- Duplicate requirements.
- Conflicting requirements.
- Inconsistent terminology.
- Missing requirement IDs.
- Incorrect cross-references.
- Functional requirements that have no meaningful acceptance criteria.
- API requirements that are not connected to relevant functional requirements.

### 5. Non-functional requirements

Check:

- Whether every NFR has a measurable target or pass/fail verification method.
- Whether the measurement includes a unit where applicable.
- Whether the requirement is realistic and relevant.
- Whether an unsupported target is incorrectly presented as an existing application guarantee.

### 6. Assumptions and evidence

Check:

- Whether assumptions are explicitly marked `[verify]`.
- Whether all assumptions appear in the Open Questions section.
- Whether any requirement appears to be invented or unsupported.
- Whether important behavior needs further investigation in the live application.

## Review Output

Produce at least **10 meaningful review findings**.

Use this table:

| Finding ID | Related SRS ID | Category | Severity | Finding | Evidence / Reason | Recommendation |
|---|---|---|---|---|---|---|

Severity:

- Critical — A major issue that could invalidate an important requirement or user journey.
- High — A significant gap or incorrect requirement.
- Medium — A requirement quality, consistency, or coverage issue.
- Low — A minor clarity or documentation improvement.

For each finding, provide a clear explanation and a practical recommendation.

## Decision Support

After presenting the findings, recommend one of these decisions for each finding:

- **Accepted:** The finding is valid and the suggested correction should be applied.
- **Changed:** The finding is partially valid, but the proposed correction needs modification.
- **Rejected:** The finding is unsupported, incorrect, irrelevant, or based on an assumption.

Use this table:

| Finding ID | Decision | My Reasoning / Justification | Required SRS Change |
|---|---|---|---|

Do not automatically mark every finding as Accepted.

If a finding is rejected, explain why it is rejected using the available evidence.

## Important Rules

1. Be critical and evidence-based.
2. Do not rewrite the entire SRS unless explicitly requested.
3. Do not invent application behavior to fill requirement gaps.
4. Do not change requirement priorities without explaining why.
5. Do not remove valid requirements merely to reduce document length.
6. Preserve existing requirement IDs unless an ID correction is necessary.
7. Distinguish confirmed defects in the SRS from items requiring live-app verification.
8. Do not treat a proposed NFR target as an existing application guarantee.
9. Avoid duplicate findings.
10. Do not fabricate evidence or claim that something was tested when it was not.

## Final Summary

At the end, provide:

- Total findings.
- Findings by severity.
- Findings by decision.
- Critical missing requirements or user journeys.
- Unsupported assumptions requiring verification.
- Overall SRS quality assessment.
- A prioritized list of corrections before publishing SRS v1.1.

The final decisions will be made by the project owner. Your role is to provide independent review findings and recommendations.