# Toolshop BDD Acceptance Criteria (Task B2)

# 32 Gherkin scenarios covering all P1 & P2 requirements (positive, negative, boundary)

# Split into per-area .feature files in docs/09-acceptance/ if desired.

Feature: Authentication & User Management

@FR-AUTH-01 @P1 @positive Scenario: Register a new customer account with valid details Given I am a guest on the registration page When I submit valid registration details including first name, last name, unique email, password "SuperSecure@123", valid DOB, phone, and address Then the account is created successfully And the API returns HTTP 201 with my user ID and email

@FR-AUTH-02 @P1 @negative Scenario: Reject registration with a duplicate email address Given a customer account already exists with email "existing@example.com" When I attempt to register another account with email "existing@example.com" Then registration is rejected with HTTP 409 Conflict And no duplicate account is created

@FR-AUTH-03 @P1 @boundary @negative Scenario: Reject registration when password is shorter than 8 characters Given I am a guest submitting a registration request When I provide a 7-character password "Abc@123" Then registration is rejected with HTTP 422 Unprocessable Entity

@FR-AUTH-03 @P1 @negative Scenario: Reject registration when required fields are missing Given I am a guest submitting a registration request When I omit the required "email" and "password" fields Then registration is rejected with HTTP 422 Unprocessable Entity

@FR-AUTH-04 @P1 @positive Scenario: Log in with valid customer credentials Given I have a registered customer account When I log in with my valid email and password Then the API returns HTTP 200 with a Bearer "access_token" and "expires_in" 120 And I am redirected to my account view

@FR-AUTH-05 @P1 @negative Scenario: Reject login with wrong password Given I am on the login page When I submit a registered email with an incorrect password Then the API returns HTTP 401 Unauthorized And no access token is issued

@FR-AUTH-06 @P2 @negative Scenario: Lock account after repeated failed login attempts Given I have a disposable test account When I submit an incorrect password repeatedly until the lockout threshold is reached Then the API returns HTTP 423 Locked

@FR-AUTH-07 @P2 @negative Scenario: Deny login for a disabled user account Given a user account has "enabled" set to false When that user attempts to log in with valid credentials Then the API returns HTTP 403 Forbidden

@FR-AUTH-08 @P1 @positive Scenario: Authenticated user views their own profile Given I am logged in with a valid Bearer token When I request GET /users/me Then the API returns HTTP 200 with my profile details matching my account

@FR-AUTH-08 @P1 @negative Scenario: Unauthenticated request to profile is rejected Given I do not provide an Authorization Bearer token When I request GET /users/me Then the API returns HTTP 401 Unauthorized

@FR-AUTH-09 @P1 @positive Scenario: Authenticated user logs out and invalidates token Given I am logged in with a valid Bearer token When I call GET /users/logout Then the API returns HTTP 200 with message "Successfully logged out" And subsequent calls to GET /users/me with the same token return HTTP 401

@FR-AUTH-10 @P2 @positive Scenario: Authenticated user refreshes an active JWT token Given I have a valid Bearer token When I call GET /users/refresh Then the API returns HTTP 200 with a new non-empty "access_token"

@FR-AUTH-11 @P2 @positive Scenario: Request password reset via forgot password Given I have a disposable registered email When I submit POST /users/forgot-password with that email Then the API returns HTTP 200 with success true

@FR-AUTH-12 @P2 @positive Scenario: Authenticated user changes their password Given I am logged in with a disposable account When I submit POST /users/change-password with matching current and new passwords Then the API returns HTTP 200 with success true

Feature: Product Catalog, Search & Details

@FR-PROD-01 @P1 @positive Scenario: Browse the paginated product catalog Given I am a guest or authenticated user When I request GET /products Then the API returns HTTP 200 with pagination metadata and a non-empty product list

@FR-PROD-02 @P1 @positive Scenario: Filter products by price range Given I am browsing the product catalog When I filter products using "between=price,10,30" Then the API returns HTTP 200 with only products priced between 10 and 30

