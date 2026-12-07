# Bug Reports & Bug Log — Medusa Store QA

**Tester:** Jackline Jepchumba | **Test period:** 2026-11-29 to 2026-11-30
**Environment:** Medusa v2 (record exact version), Windows 11, Node 22.x, Chromium, PostgreSQL hosted on Supabase

## 1. Summary

| Severity | Confirmed defects |
|---|---|
| Critical | 0 |
| High | 0 |
| Medium | 0 |
| Low | 0 |

No product defects were confirmed in this test cycle. Two **observations** about performance are recorded below. They are not logged as defects because the environment (remote database, dev-mode server) may be the cause, and they need a re-test on a local or production-like setup first.

## 2. Bug log

| ID | Type | Title | Severity | Status | Found in |
|---|---|---|---|---|---|
| _none_ | — | No confirmed defects | — | — | — |

## 3. Observations (not confirmed defects)

| ID | Title | Impact | Status | Evidence |
|---|---|---|---|---|
| OBS-001 | Cart API calls are slow | Low (unconfirmed) | Open: re-test on local DB | Newman run: create cart about 8 s, add line item about 14 s, update line item about 14 s, shipping options about 5.7 s |
| OBS-002 | Product list slower than 2 s | Low (unconfirmed) | Open: re-test on local DB | Newman request 02 returned in about 2.3 s on two runs (my threshold: 2 s) |

### OBS-001 — Cart API calls are slow

**Environment:** Medusa v2 dev server (`npm run dev`) on `localhost:9000`, database on Supabase (remote), tested via Newman.
**Steps to reproduce:**
1. Start the backend in dev mode with a remote Postgres database.
2. Run `newman run postman/medusa-store.postman_collection.json -e postman/local.postman_environment.json`.
3. Read the response times for requests 03 (create cart), 04 (add line item), 05 (update line item), 06 (shipping options).

**Expected:** Cart operations respond in a few seconds or less.
**Actual:** Requests took roughly 5.7 s to 14.7 s. Average response time across the whole run was about 3.9 s.
**Likely cause:** Round trips to a remote database plus dev-mode overhead. Not confirmed.
**Suggested next step:** Repeat against a local PostgreSQL and a production build. Only raise a defect if the slowness remains.

### OBS-002 — Product list slightly over the response-time threshold

**Steps:** Run Newman request 02 (`GET /store/products?limit=10`).
**Expected:** Under 2 s (my assumed threshold, not a Medusa requirement).
**Actual:** About 2.3 s on both runs.
**Assessment:** Threshold was my own assumption; same likely cause as OBS-001.

## 4. Issues found in testing that were not product bugs

| Issue | Cause | Resolution |
|---|---|---|
| Newman requests 11 to 13 returned 401 on first run | Admin email and password in the environment file did not match the real admin account | Created and used the correct admin login; re-run passed |
| Playwright SMOKE-06 could not find the email field | Selector written for labels, but the form needed `name` attributes | Selectors now use `name` attributes and the test waits for login to finish before opening Products; re-run pending |
| Playwright SMOKE-04 could not find the expected cart element | Cart-page selector did not match this storefront | Test now selects every product option, waits for the cart count to update and checks the cart row by `data-testid`; re-run pending |
| Playwright SMOKE-03 failed once then passed | Slow first page load | Longer timeouts added |
| Setup stopped with a Node version error | Medusa needs Node 22.22.0 or newer; local version was 22.16.0 | Upgraded Node |

