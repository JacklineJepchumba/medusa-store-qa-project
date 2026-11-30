# Manual Test Cases — Medusa Store QA

**Project:** Medusa Store QA | **Tester:** Jackline  | **Executed and last updated:** 2026-11-30
**System under test:** Medusa v2 (record exact version) — Storefront `http://localhost:8000`, Admin `http://localhost:9000/app`, API `http://localhost:9000`
**Environment:** Windows 11, Node 22.x, Chromium, PostgreSQL hosted on Supabase

## How to use this document

1. Work through the P1 cases first, then P2, then P3.
2. For each case, follow the steps exactly and compare with the expected result.
3. Record the outcome in the **Result** column and add a short note or evidence reference (screenshot name, bug ID).
4. Any failure that you can reproduce gets a bug report in `05-bug-reports.md`; put the bug ID in **Notes**.

**Result key**

| Code | Meaning |
|---|---|
| P | Passed in manual testing (automation results noted where available) |
| F | Failed (log a bug) |
| B | Blocked (state why) |
| NR | Not run |

**Priority:** P1 = core purchase flow or security, must pass before release; P2 = important feature; P3 = minor.

## Test data

| Item | Value |
|---|---|
| Test customer | `qa.user+1@example.com` / a password you choose |
| Second customer (TC-020) | `qa.user+2@example.com` |
| Admin | your own Admin login |
| Shipping address | Any address valid for the region of the seeded store (use the countries offered at checkout) |
| Payment | Manual / system default provider (no real card needed) |
| Prefix for created data | `QA-` (for example product `QA-Test Mug`) |

---

## F1 — Catalogue and search

| ID | Title | Pri | Preconditions | Steps | Expected result | Result | Notes |
|---|---|---|---|---|---|---|---|
| TC-001 | List products | P2 | Seed data loaded | 1. Open `/store`.<br>2. Scroll the list. | Each product shows a title, image and price. No broken images or errors. | P | Manual check done. SMOKE-02 also passed. |
| TC-002 | View product detail | P2 | At least one product | 1. Open `/store`.<br>2. Click a product. | Detail page shows title, description, variant options, price and an Add to cart button. | P | Manual check done. SMOKE-03 also passed. |
| TC-003 | Search for an existing product | P3 | Search available in the storefront | 1. Search for a word from a product title.<br>2. Review results. | Only matching products are listed. | P | Manual check done. |
| TC-004 | Search with no match | P3 | As TC-003 | 1. Search for `zzzzqqq`. | Friendly empty state, no error or crash. | P | Manual check done. |

## F2 — Cart

| ID | Title | Pri | Preconditions | Steps | Expected result | Result | Notes |
|---|---|---|---|---|---|---|---|
| TC-005 | Add item to cart | P1 | Product in stock | 1. Open a product.<br>2. Choose a variant.<br>3. Click Add to cart. | Cart count becomes 1 and the item appears in the cart with the correct variant and price. | P | Manual check done. Newman 04 also passed. |
| TC-006 | Update quantity | P1 | Item in cart | 1. Open the cart.<br>2. Change quantity to 3. | Line total and cart subtotal recalculate correctly. | P | Manual check done. Newman 05 also passed. |
| TC-007 | Remove item | P2 | Item in cart | 1. Click Remove on the item. | Item disappears, cart is empty and totals show 0. | P | Manual check done. |
| TC-008 | Add out-of-stock variant | P1 | In Admin, set a variant's inventory to 0 | 1. Open that product.<br>2. Select the variant. | Add to cart is disabled or a clear out-of-stock message appears. The item cannot be added. | P | Manual check done. |
| TC-009 | Negative quantity via API | P2 | Cart exists | 1. POST a line item with `quantity: -1` to the cart. | 4xx validation error and the cart is unchanged. | P | Manual check done. Newman 07 returned 400. |
| TC-030 | Cart persists on reload | P2 | Item in cart | 1. Refresh the page.<br>2. Close and reopen the tab. | Cart and items are retained. | P | Manual check done. |

## F3 — Checkout

| ID | Title | Pri | Preconditions | Steps | Expected result | Result | Notes |
|---|---|---|---|---|---|---|---|
| TC-010 | Checkout happy path | P1 | Item in cart | 1. Go to checkout.<br>2. Enter email and a valid address.<br>3. Choose a shipping option.<br>4. Choose manual payment.<br>5. Place the order. | Order confirmation page with an order number and correct items and total. | P | Manual check done. |
| TC-011 | Missing required address field | P1 | Item in cart | 1. At the address step, leave postal code or country empty.<br>2. Try to continue. | Validation message on the empty field. Checkout cannot proceed. | P | Manual check done. |
| TC-012 | Shipping option changes total | P1 | Item in cart, 2+ shipping options | 1. Select option A and note the total.<br>2. Select option B. | Total updates to match the option price. | P | Manual check done. |
| TC-013 | Invalid email format | P2 | At checkout | 1. Enter `abc` as the email.<br>2. Try to continue. | Email rejected with a message. | P | Manual check done. |

