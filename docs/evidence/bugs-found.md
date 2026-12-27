# Bug Hunting Log (Toolshop Buggy Version)

> Raw defects found during initial exploration on the Bug Hunting version of Toolshop.
> These will be converted into formal GitHub Issues and summarized in `docs/12-defect-summary.md` in Task B9.

## Bug 1: Spelling mistake in navigation ("Kontakt" instead of "Contact")
- **Page:** Navigation Bar (Bug Hunting Mode)
- **Description:** The navigation link "Contact" is misspelled as "Kontakt".
- **Expected:** Link should read "Contact".
- **Actual:** Link reads "Contakt".
- **Screenshot:** ![Bug 1 - Kontakt typo](screenshots/bug-01-contakt-typo.png)

## Bug 2: Filter & search do not work; item positions shuffle on click
- **Page:** Home / Product Catalog
- **Description:** Clicking the filter/search controls changes item positions on every click and no filter actually filters the products. (Also contains typos like "Sorth" and "Serch".)
- **Expected:** Searching and filtering should display only matching products in a consistent order.
- **Actual:** Item positions change on each click and filters do not work.
- **Screenshot:** ![Bug 2 - Filter search broken](screenshots/bug-02-filter-search.png)

## Bug 3: Site logo is not loading
- **Page:** Header (all pages)
- **Description:** The Toolshop logo image in the top-left header is broken / fails to load.
- **Expected:** Toolshop logo should render properly in the header.
- **Actual:** Broken image icon is shown.
- **Screenshot:** ![Bug 3 - Logo broken](screenshots/bug-03-logo-broken.png)

## Bug 4: Logged-in user menu displays "User Data not found"
- **Page:** Navigation Bar (after login)
- **Description:** After logging in with valid customer credentials (`customer@practicesoftwaretesting.com`), the account dropdown displays "User Data not found" instead of the user's name.
- **Expected:** Authenticated user's name should appear in the header menu.
- **Actual:** Shows "User Data not found".
- **Screenshot:** ![Bug 4 - User data not found](screenshots/bug-04-user-data-not-found.png)

## Bug 5: Clicking "Home" navigates to the Contact form
- **Page:** Navigation Bar → Contact
- **Description:** Clicking the "Home" navigation link redirects the user to the Contact form page instead of the home page.
- **Expected:** Should navigate to the home/product catalog page.
- **Actual:** Opens the Contact form (which also has a typo "Massage" instead of "Message").
- **Screenshot:** ![Bug 5 - Home redirects to Contact](screenshots/bug-05-home-to-contact.png)

## Bug 6: "Oeps, something went wrong." toast shown when adding to cart/favourites
- **Page:** Product Details Page
- **Description:** Clicking "Add to cart" or "Add to favourites" triggers a red error toast reading "Oeps, something went wrong.", even though the item is actually added.
- **Expected:** A success confirmation toast should be displayed.
- **Actual:** Displays "Oeps, something went wrong." while still adding the item.
- **Screenshot:** ![Bug 6 - Oeps error toast](screenshots/bug-06-oeps-add-cart.png)

## Bug 7: Blank button and typos on Checkout "Address" step
- **Page:** Checkout → Step 3 (Address)
- **Description:** On the Checkout Address step, the green proceed button has no label text, the heading has typos ("Blliling Adress"), and a field shows "missing value".
- **Expected:** Heading should read "Billing Address" and the button should have a clear label (e.g., "Proceed to checkout").
- **Actual:** Heading says "Blliling Adress" and the green button is completely blank.
- **Screenshot:** ![Bug 7 - Blank address button](screenshots/bug-07-blank-address-btn.png)

## Bug 8: Quantity `+` and `-` buttons do not work on product details page
- **Page:** Product Details Page
- **Description:** Clicking the `+` or `-` buttons next to the quantity input does not increase or decrease the product quantity.
- **Expected:** Clicking `+` increments quantity by 1; clicking `-` decrements quantity by 1 (down to 1).
- **Actual:** Quantity stays unchanged at `1`.
- **Screenshot:** ![Bug 8 - Quantity buttons broken](screenshots/bug-08-qty-buttons.png)
