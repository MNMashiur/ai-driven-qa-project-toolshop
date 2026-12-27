# Toolshop Software Requirements Specification v1.0

## Change history
| Version | Date | Change | Source |
|---|---|---|---|
| v1.0 | 2026-12-27 | Initial SRS draft from live app and API spec | Initial |

## 1. Introduction
### Purpose
### Scope (In / Out)
### Glossary
### References

## 2. Overall Description
### User Classes
### Environment
### Constraints
### Assumptions

## 3. Functional Requirements
### 3.1 Authentication & User Management (`AUTH`)

| ID | Requirement | Priority | Acceptance Criteria | Source |
|---|---|---|---|---|
| FR-AUTH-01 | A guest can register a new customer account with valid details. | P1 | Given valid `first_name` (≤40 chars), `last_name` (≤20 chars), `email` (≤256 chars), `password` (≥8 chars with uppercase, lowercase, number, and symbol), `dob` (18–75 years ago), `phone` (≤24 chars), and `address` fields, submitting registration creates the account and returns HTTP `201` with user details. | API: `POST /users/register` |
| FR-AUTH-02 | Registration rejects duplicate email addresses. | P1 | Given an email that already exists, submitting registration returns HTTP `409 Conflict` with a duplicate conflict message and does not create a second account. | API: `POST /users/register` |
| FR-AUTH-03 | Registration rejects invalid or missing required fields. | P1 | Given missing `first_name`, `last_name`, `email`, or `password`, or a password shorter than 8 characters / missing required character classes, or a `dob` outside 18–75 years ago, registration returns HTTP `422 Unprocessable Entity`. | API: `POST /users/register` |
| FR-AUTH-04 | A registered user can log in with valid email and password. | P1 | Given a registered email and matching password, submitting login returns HTTP `200` with `access_token`, `token_type: "Bearer"`, and `expires_in` (`120`), and redirects the user to their account view. `[verify]` redirect destination in live UI. | API: `POST /users/login`, Screen: Login |
| FR-AUTH-05 | Login rejects invalid credentials. | P1 | Given an unregistered email or wrong password, login returns HTTP `401 Unauthorized` and displays an error message without issuing a token. `[verify]` exact UI error message text. | API: `POST /users/login` |
| FR-AUTH-06 | Login locks out accounts after too many failed attempts. | P2 | After repeated failed login attempts, `POST /users/login` returns HTTP `423 Locked` ("Account locked, too many failed attempts"). `[verify]` exact failed attempt threshold in live app. | API: `POST /users/login` |
| FR-AUTH-07 | Login denies disabled accounts. | P2 | Given an account with `enabled: false`, login returns HTTP `403 Forbidden` ("Account disabled"). | API: `POST /users/login` |
| FR-AUTH-08 | An authenticated user can view their own profile. | P1 | With a valid Bearer token, `GET /users/me` returns HTTP `200` with the user's `first_name`, `last_name`, `email`, `address`, `phone`, `dob`, and `totp_enabled`. Without a token, it returns HTTP `401 Unauthorized`. | API: `GET /users/me` |
| FR-AUTH-09 | An authenticated user can log out and invalidate their token. | P1 | Calling `GET /users/logout` with a valid Bearer token returns HTTP `200` with message `"Successfully logged out"`, and subsequent authenticated calls with that token return HTTP `401`. | API: `GET /users/logout` |
| FR-AUTH-10 | A user can refresh an active JWT token. | P2 | Calling `GET /users/refresh` with a valid Bearer token returns HTTP `200` with a new `access_token`, `token_type: "Bearer"`, and `expires_in: 120`. Invalid/expired tokens return HTTP `400` or `401`. | API: `GET /users/refresh` |
| FR-AUTH-11 | A user can request a password reset via forgot password. | P2 | Submitting `POST /users/forgot-password` with a valid email returns HTTP `200` (`success: true`) and resets the password to `welcome02` per the API spec. `[verify]` live UI confirmation message. | API: `POST /users/forgot-password` |
| FR-AUTH-12 | An authenticated user can change their password. | P2 | Submitting `POST /users/change-password` with matching `current_password`, `new_password`, and `new_password_confirmation` returns HTTP `200` (`success: true`). Unauthenticated requests return HTTP `401`. | API: `POST /users/change-password` |


## 4. API Requirements
| ID | Method & Path | Requirement | Priority | Acceptance Criteria | Source |

## 5. Non-Functional Requirements
| ID | Category | Requirement | Measure |

## 6. Open Questions
```[cite: 24, 25]