@FR-PROD-02 @P1 @boundary @negative Scenario: Filter products with inverted price range (min > max) Given I am browsing the product catalog When I filter products using "between=price,50,10" Then the API returns either an empty product list or HTTP 422

@FR-PROD-03 @P2 @positive Scenario: Sort products by price ascending Given I am browsing the product catalog When I request GET /products?sort=price,asc Then the API returns HTTP 200 with products ordered from lowest to highest price

@FR-PROD-04 @P1 @positive Scenario: Search products by matching keyword Given products containing "Hammer" exist in the catalog When I search using GET /products/search?q=hammer Then the API returns HTTP 200 with products matching "hammer"

@FR-PROD-05 @P1 @positive Scenario: View full details for an existing product Given a valid product ID exists in the catalog When I request GET /products/{productId} Then the API returns HTTP 200 with name, description, price, brand, category, and image

@FR-PROD-05 @P1 @negative Scenario: Requesting a non-existent product returns 404 Given I use an invalid product ID "non-existent-id-000" When I request GET /products/non-existent-id-000 Then the API returns HTTP 404 Not Found

@FR-PROD-08 @P2 @positive Scenario: Browse nested category tree Given I am a guest or authenticated user When I request GET /categories/tree Then the API returns HTTP 200 with categories and their nested "sub_categories"

Feature: Shopping Cart

@FR-CART-01 @P1 @positive Scenario: Create a new empty shopping cart Given I am a guest or authenticated user When I call POST /carts Then the API returns HTTP 201 with a non-empty cart ID

@FR-CART-02 @P1 @positive Scenario: Add a valid product and quantity to a cart Given I have an active cart ID and a valid in-stock product ID When I call POST /carts/{cartId} with quantity 2 Then the API returns HTTP 200 with result "item added or updated"

@FR-CART-03 @P1 @positive Scenario: Retrieve current cart contents Given I have a cart containing at least one product When I call GET /carts/{cartId} Then the API returns HTTP 200 with the cart details

@FR-CART-04 @P1 @boundary @negative Scenario: Reject updating cart item quantity to zero or negative Given I have a product in my cart When I call PUT /carts/{cartId}/product/quantity with quantity 0 Then the API returns HTTP 422 Unprocessable Entity

@FR-CART-05 @P1 @positive Scenario: Remove a specific product from the cart Given I have a product in my cart When I call DELETE /carts/{cartId}/product/{productId} Then the API returns HTTP 204 No Content

Feature: Checkout, Payments & Invoices

@FR-CHK-01 @P1 @positive Scenario: Authenticated customer completes checkout and creates invoice Given I am logged in and have a cart with at least one product When I submit POST /invoices with valid billing address and "cash-on-delivery" payment method Then the API returns HTTP 200 with an "invoice_number", "subtotal", "total", and "invoicelines"

@FR-CHK-03 @P1 @negative Scenario: Checkout rejects missing billing address or invalid payment method Given I am logged in with a valid cart When I submit POST /invoices with an unsupported payment_method "crypto" Then the API returns HTTP 422 Unprocessable Entity

@FR-CHK-06 @P1 @security @negative Scenario: Customer can only view their own invoices (data isolation) Given Customer A and Customer B both have accounts and invoices When Customer A requests GET /invoices Then the response contains only Customer A's invoices and zero records belonging to Customer B

Feature: Favorites & Contact Form

@FR-FAV-01 @P1 @positive Scenario: Authenticated user adds a product to favorites Given I am logged in with a valid Bearer token When I submit POST /favorites with a valid product_id Then the API returns HTTP 200 with the created favorite ID

@FR-CONT-01 @P1 @positive Scenario: Guest submits a valid contact message Given I am a guest on the contact page When I submit POST /messages with valid name, email, subject, and message Then the API returns HTTP 200 with success true