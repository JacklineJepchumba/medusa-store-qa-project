# Traceability Matrix — Medusa Store QA

Links each feature to the manual cases, automated checks and results. **Updated:** 2026-11-30.

Legend: P = passed, F = failed. Newman = Postman request number. SMOKE = Playwright test. SQL = integrity check.

## 1. Feature level

| Feature | Description | Manual cases | Newman (API) | Playwright (UI) | SQL | Overall |
|---|---|---|---|---|---|---|
| F1 | Catalogue and search | TC-001 to 004 | 01 List regions, 02 List products | SMOKE-01, 02, 03 | n/a | Pass (02 over my 2 s threshold) |
| F2 | Cart | TC-005 to 009, 030 | 03 Create cart, 04 Add item, 05 Update item, 07 Negative qty, 08 Invalid variant | SMOKE-04 | SQL-04 | Pass; SMOKE-04 script issue |
| F3 | Checkout | TC-010 to 013 | 06 Shipping options | SMOKE-04 (partial) | n/a | Pass |
| F4 | Orders | TC-014, 015 | 13 Admin list orders | n/a | SQL-02, 05, 06 | Pass |
| F5 | Customer accounts | TC-016 to 020 | 10 Register customer | SMOKE-05 | SQL-03 | Pass |
| F6 | Admin: products | TC-021 to 023 | 11 Admin login, 12 Admin list products | SMOKE-06 | SQL-01 | Pass; SMOKE-06 script issue |
| F7 | Admin: orders | TC-024, 025 | 13 Admin list orders | n/a | n/a | Pass |
| F8 | Data integrity | TC-029 | n/a | n/a | SQL-01 to 06 | Pass |
| F9 | Security basics | TC-026 to 028 | 07, 08, 09 Negative tests, 14 Admin without token | n/a | n/a | Pass |

## 2. Test case level

| TC | Feature | Priority | Automated check | Manual result | Automated result |
|---|---|---|---|---|---|
| TC-001 | F1 | P2 | SMOKE-02 | P | P |
| TC-002 | F1 | P2 | SMOKE-03 | P | P |
| TC-003 | F1 | P3 | n/a | P | n/a |
| TC-004 | F1 | P3 | n/a | P | n/a |
| TC-005 | F2 | P1 | Newman 04, SMOKE-04 | P | Newman P, SMOKE-04 F (script) |
| TC-006 | F2 | P1 | Newman 05 | P | P |
| TC-007 | F2 | P2 | n/a | P | n/a |
| TC-008 | F2 | P1 | n/a | P | n/a |
| TC-009 | F2 | P2 | Newman 07 | P | P |
| TC-010 | F3 | P1 | n/a | P | n/a |
| TC-011 | F3 | P1 | n/a | P | n/a |
| TC-012 | F3 | P1 | Newman 06 (options load) | P | P |
| TC-013 | F3 | P2 | n/a | P | n/a |
| TC-014 | F4 | P1 | Newman 13 | P | P |
| TC-015 | F4 | P1 | n/a | P | n/a |
| TC-016 | F5 | P2 | Newman 10 | P | P |
| TC-017 | F5 | P2 | n/a | P | n/a |
| TC-018 | F5 | P2 | SMOKE-05 (page loads) | P | P |
| TC-019 | F5 | P2 | n/a | P | n/a |
| TC-020 | F5 | P1 | n/a | P | n/a |
| TC-021 | F6 | P2 | n/a | P | n/a |
| TC-022 | F6 | P2 | n/a | P | n/a |
| TC-023 | F6 | P2 | n/a | P | n/a |
| TC-024 | F7 | P2 | n/a | P | n/a |
| TC-025 | F7 | P2 | n/a | P | n/a |
| TC-026 | F9 | P1 | Newman 14 | P | P |
| TC-027 | F9 | P1 | Newman 09 | P | P |
| TC-028 | F9 | P2 | n/a | P | n/a |
| TC-029 | F8 | P1 | SQL-01 to 06 | P | P |
| TC-030 | F2 | P2 | n/a | P | n/a |

## 3. Coverage summary

| Measure | Result |
|---|---|
| Features covered by at least one manual case | 9 of 9 |
| Features covered by at least one automated check | 9 of 9 (F7 only by a list-level API check) |
| Manual cases executed | 30 of 30 |
| Test cases with an automated check | 12 of 30 |
| Defects linked to test cases | 0 |
| Observations linked | OBS-001 (F2), OBS-002 (F1) |