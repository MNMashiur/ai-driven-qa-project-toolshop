# Task B9 — Defect Summary Report

* **Date:** 2026-12-28
* **Environment:** Toolshop **Bug Hunting** version (`practicesoftwaretesting.com`)
* **Raw Evidence Log:** `docs/evidence/bugs-found.md`
* **Screenshots Directory:** `docs/evidence/screenshots/`
* **Total Defects Logged:** 8 (Exceeds minimum requirement of 5+ real defects)

---

## 1. Defect Summary by Severity

| Severity | Count | Percentage | Defect IDs |
| --- | --- | --- | --- |
| **Critical / Blocker** | 0 | 0% | — |
| **High** | 3 | 37.5% | `BUG-02`, `BUG-05`, `BUG-08` |
| **Medium** | 3 | 37.5% | `BUG-04`, `BUG-06`, `BUG-07` |
| **Low** | 2 | 25.0% | `BUG-01`, `BUG-03` |
| **Total** | **8** | **100%** | `BUG-01` – `BUG-08` |

---

## 2. Complete Defect Register

| Defect ID | Title | Page / Module | Severity | Priority | SRS ID | Status | Screenshot Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **BUG-01** | Spelling mistake in navigation ("Kontakt" instead of "Contact") | Navigation Bar | Low | P3 | FR-CONT-01 | Open | `evidence/screenshots/bug-01-kontakt-typo.png` |
| **BUG-02** | Filter & search do not work; item positions shuffle on click | Home / Catalog | High | P1 | FR-PROD-02, FR-PROD-04 | Open | `evidence/screenshots/bug-02-filter-search.png` |
| **BUG-03** | Site logo fails to load in header | Header (All Pages) | Low | P3 | NFR-07 | Open | `evidence/screenshots/bug-03-logo-broken.png` |
| **BUG-04** | Logged-in user menu displays "User Data not found" | Navigation Bar (Auth) | Medium | P2 | FR-AUTH-08 | Open | `evidence/screenshots/bug-04-user-data-not-found.png` |
| **BUG-05** | Clicking "Home" navigates to the Contact form | Navigation Bar | High | P1 | FR-PROD-01 | Open | `evidence/screenshots/bug-05-home-to-contact.png` |
| **BUG-06** | "Oeps, something went wrong." toast shown when adding to cart/favorites | Product Details | Medium | P2 | FR-CART-02, FR-FAV-01 | Open | `evidence/screenshots/bug-06-oeps-add-cart.png` |
| **BUG-07** | Blank proceed button & typos on Checkout Address step | Checkout → Step 3 | Medium | P2 | FR-CHK-01 | Open | `evidence/screenshots/bug-07-blank-address-btn.png` |
| **BUG-08** | Quantity `+` and `-` buttons do not work on product details page | Product Details | High | P1 | FR-CART-04 | Open | `evidence/screenshots/bug-08-qty-buttons.png` |

---

## 3. Detailed Defect Descriptions (Ready for GitHub Issues)

### BUG-01: Spelling mistake in navigation ("Kontakt" instead of "Contact")

* **Severity:** Low | **Priority:** P3
* **Steps to Reproduce:** Open Toolshop in Bug Hunting mode and inspect the top navigation bar.
* **Expected:** Link reads **"Contact"**.
* **Actual:** Link reads **"Kontakt"**.
* **Evidence:** ![Bug 1 - Kontakt typo](evidence/screenshots/bug-01-contakt-typo.png)

### BUG-02: Filter & search do not work; item positions shuffle on click

* **Severity:** High | **Priority:** P1
* **Steps to Reproduce:** On the Home / Product Catalog page, click any filter checkbox or use the search bar.
* **Expected:** Only matching products are displayed in a consistent order.
* **Actual:** Product positions shuffle on every click and filtering/searching does not work (also contains typos `"Sorth"` and `"Serch"`).
* **Evidence:** ![Bug 2 - Filter search broken](evidence/screenshots/bug-02-filter-search.png)

### BUG-03: Site logo fails to load in header

* **Severity:** Low | **Priority:** P3
* **Steps to Reproduce:** Load any page of Toolshop in Bug Hunting mode.
* **Expected:** Toolshop logo image renders cleanly in the top-left header.
* **Actual:** Broken image icon is displayed.
* **Evidence:** ![Bug 3 - Logo broken](evidence/screenshots/bug-03-logo-broken.png)

### BUG-04: Logged-in user menu displays "User Data not found"

* **Severity:** Medium | **Priority:** P2
* **Steps to Reproduce:** Log in with valid customer credentials (`customer@practicesoftwaretesting.com`) and look at the top navigation bar.
* **Expected:** Authenticated user's full name appears in the account dropdown.
* **Actual:** Dropdown displays **"User Data not found"**.
* **Evidence:** ![Bug 4 - User data not found](evidence/screenshots/bug-04-user-data-not-found.png)

### BUG-05: Clicking "Home" navigates to the Contact form

* **Severity:** High | **Priority:** P1
* **Steps to Reproduce:** From any page, click the **"Home"** link in the top navigation bar.
* **Expected:** Navigates to the Home / Product Catalog page.
* **Actual:** Redirects to the Contact form (which also contains typo `"Massage"` instead of `"Message"`).
* **Evidence:** ![Bug 5 - Home redirects to Contact](evidence/screenshots/bug-05-home-to-contact.png)

### BUG-06: "Oeps, something went wrong." toast shown when adding to cart/favorites

* **Severity:** Medium | **Priority:** P2
* **Steps to Reproduce:** Open any product details page and click **"Add to cart"** or **"Add to favourites"**.
* **Expected:** A green success toast confirms the item was added.
* **Actual:** A red error toast reading **"Oeps, something went wrong."** appears, even though the item is actually added.
* **Evidence:** ![Bug 6 - Oeps error toast](evidence/screenshots/bug-06-oeps-add-cart.png)

### BUG-07: Blank proceed button & typos on Checkout Address step

* **Severity:** Medium | **Priority:** P2
* **Steps to Reproduce:** Add a product to cart and proceed to Checkout → Step 3 (Address).
* **Expected:** Heading reads **"Billing Address"** and the green proceed button has a clear label (e.g., `"Proceed to checkout"`).
* **Actual:** Heading says **"Blliling Adress"**, a field shows `"missing value"`, and the green button is completely blank.
* **Evidence:** ![Bug 7 - Blank address button](evidence/screenshots/bug-07-blank-address-btn.png)

### BUG-08: Quantity `+` and `-` buttons do not work on product details page

* **Severity:** High | **Priority:** P1
* **Steps to Reproduce:** Open any product details page and click the **`+`** or **`-`** buttons beside the quantity input.
* **Expected:** Clicking `+` increments quantity by 1; clicking `-` decrements quantity by 1 (down to 1).
* **Actual:** Quantity remains stuck at `1`.
* **Evidence:** ![BUG-08 Screenshot](evidence/screenshots/bug-08-qty-buttons.png)

---
