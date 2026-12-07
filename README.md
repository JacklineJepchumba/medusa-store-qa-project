<div align="center">

# 🛒 Medusa Store QA

**A complete, end-to-end quality assurance package for an open-source e-commerce store.**

Manual testing · API automation · UI automation · Database integrity checks · Professional QA reporting

![Manual cases](https://img.shields.io/badge/manual%20cases-30%2F30%20passed-2ea44f)
![API assertions](https://img.shields.io/badge/API%20assertions-19%2F20%20passed-2ea44f)
![SQL checks](https://img.shields.io/badge/SQL%20checks-6%2F6%20clean-2ea44f)
![Defects](https://img.shields.io/badge/confirmed%20defects-0-blue)
<br>
![Medusa v2](https://img.shields.io/badge/Medusa-v2-7C3AED)
![Postman](https://img.shields.io/badge/Postman%20%2F%20Newman-FF6C37?logo=postman&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?logo=playwright&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)

</div>

---

## At a glance

I planned, carried out and reported a full test cycle on a real online store built with [Medusa](https://medusajs.com) v2, an open-source e-commerce platform. The package covers every step a customer and a store manager take: browsing products, filling a cart, checking out, managing an account, and running the store from the admin dashboard.

The aim was simple: **can a business trust this store to take real orders?** To answer that, I tested it the way a professional QA team would. I wrote a test plan, ran 30 manual test cases, automated the key checks at three levels (API, browser and database), logged what I found, and finished with a go / no-go recommendation.

**The result:** all 30 manual cases passed, every invalid or unauthorised request I tried was correctly blocked, the database was consistent, and no product defects were confirmed. Two performance observations are documented, along with the testing improvements that came out of the cycle.

---

## Why this project matters

An online store loses money and trust when checkout breaks, a customer sees someone else's order, or stock counts drift. These failures rarely show up in a quick click-through. They hide in edge cases, in the API behind the website, and in the database underneath it.

This project shows how I find those problems systematically:

- 🎯 **Risk first.** Checkout, orders, payment and security are treated as top priority (P1), because that is where failures cost the most.
- 🧱 **Testing at every layer.** I check the website the customer sees, the API that powers it, and the data it stores, so a problem can't hide in one layer.
- 🔗 **Full traceability.** Every feature links to its test cases, automated checks and results, so anyone can see what was tested and how.
- 🧾 **Honest reporting.** Results are reported as they happened, including failed checks and their real cause, separating product defects from test-script and environment issues.

---

## Results summary

| Test type | Planned | Executed | Passed | Failed | Notes |
|---|:-:|:-:|:-:|:-:|---|
| **Manual test cases** | 30 | 30 | 30 | 0 | P1: 12 · P2: 16 · P3: 2 |
| **API tests** (Postman / Newman) | 14 requests, 20 assertions | 14 requests, 20 assertions | 19 | 1 | The one failure was my own 2-second speed target, not a bug |
| **Database integrity checks** (SQL) | 6 | 6 | 6 | 0 | No problem rows found |
| **UI smoke tests** (Playwright) | 6 | 6 | 4 | 2 | Both failures were test-script selector issues, now fixed in the suite (re-run pending) |

**Confirmed defects:** 0 Critical · 0 High · 0 Medium · 0 Low

**Recommendation:** ✅ **Go** for the tested core flows, with three follow-ups to strengthen the evidence (see [Roadmap](#roadmap)).

<details>
<summary><strong>Key observations</strong></summary>

| ID | Observation | Assessment |
|---|---|---|
| OBS-001 | Cart API calls took about 5.7 s to 14.7 s | Most likely caused by the remote database and development-mode server. Needs a re-test on a local or production-like setup before it is treated as a defect. |
| OBS-002 | The product list loaded in about 2.3 s against my 2 s target | The target was my own assumption, not a Medusa requirement. Same likely cause as OBS-001. |

</details>

---

## What I tested

Nine feature areas, each covered by manual test cases and at least one automated check:

| | Feature | What it means for the business |
|---|---|---|
| F1 | Product catalogue & search | Customers can find and view products |
| F2 | Cart | Items, quantities and totals are always correct |
| F3 | Checkout | Address, shipping and payment steps work and reject bad input |
| F4 | Orders | Orders are recorded correctly and stock goes down |
| F5 | Customer accounts | Sign-up and login work, and customers only see their own orders |
| F6 | Admin: products | Staff can create, edit and hide products |
| F7 | Admin: orders | Staff can fulfil and cancel orders |
| F8 | Data integrity | The database stays consistent behind the scenes |
| F9 | Security basics | Protected data can't be reached without the right credentials |

**Highlights of the negative and security testing:**

- The Admin API refuses requests without a login token (`401 Unauthorized`).
- The Store API refuses requests without its access key (`400`).
- Negative quantities and non-existent products are rejected by the API.
- Attack strings such as `' OR 1=1 --` and `<script>alert(1)</script>` are treated as plain text.
- A logged-in customer never sees another customer's orders.

---

## How it works

The store is tested from four angles. Each one catches problems the others can miss.

```mermaid
flowchart LR
    P[📋 Test plan<br/>scope · risks · priorities] --> M & A & U & D
    M[🧑‍💻 Manual testing<br/>30 cases + 5 exploratory sessions]
    A[🔌 API tests<br/>Postman + Newman]
    U[🖥️ UI tests<br/>Playwright]
    D[🗄️ Data checks<br/>SQL on PostgreSQL]
    M & A & U & D --> T[🔗 Traceability matrix]
    T --> B[🐞 Bug log & observations]
    B --> R[📊 Test summary report<br/>Go / No-go]
```

| Layer | In plain language | Tools |
|---|---|---|
| **Manual & exploratory testing** | A person uses the store like a real customer and store manager, following written steps and then exploring freely to find surprises. | Test cases, time-boxed exploratory sessions |
| **API testing** | The website talks to the store's server through an API. These tests send requests directly to that server and check the answers, including deliberately wrong requests. | Postman collection, run automatically with Newman |
| **UI automation** | A script opens a real browser, clicks through the store and confirms key pages work. It can be re-run in minutes after every change. | Playwright (TypeScript, Chromium) |
| **Data integrity** | Read-only database queries look for things that should never exist, such as an order with no items or two accounts with the same email. | SQL on PostgreSQL |

---

## Project contents

| Deliverable | What's inside | Location |
|---|---|---|
| 📋 Test plan | Objective, scope, approach, entry/exit criteria, risks | [`docs/01-test-plan.md`](docs/01-test-plan.md) |
| ✅ Manual test cases | 30 step-by-step cases with priorities and results | [`docs/02-test-cases.md`](docs/02-test-cases.md) |
| 🔗 Traceability matrix | Feature → test case → automated check → result | [`docs/03-traceability-matrix.md`](docs/03-traceability-matrix.md) |
| 🔍 Exploratory testing notes | Five chartered sessions with findings and risks | [`docs/04-exploratory-notes.md`](docs/04-exploratory-notes.md) |
| 🐞 Bug reports & bug log | Defects, observations and non-product issues | [`docs/05-bug-reports.md`](docs/05-bug-reports.md) |
| 📊 Test summary report | Results, coverage, risks, recommendation, lessons learned | [`docs/06-test-summary-report.md`](docs/06-test-summary-report.md) |
| 🔌 Postman collection | 14 API requests with automated assertions | [`postman/`](postman/) |
| 🗄️ SQL integrity checks | 6 read-only consistency queries | [`sql/integrity_checks.sql`](sql/integrity_checks.sql) |
| 🖥️ Playwright suite | UI smoke tests plus a full guest-checkout test | [`playwright/`](playwright/) |

```text
medusa-store-qa/
├── docs/                      # Test plan, cases, traceability, notes, bugs, summary report
├── postman/                   # API collection + environment template
├── playwright/
│   ├── tests/
│   │   ├── storefront.spec.ts # Storefront smoke tests + end-to-end checkout
│   │   ├── admin.spec.ts      # Admin login tests
│   │   └── helpers.ts         # Shared steps (open product, add to cart)
│   ├── playwright.config.ts
│   └── .env.example
└── sql/
    └── integrity_checks.sql
```

---

## Run it yourself

<details>
<summary><strong>1. Set up the store under test</strong></summary>

The tests target the default Medusa v2 starter:

| Component | Address |
|---|---|
| Backend + Admin | `http://localhost:9000` (Admin at `/app`) |
| Storefront (Next.js starter) | `http://localhost:8000` |
| Database | PostgreSQL |

```bash
npx create-medusa-app@latest my-medusa-store
npx medusa user -e admin@test.com -p supersecret
```

Then create a publishable API key in Admin (**Settings → Publishable API Keys**) and paste it into `postman/local.postman_environment.json` in place of `pk_REPLACE_WITH_YOUR_PUBLISHABLE_KEY`.

> **Note:** Medusa needs Node 22.22.0 or newer.

</details>

<details>
<summary><strong>2. Run the API tests</strong></summary>

```bash
npm i -g newman
newman run postman/medusa-store.postman_collection.json -e postman/local.postman_environment.json
```

</details>

<details>
<summary><strong>3. Run the database checks</strong></summary>

```bash
psql "$DATABASE_URL" -f sql/integrity_checks.sql
```

Every query should return no rows. You can also paste the queries into the Supabase SQL editor.

</details>

<details>
<summary><strong>4. Run the UI tests</strong></summary>

```bash
cd playwright
cp .env.example .env          # adjust URLs and admin login if needed
npm install
npx playwright install chromium
npm test                      # everything
npm run test:smoke            # quick smoke checks only
npm run test:e2e              # full guest checkout
npm run report                # open the HTML report
```

Failed tests keep a screenshot, a video and a trace for debugging.

</details>

---

## Roadmap

Follow-ups from the test summary report:

- [x] Fix the two Playwright selector issues (SMOKE-04 and SMOKE-06)
- [ ] Re-run the Playwright suite against the live store to confirm the fixes
- [ ] Re-run the SQL checks now that real orders exist
- [ ] Repeat the response-time checks on a local or production-like database
- [ ] Automate the full checkout in the browser (E2E-01 written, first run pending)
- [ ] Run the API suite in CI on every change
- [ ] Add basic performance, accessibility and cross-browser testing

---

## Skills demonstrated

| Area | Evidence in this project |
|---|---|
| **Test strategy & planning** | Risk-based priorities, entry/exit criteria, scope and risk management |
| **Test design** | Positive, negative, boundary and security cases across 9 features |
| **Exploratory testing** | Chartered, time-boxed sessions with recorded findings and follow-up ideas |
| **API testing** | Chained Postman requests, variables, assertions, negative tests, Newman CLI |
| **UI automation** | Playwright with TypeScript, shared helpers, stable selectors, traces on failure |
| **SQL & data validation** | Read-only integrity queries on a PostgreSQL e-commerce schema |
| **Defect management** | Severity model, reproducible bug reports, product vs. environment triage |
| **Reporting** | Traceability matrix, coverage metrics and a clear Go / No-go recommendation |

---

## Lessons learned

- **Environment shapes results.** A remote database made response-time checks unreliable, so speed targets need tuning to the environment or a dedicated performance test.
- **Selectors must match the real app.** Selectors written for a standard template have to be checked against the actual storefront. Locating fields by their `name` attribute proved more stable than using labels.
- **Automation and manual testing work best together.** Automation gave fast, repeatable evidence at the API and data layers, while the manual pass confirmed the real user journeys.

---

<div align="center">

**Jackline Jepchumba** · QA Engineer

*Test period: 29–30 November 2026 · System under test: Medusa v2 starter store*

</div>
