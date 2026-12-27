# Toolshop Data Flow Diagrams & ER Model (Task A5)

## 1. Level-0 Data Flow Diagram (Context Level)

```text
  +-------------+      Credentials, Browse, Search,      +---------------------+
  |             |      Cart, Checkout, Contact, Favs     |                     |
  | Guest /     | -------------------------------------> |                     |
  | Customer    | <------------------------------------- |                     |
  |             |   JWT Token, Products, Cart, Invoices  |   Toolshop System   |
  +-------------+                                        |    (Web UI + API)   |
                                                         |                     |
  +-------------+   CRUD Products/Brands/Cats, Replies,  |                     |
  |    Admin    | -------------------------------------> |                     |
  |             | <------------------------------------- |                     |
  +-------------+    Sales Reports, All Orders/Messages  +---------------------+
```

---

## 2. Level-1 Data Flow Diagram (6 Processes, 5 Data Stores)

```text
  [Guest/User] ---> (P1: Auth & User Mgmt) <---> [D1: Users & Tokens]
                          |
                          | JWT Token
                          v
  [Guest/User] ---> (P2: Catalog & Search) <---> [D2: Products, Brands & Categories]
                          |
                          | product_id
                          v
  [Guest/User] ---> (P3: Cart Mgmt)        <---> [D3: Carts & Cart Items]
                          |
                          | cart_id + billing + payment
                          v
  [Guest/User] ---> (P4: Checkout & Orders)<---> [D4: Invoices & Invoice Lines]
                          |
                          +--> (Payment Check) / (Postcode Lookup)

  [Customer]   ---> (P5: Favorites & Contact) <--> [D5: Favorites & Messages]
  [Admin]      ---> (P6: Admin & Reporting)   <--> [D1..D5] (Reads/Writes all stores)
```

### Processes & Data Stores Summary

* **Processes (6):**
  1. `P1`: Authentication & User Management (`/users/*`, `/totp/*`)
  2. `P2`: Product Catalog, Search & Filtering (`/products`, `/brands`, `/categories`)
  3. `P3`: Shopping Cart Management (`/carts/*`)
  4. `P4`: Checkout, Payments & Invoice Management (`/invoices/*`, `/payment/check`, `/postcode-lookup`)
  5. `P5`: Favorites & Contact Messages (`/favorites/*`, `/messages/*`)
  6. `P6`: Admin Management & Reporting (`/reports/*`, admin CRUD)
* **Data Stores (5):**
  1. `D1`: Users & TOTP Secrets
  2. `D2`: Products, Specs, Brands, Categories, Images
  3. `D3`: Carts & Cart Items
  4. `D4`: Invoices & Invoice Lines
  5. `D5`: Favorites, Contact Messages & Replies

---

## 3. Entity-Relationship (ER) Diagram

```text
  USER (1) ────────< (N) INVOICE (1) ────────< (N) INVOICE_LINE (N) >──────── (1) PRODUCT
    │  │                                                                         │  │  │
    │  └──────< (N) FAVORITE (N) >───────────────────────────────────────────────┘  │  │
    │                                                                               │  │
    └─────────< (N) CONTACT_MESSAGE                                                 │  │
                                                                                    │  │
  CART (1) ────────< (N) CART_ITEM (N) >────────────────────────────────────────────┘  │
                                                                                       │
  BRAND (1) ───────< (N) PRODUCT                                                       │
  CATEGORY (1) ────< (N) PRODUCT (and self-referencing parent_id 1:N subcategories) ───┘
```

### Entities, Keys & Cardinalities

| Entity | Primary Key (PK) | Foreign Keys (FK) | Key Attributes | Relationships |
| --- | --- | --- | --- | --- |
| **User** | `id` | — | `first_name`, `last_name`, `email` (unique), `password`, `dob`, `phone`, `address`, `totp_enabled`, `enabled`, `failed_login_attempts` | 1:N Invoice, 1:N Favorite, 1:N ContactMessage |
| **Product** | `id` | `brand_id`, `category_id`, `product_image_id` | `name`, `description`, `price`, `in_stock`, `is_rental`, `co2_rating`, `is_eco_friendly` | N:1 Brand, N:1 Category, 1:N InvoiceLine, 1:N Favorite, 1:N CartItem |
| **Brand** | `id` | — | `name`, `slug` (unique) | 1:N Product |
| **Category** | `id` | `parent_id` (nullable, self-FK) | `name`, `slug` (unique) | 1:N Product, 1:N Subcategory |
| **Cart** | `id` | — | `created_at` | 1:N CartItem |
| **CartItem** | `id` | `cart_id`, `product_id` | `quantity` | N:1 Cart, N:1 Product |
| **Invoice** | `id` | `user_id` (nullable for guest) | `invoice_number`, `invoice_date`, `billing_*`, `subtotal`, `total`, `status`, `status_message` | N:1 User, 1:N InvoiceLine |
| **InvoiceLine** | `id` | `invoice_id`, `product_id` | `unit_price`, `discount_percentage`, `discounted_price`, `quantity` | N:1 Invoice, N:1 Product |
| **Favorite** | `id` | `user_id`, `product_id` | — | N:1 User, N:1 Product |
| **ContactMessage** | `id` | `user_id` (nullable for guest) | `name`, `email`, `subject`, `message`, `status`, `created_at` | N:1 User |

---

## 4. Ten Data-Model Test Ideas

 1. **Unique Email Constraint (`User`):** Registering two users with the same `email` must return HTTP `409 Conflict` (`FR-AUTH-02`).
 2. **Unique Slug Constraint (`Brand` / `Category`):** Creating a brand or category with a duplicate `slug` must return HTTP `409 Conflict` (`FR-ADM-02`).
 3. **Referential Integrity on Delete (`Brand` / `Category` / `Product`):** Deleting a brand, category, or product still referenced by another record must return HTTP `409 Conflict` (`FR-ADM-01`, `FR-ADM-02`).
 4. **Invoice Line Snapshot Pricing (`InvoiceLine`):** `unit_price` and `discounted_price` in `InvoiceLine` must match the product price at checkout, and `sum(lines)` must equal `Invoice.subtotal` (`FR-CHK-01`).
 5. **User Data Isolation (`Invoice`, `Favorite`, `ContactMessage`):** Querying `GET /invoices`, `GET /favorites`, or `GET /messages` as Customer A must return zero rows with Customer B's `user_id` (`NFR-05`).
 6. **Guest Checkout Nullable FK (`Invoice`):** `POST /invoices/guest` must succeed with `user_id` nullable while storing `guest_email`, `guest_first_name`, and `guest_last_name` (`FR-CHK-02`).
 7. **Duplicate Favorite Prevention (`Favorite`):** Adding the same `(user_id, product_id)` pair twice must return HTTP `409 Conflict` (`FR-FAV-01`).
 8. **Cart Item Quantity Integrity (`CartItem`):** Updating `quantity` to `0` or a negative integer via `PUT /carts/{cartId}/product/quantity` must be rejected with HTTP `422` (`FR-CART-04`).
 9. **Recursive Category Tree (`Category.parent_id`):** `GET /categories/tree` must nest child categories under their parent's `sub_categories` array with no orphan cycles (`FR-PROD-08`).
10. **Cascade / Orphan Check on Cart Delete (`Cart` -> `CartItem`):** After `DELETE /carts/{cartId}`, calling `GET /carts/{cartId}` must return HTTP `404` (`FR-CART-06`).