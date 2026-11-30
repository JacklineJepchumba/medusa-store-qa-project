# Exploratory Testing Notes — Medusa Store QA

**Tester:** Jackline Jepchumba | **Date:** 2026-11-30 | **Build:** Medusa v2 local (record exact version)
**Approach:** Time-boxed sessions, each with a charter. I explored beyond the scripted cases, using the manual test results (TC IDs) and the Newman and SQL runs as evidence.


---

## Session 1 — Cart behaviour (45 min)

**Charter:** Explore how the cart handles unusual quantities, rapid actions and reloads.
**Areas covered:** add and remove items, quantity changes, cart after reload, out-of-stock variant, invalid input through the API.

**Observed**
- Adding items and changing quantity updated the cart correctly (TC-005, TC-006, TC-007).
- The cart was kept after a page reload (TC-030).
- An out-of-stock variant could not be added (TC-008).
- The API rejected a negative quantity (-1) and an invalid variant ID with a 400 response (Newman 07 and 08).
- Cart-related API calls were slow, 5.7 s to 14.7 s (see OBS-001).


**Risks noted:** slow cart responses may cause users to click twice; worth checking for duplicate line items.
**Follow-up ideas:** test two browser tabs on the same cart; change region after adding items.

---

## Session 2 — Checkout validation (45 min)

**Charter:** Explore how checkout handles missing, invalid and unusual input.
**Areas covered:** required address fields, email format, shipping option pricing, order placement.

**Observed**
- Checkout blocked submission when a required address field was missing (TC-011).
- An invalid email format was rejected (TC-013).
- Changing the shipping option updated the total correctly (TC-012).
- A full order was placed successfully with the manual payment provider (TC-010).


**Risks noted:** payment tested with the manual provider only, so real gateway behaviour is not covered.

---

## Session 3 — Admin and storefront consistency (30 min)

**Charter:** Check that changes in Admin show up correctly in the storefront and in orders.
**Areas covered:** create, edit and unpublish a product; view and manage an order; inventory after an order.

**Observed**
- A newly created and published product appeared in the storefront (TC-021).
- A price change in Admin showed on the storefront (TC-022).
- An unpublished product was hidden from the storefront (TC-023).
- A placed order appeared in Admin with the correct details (TC-014), and stock reduced after the order (TC-015).
- Fulfilling and cancelling an order worked (TC-024, TC-025).



---

## Session 4 — Authentication and access control (30 min)

**Charter:** Probe who can see what, and what happens without credentials.
**Areas covered:** customer accounts, order privacy, API access without credentials.

**Observed**
- Registration, login, wrong-password and duplicate-email cases behaved correctly (TC-016 to TC-019).
- A customer saw only their own orders (TC-020).
- The Admin API returned 401 without a token (Newman 14).
- The Store API returned 400 without a publishable key (Newman 09).


**Risks noted:** token expiry and logout behaviour were not tested in depth.

---

## Session 5 — Input safety and data integrity (30 min)

**Charter:** Probe how the system handles hostile input, and check the stored data afterwards.
**Areas covered:** injection strings, database consistency after all the testing.

**Observed**
- Injection strings such as `' OR 1=1 --` and `<script>` were treated as plain text (TC-028).
- All six SQL integrity checks returned no problem rows (TC-029).


**Follow-up ideas:** re-run the SQL checks now that real orders exist; try oversized and malformed API request bodies.

---

## Summary of exploratory findings

- No functional defects were found in the areas explored.
- The main observation was **slow response times** (OBS-001, OBS-002), likely tied to the remote database and dev-mode server.
- Areas not explored: performance under load, accessibility, other browsers and devices, real payment gateway, token expiry.