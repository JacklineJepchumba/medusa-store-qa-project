# Medusa Store QA

A full QA package for the open-source [Medusa](https://medusajs.com) e-commerce platform (v2).

**Status:** First pass complete — execute the suites, record results, update the bug log and summary report.

## Contents

| Deliverable | Location |
|---|---|
| Test plan | `docs/01-test-plan.md` |
| Manual test cases | `docs/02-test-cases.md` |
| Traceability matrix | `docs/03-traceability-matrix.md` |
| Exploratory testing notes | `docs/04-exploratory-notes.md` |
| Bug reports + bug log | `docs/05-bug-reports.md` |
| Postman collection (Newman) | `postman/` |
| SQL integrity checks | `sql/integrity_checks.sql` |
| Playwright smoke suite | `playwright/` |
| Test summary report | `docs/06-test-summary-report.md` |

## Environment (default Medusa v2 starter)

- Backend + Admin: `http://localhost:9000` (Admin at `/app`)
- Storefront (Next.js starter): `http://localhost:8000`
- Database: PostgreSQL

Setup: `npx create-medusa-app@latest my-medusa-store`, then `npx medusa user -e admin@test.com -p supersecret`, then create a publishable API key in Admin (Settings → Publishable API Keys) and paste it into `postman/local.postman_environment.json`.

## Run

```bash
# API tests
npm i -g newman
newman run postman/medusa-store.postman_collection.json -e postman/local.postman_environment.json

# SQL checks
psql "$DATABASE_URL" -f sql/integrity_checks.sql

# UI smoke
cd playwright && npm i && npx playwright install chromium && npx playwright test
```