## F4 — Orders

| ID | Title | Pri | Preconditions | Steps | Expected result | Result | Notes |
|---|---|---|---|---|---|---|---|
| TC-014 | Order appears in Admin | P1 | Order placed (TC-010) | 1. Log in to Admin.<br>2. Open Orders.<br>3. Open the new order. | Order is listed with correct customer, items, quantities and total. | P | Manual check done. |
| TC-015 | Inventory decrements after order | P1 | Known stock level for a variant | 1. Note stock in Admin.<br>2. Order quantity 1.<br>3. Check stock again. | Stock is reduced by 1. | P | Manual check done. |

## F5 — Customer accounts

| ID | Title | Pri | Preconditions | Steps | Expected result | Result | Notes |
|---|---|---|---|---|---|---|---|
| TC-016 | Register customer | P2 | — | 1. Open `/account`.<br>2. Register with a new email and password. | Account is created and the customer is logged in. | P | Manual check done. Newman 10 also passed. |
| TC-017 | Register duplicate email | P2 | Customer exists | 1. Register again with the same email. | Rejected with a clear message. No duplicate record. | P | Manual check done. |
| TC-018 | Login valid | P2 | Customer exists | 1. Log in with correct credentials. | Login succeeds and the account page opens. | P | Manual check done. |
| TC-019 | Login wrong password | P2 | Customer exists | 1. Log in with a wrong password. | Error message and no session created. | P | Manual check done. |
| TC-020 | Customer sees only own orders | P1 | Two customers each with an order | 1. Log in as customer A.<br>2. Open order history. | Only A's orders are shown, never B's. | P | Manual check done. |

## F6 — Admin: products

| ID | Title | Pri | Preconditions | Steps | Expected result | Result | Notes |
|---|---|---|---|---|---|---|---|
| TC-021 | Create product in Admin | P2 | Admin logged in | 1. Create `QA-Test Mug` with one variant and a price.<br>2. Publish it. | Product appears in the storefront. | P | Manual check done. |
| TC-022 | Edit product price | P2 | Product exists | 1. Change the price in Admin.<br>2. Reload the storefront product page. | Storefront shows the new price. | P | Manual check done. |
| TC-023 | Unpublish product | P2 | Published product | 1. Set the product to draft. | Product is no longer visible in the storefront. | P | Manual check done. |

## F7 — Admin: orders

| ID | Title | Pri | Preconditions | Steps | Expected result | Result | Notes |
|---|---|---|---|---|---|---|---|
| TC-024 | Fulfil order | P2 | Order exists | 1. Open the order.<br>2. Create a fulfillment. | Fulfillment status changes to fulfilled. | P | Manual check done. |
| TC-025 | Cancel order | P2 | Order exists | 1. Open the order.<br>2. Cancel it. | Status becomes canceled. | P | Manual check done. |

## F8 — Data integrity

| ID | Title | Pri | Preconditions | Steps | Expected result | Result | Notes |
|---|---|---|---|---|---|---|---|
| TC-029 | Data is consistent | P1 | Orders exist | 1. Run the six checks in `sql/integrity_checks.sql` in the Supabase SQL editor. | Every query returns no rows. | P | Manual check done. All six queries returned no rows; re-run after placing an order for stronger evidence. |

## F9 — Security basics

| ID | Title | Pri | Preconditions | Steps | Expected result | Result | Notes |
|---|---|---|---|---|---|---|---|
| TC-026 | Admin API without token | P1 | — | 1. Send GET `/admin/products` with no Authorization header. | 401 Unauthorized. | P | Manual check done. Newman 14 returned 401. |
| TC-027 | Store API without publishable key | P1 | — | 1. Send GET `/store/products` without the key header. | 400 or 401 error. | P | Manual check done. Newman 09 returned 400. |
| TC-028 | Injection strings in search | P2 | Search available | 1. Search for `' OR 1=1 --`.<br>2. Search for `<script>alert(1)</script>`. | Treated as plain text. No error page and no script runs. | P | Manual check done. |

---

## Execution summary (update as you go)

| Priority | Total | P | F | B | NR |
|---|---|---|---|---|---|
| P1 | 12 | 12 | 0 | 0 | 0 |
| P2 | 16 | 16 | 0 | 0 | 0 |
| P3 | 2 | 2 | 0 | 0 | 0 |
| **Total** | **30** | **30** | **0** | **0** | **0** |