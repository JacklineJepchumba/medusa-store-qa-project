# Test Plan — Medusa Store

**Version:** 1.0 | **Author:** Jackline Jepchumba | **Date:** 2026-11-29

## 1. Objective
Verify that the core commerce flows of a Medusa v2 store (catalogue, cart, checkout, customer accounts, admin order management) work correctly and consistently across API, UI and database, and fail safely on invalid input.

## 2. Scope
**In scope:** Store API (products, regions, carts, line items, shipping, payment, order completion); customer registration/login; Admin product and order management; storefront smoke paths; DB integrity of core tables.
**Out of scope:** load/performance testing, third-party payment gateway internals, email providers, Medusa core code review, full cross-browser matrix.

## 3. Features under test
| ID | Feature |
|---|---|
| F1 | Product catalogue & search |
| F2 | Cart management |
| F3 | Checkout (address, shipping, payment) |
| F4 | Order placement |
| F5 | Customer auth & account |
| F6 | Admin: products |
| F7 | Admin: orders |
| F8 | Data integrity |
| F9 | API security basics (auth, validation) |

## 4. Approach
- Manual functional testing against documented cases (`02-test-cases.md`)
- Time-boxed exploratory sessions (`04-exploratory-notes.md`)
- API automation with Postman, run headless via Newman
- UI smoke automation with Playwright (Chromium)
- Read-only SQL integrity checks
- Risk-based priority: checkout/order/payment = P1; auth and cart = P1/P2; catalogue and admin edits = P2/P3

## 5. Entry / exit criteria
**Entry:** backend, storefront and DB running; seed data loaded; publishable key and admin user created.
**Exit:** all P1 cases executed and passed (or defects logged); no open Critical/High defects; at least 90% of planned cases executed; summary report issued.

## 6. Environment
Node 20+, PostgreSQL 15+(Supabase), Medusa v2, latest Chromium, Postman/Newman, Playwright. Local machine; test data prefixed `QA-`.

## 7. Test data
Seed products from Medusa seed; customers `qa.user+N@example.com`; manual (system default) payment provider.

## 8. Defect management
Severity: Critical (blocks checkout / data loss), High (major feature broken), Medium (workaround exists), Low (cosmetic). Logged in `05-bug-reports.md` with steps, expected/actual and evidence.

## 9. Risks & mitigations
| Risk | Mitigation |
|---|---|
| Version differences between Medusa releases | Record exact version in the summary report |
| Payment provider unavailable | Use manual provider |
| Shared DB state between tests | Unique `QA-` data and cleanup SQL |

## 10. Deliverables
Test plan, test cases, traceability matrix, exploratory notes, bug log, Postman collection, SQL checks, Playwright suite, summary report.
