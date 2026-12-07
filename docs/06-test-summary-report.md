# Test Summary Report — Medusa Store QA

| | |
|---|---|
| **Project** | Medusa Store QA |
| **Tester** | Jackline Jepchumba |
| **Test period** | 2026-11-29 to 2026-11-30 |
| **System under test** | Medusa v2 starter store: Admin and API at `localhost:9000`, Next.js storefront at `localhost:8000` |
| **Medusa version** | _(copy the version from `my-medusa-store/package.json`)_ |
| **Environment** | Windows 11, Node 22.x, Chromium (Playwright), PostgreSQL hosted on Supabase, Newman, Postman collection |

## 1. Overview

This report summarises the testing of the core commerce flows of a Medusa v2 store: product catalogue, cart, checkout, orders, customer accounts, admin management, data integrity and basic API security. Testing followed the Test Plan (`01-test-plan.md`) and combined manual testing, API automation, UI automation and SQL checks.

## 2. Results at a glance

| Test type | Planned | Executed | Passed | Failed | Notes |
|---|---|---|---|---|---|
| Manual test cases | 30 | 30 | 30 | 0 | All priorities (P1: 12, P2: 16, P3: 2) |
| API tests (Postman / Newman) | 14 requests, 20 assertions | 14 requests, 20 assertions | 19 | 1 | Failure was a response-time threshold, see section 4 |
| SQL integrity checks | 6 | 6 | 6 | 0 | Every query returned no problem rows |
| UI smoke tests (Playwright) | 6 | 6 | 4 | 2 | Two failures are test-script issues, see section 4 |

**Defects raised:** 0 (no Critical, High, Medium or Low defects confirmed).

## 3. What was tested

- **Catalogue and search:** product list and product detail pages.
- **Cart:** add item, change quantity, remove item, out-of-stock handling, cart persistence on reload, negative quantity rejected by the API.
- **Checkout and orders:** address validation, shipping option pricing, email validation, order placement, order visibility in Admin, inventory change after an order.
- **Customer accounts:** registration, duplicate email handling, login with right and wrong passwords, customers seeing only their own orders.
- **Admin:** creating, editing and unpublishing products; fulfilling and cancelling orders.
- **Security basics:** Admin API rejected without a token (401), Store API rejected without a publishable key (400), invalid variant and negative quantity rejected (400), injection strings treated as plain text.
- **Data integrity:** products without variants, orders without items, duplicate registered emails, non-positive cart quantities, orphan order items, invalid order emails.

## 4. Failed checks and observations

| # | Item | What happened | Assessment |
|---|---|---|---|
| 1 | Newman request 02, "response < 2s" | Product list took about 2.3 s against my 2 s limit, on two runs | Not logged as a defect. The 2 s limit was my own assumption, and the database is hosted remotely with the server in dev mode. |
| 2 | Playwright SMOKE-04, add to cart | Cart-page check failed to find the expected element | Test-script (selector) issue. Adding to cart was confirmed manually (TC-005) and by the API (Newman 04, 05). |
| 3 | Playwright SMOKE-06, admin login | Failed after the login step, on the Products page check | Test-script issue. Admin login confirmed by Newman 11 and manual testing. |

**Other observations**
- Cart-related API calls were slow (roughly 8 to 15 seconds per request in the Newman runs), most likely because of the remote database and dev-mode server. This is an environment observation, not a confirmed product defect.
- One Playwright test (SMOKE-03) was flaky on the first run because of a slow initial page load, and passed on later runs.
- The Admin and Store APIs correctly rejected every invalid or unauthorised request I tried.

## 5. Coverage

Every feature area (F1 to F9 in the traceability matrix) has at least one manual case and one automated check, apart from F7 (admin orders), which has manual cases and a list-only API check.

## 6. Risks and limitations

- **No performance, load, accessibility or cross-browser testing.** Only Chromium was used.
- **Payment** was tested with the manual provider only, not a real gateway.
- **SQL integrity checks** ran before most manual orders were placed, so the three order-related checks (SQL-02, 05, 06) were tested against little or no order data. They should be re-run now that orders exist.
- **Automation depth:** the Playwright suite is a smoke suite only, and two of its six tests still need their selectors fixed.
- Results apply to the recorded version, the seed data and this local setup.

## 7. Conclusion and recommendation

**Recommendation: Go for the tested core flows, with three follow-ups.**

All 30 manual cases passed, the API behaved correctly including all negative tests, the data checks were clean, and no defects were found. The remaining items are quality-of-testing work, not product risks:

1. Fix the two Playwright selectors (SMOKE-04 and SMOKE-06) and re-run the suite. *(Fixes committed; re-run pending.)*
2. Re-run the SQL checks against the database now that orders exist.
3. Repeat the response-time check against a local or production-like database before treating slow responses as an issue.

## 8. Lessons learned

- A remote database makes response-time assertions unreliable. Thresholds should be tuned to the environment, or performance should be tested separately.
- UI selectors written for a standard template need checking against the real storefront. Locating fields by `name` attributes is more stable than labels.
- Automation results were useful for the API and data layers, while the manual pass was needed to confirm real user flows.
- Next steps: add Playwright coverage for full checkout, run the API suite in CI on every change, and add basic performance testing.