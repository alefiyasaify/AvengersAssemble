# ExpenseFlow test plan

Source of truth: the Architecture Requirements Document (ARD), `docs/14-ard-alignment.md` and the running
backend and frontend. This plan says what is tested, where, with which tool, and how results are reported.

## 1. Objectives

1. Prove the claim-to-payment flow works end to end for every persona, in the browser and through the API.
2. Prove the **policy engine** decides correctly at every limit (at, just below, just above).
3. Prove the **approval chain** routes by payable total and cannot be bypassed.
4. Prove **employee isolation**, **role access**, **separation of duties** and the **append-only audit trail**.
5. Give the team a repeatable regression pack that runs on any environment from one command.

## 2. Scope

| In scope | Out of scope (this pack) |
| --- | --- |
| Claims, receipts, drafts, submit, resubmit, withdraw | Real bank or SSO integration |
| Policy rules and outcome resolution | Load and soak testing |
| Approval chain, send-back, delegation, concurrency | Native mobile apps (responsive web only) |
| Auditor queue, bulk approve, sample audit access | Visual regression |
| Payout batch, mock bank CSV, Paid state | Penetration testing beyond the ARD checklist |
| RBAC matrix, visibility, CSRF, lockout, uploads | Screens still marked "coming soon" in the UI (My spend, Team spend, Delegation, Dashboard/Policy/Audit pages) |
| Audit timeline | `/metrics` (not implemented in the backend yet) |

## 3. How the tests are written and run

| Layer | Files | Projects in `playwright.config.ts` |
| --- | --- | --- |
| **BDD feature files** (Gherkin, readable by the business) | `features/api`, `features/ui`, `features/mobile` + `src/steps` | `bdd-api`, `bdd-ui`, `bdd-mobile` |
| **Spec files** (hand-written Playwright) | `specs/<suite>` | `api`, `ui-desktop`, `ui-mobile` |

`playwright-bdd` compiles every `.feature` into a spec under `.features-gen/`, so features and specs run
in the same Playwright run with the same fixtures, Allure report and Winston logs.
Reporting: **Allure** (epic / feature / story / severity / traceability), plus Playwright HTML and a Cucumber HTML report.
Logging: **Winston** to `logs/app-<date>.log`, `logs/execution.log` (latest run) and `logs/error.log` (all failures).
Environments: `TEST_ENV=local|qa|staging|demo`.

## 4. Suites and traceability

Counts are from `playwright test --list` (219 tests: 119 in spec files, 100 from feature files; every
Examples row of a Scenario Outline counts as a test).

| Suite | Spec files | Feature files | Tags | ARD / control |
| --- | --- | --- | --- | --- |
| Smoke | `specs/smoke` | `ui/sign-in` | `@smoke @readonly` | 8, AT-06 |
| Policy rules and outcomes | `specs/policy` | `api/policy-rules` | `@policy` | 5, PE-03 to PE-11 |
| Claim lifecycle and receipts | `specs/claims` | `api/claim-lifecycle` | `@claims` | CL-01 to CL-07, C8 |
| Approval chain, actions, delegation | `specs/approvals` | `api/approval-chain`, `approval-actions`, `delegation` | `@approvals` | 3, 6, 7, AP-01 to AP-14, C2 to C4, C12 |
| Payout | `specs/payout` | `api/payouts` | `@payout` | 3, 10, E2E09, C9 |
| Access control | `specs/security` | `api/access-control` | `@security @rbac` | 2, 11, E2E10, C5 |
| Audit trail and auditor queue | `specs/audit`, `specs/ops` | `api/audit-and-queue` | `@audit @approvals` | 7, 11, E2E08, C10, C11 |
| Browser journeys | `specs/ui/*` | `ui/*` | `@ui @e2e` | 9, E2E01 to E2E03, E2E06, E2E10, UX-01 to UX-07 |
| Phone layout | `specs/ui/claim-capture-mobile` | `mobile/mobile-capture` | `@mobile` | 9, UX-01 |

### The 10 end-to-end cases

| ID | Scenario | Covered by |
| --- | --- | --- |
| E2E01 | Clean 1,200 INR claim, drafted, saved, submitted | UI spec and feature (browser), policy spec |
| E2E02 | Meals of 1,800 INR: line rejected, reason shown | UI spec and feature, policy specs |
| E2E03 | 8,000 INR: manager approves, chain ends | UI spec and feature, approval-chain |
| E2E04 | 30,000 INR: manager then auditor | approval-chain (spec and feature) |
| E2E05 | 1,20,000 INR: manager, auditor, head in order | approval-chain (spec and feature) |
| E2E06 | Send back, edit, resubmit: new round | spec and feature, API and browser |
| E2E07 | Delegation: delegate approves, audit shows both | delegation (spec and feature) |
| E2E08 | Duplicate receipt: flagged, bulk approve skips it | audit-and-queue, auditor-queue UI |
| E2E09 | Batch, verify by another user, export, mark paid, CSV trailer | payout (spec and feature) |
| E2E10 | Another employee's claim and receipt: 404 | access-control, UI |

## 5. Test data and isolation

- `auditor` and `head` are seeded users. `employee`, `employee2`, `manager`, `manager2` and `delegate` are
  created per run through the head's admin API with known reporting lines (the seed does not link its demo
  employee to its demo manager). Their emails are `qa.<run id>.<role>@...`.
- Each test uses fresh vendors and a unique expense date older than the seeded history, so the daily meals cap
  and duplicate rules never see another test's data.
- Payout tests take payable claims from the seed because the API cannot create a bank account; every
  batch they create is finished or cancelled.
- Use a throwaway database: runs leave `qa.*` users and claims behind.

## 6. Entry and exit criteria

- Entry: backend migrated and seeded, frontend and backend running, `EF_DEMO_PASSWORD` set.
- Exit: all `@blocker` and `@critical` tests pass; every failure is either fixed or listed under Findings with an owner.
- `@readonly` tests are the only ones allowed on prod-like data (`EF_READ_ONLY=true`).

## 7. Findings (product behaviour the pack reports, not hides)

| # | Finding | Evidence | Test |
| --- | --- | --- | --- |
| F-1 | Two approvals of the same step at the same moment: one succeeds and the other returns **500** (`sqlite3.OperationalError: database is locked`) instead of the required **409** (ARD 7 / C12). A write-lock clash is not translated into a conflict. | backend log, `request_id` in `logs/error.log` | `AP-10` spec, "Two approvals at the same moment" feature (expected to fail until fixed) |
| F-2 | The frontend exposes no `data-testid` attributes; selectors use roles, labels and text. Ant Design selects need a CSS class selector because their options are not clickable by role. | `src/pages/base.page.ts` | UI suites |
| F-3 | `/healthz` and `/readyz` are not reachable through the frontend origin (the dev server returns its HTML page with status 200). Tests use `/api/v1/health/*` there, and the root probes only against `EF_BACKEND_URL`. | `specs/smoke` | smoke |
| F-4 | Draft claims report `total_paise` and `payable_paise` as 0 until submit (line amounts are present). | probe of `POST /claims` | `CL-01` |
| F-5 | `GET /metrics` returns 404 (planned P3-08); no test is written for it. | `curl` | none |

Behaviours checked and found to be by design (no finding): approved earlier-level steps stay `APPROVED` as history after a
send-back (only open steps become `SUPERSEDED`); a stale version in a bulk call is skipped, not failed; employees get an
empty (not forbidden) approvals inbox and delegation list.

## 8. Risks

- Shared SQLite means workers default to 1; raising `WORKERS` needs the database-lock finding (F-1) fixed first.
- The UI is still being built (several screens are "coming soon"); update `src/pages` and the features as screens land.
- Provisioned users accumulate; reseed between long campaigns.
<<<<<<< HEAD

## 9. Test case catalogue (UseCaseDocuments/ExpenseFlow_Test_Cases.xlsx)

The 323-case catalogue is automated wherever it can be and its results are written back into the workbook
(columns "Actual Results" and "Test Status") by `scripts/update_test_cases.py`.

**How a case is tied to a test:** the test title starts with the case id (`TC-POL-003 ...`). Catalogue specs are in
`specs/catalogue/` (API), `specs/ui/catalogue-*.spec.ts` (browser) and `specs/cross-browser/` (five browser profiles,
rolled up into TC-UI-019). Cases that are not Playwright tests (database checks run on a copy of the DB, repository scans,
not built yet, manual) are recorded with their reason in `docs/catalogue-manual.json`.

**Update the workbook after a run:**

```bash
npm test                                   # writes results/results.json
cp results/results.json results/full-run.json
pip install openpyxl
python scripts/update_test_cases.py --results results/full-run.json --env local
```

**Status rules:** Pass only when the case's expected result was verified. Fail when the product did something else (the
reason is in Actual Results). Blocked when the feature is not built (for example `/metrics`, alerting). Not Run when the case is
manual, needs fault injection, or needs infrastructure that is not available. Parts of a case that could not be checked are
written in Actual Results.

**Result of the run on 30 Nov 2026 (local, scratch SQLite DB): 243 Pass, 45 Fail, 10 Blocked, 25 Not Run** (323 cases).
The same run executed 503 tests in 28 minutes: 453 passed, 50 failed. Of the 50 failures, 47 are catalogue tests (TC-UI-019 counts
five, one per browser profile), two are the existing concurrency tests (AP-10 and its feature twin), and one is the older
`UI-02 auditor signs in` test, which passed in every earlier run and has not been investigated (likely the sign-in limit or load).

### Findings from the catalogue run (product behaviour that differs from the catalogue)

| Area | Finding | Cases |
| --- | --- | --- |
| Concurrency | Parallel writes return 500 (`database is locked`) instead of 409: two approvals, two mark-paid calls, two batch creates, 100 parallel claim creates (96 failed) | APR-022, PAY-004, SEC-013, CLM-029 (and AP-10) |
| Idempotency | `Idempotency-Key` is accepted but not stored: a replay creates a second claim or errors | APR-023, NFR-003 |
| Sessions | Logout does not revoke the access token; an old refresh token is accepted after rotation; a role change is not seen by an open session (role is read from the token) | AUTH-007, AUTH-008, RBAC-014 |
| Access | An employee gets 200 (empty) from the approvals inbox instead of 403; no 403 page for a forbidden route | RBAC-006, RBAC-012 |
| Claims | Draft totals are 0 until submit; hotel lines without nights or city are accepted; 100-line claims are refused (limit is 50); no autosave; amount `100.555` is silently rounded; missing fields are one message, not inline | CLM-002/004/005/006/008/010/013/014, NFR-004 |
| Workflow | After a send-back the old step stays `SENT_BACK`/`APPROVED`; only open steps become `SUPERSEDED`. Delegating an auditor step does not record the delegator | APR-013, E2E-006, DEL-011 |
| Auditor queue | Bulk approve reports a stale version as `SKIPPED` not `FAILED`; search does not match owner names; filters are not in the URL and reset on refresh; a date-only `submitted_from` returns 500 | AUD-002/006/007/013 |
| Audit | The audit router exists but is not registered in `app/main.py`, so `GET /audit-events` is 404; unselected auto-approvals have no draw record | TRL-011, TRL-012 |
| Security | No CSP, `X-Content-Type-Options` or `X-Frame-Options`; vendor variant with trailing punctuation is not caught as a duplicate; seed reuses one password hash for all users | SEC-020, SEC-006, AUTH-012 |
| Payout | Narration keeps hyphens (documented in docs/14) | PAY-013 |
| UI | No `review_duration_ms` telemetry, filter presets, sticky table header, shift-click range selection or column controls; conflict message is "This step is not open for a decision"; session expiry does not return to the original route; serious accessibility issues (colour contrast, `aria-hidden-focus`, scrollable region focus) | UI-007/009/010/011/014/016, AUTH-009 |
| Seed data | The seeded history has no DRAFT or WITHDRAWN claims | DATA-005 |
| Performance | Dashboard p95 over 500 ms and list paging over 500 ms on a database holding about twice the seed volume; 50-user mixed load p95 over 800 ms | DSH-010, NFR-001, NFR-002 |
| Operations | `/metrics`, alerts, Grafana and the nightly rate job are not built | OPS-002 to OPS-008, OPS-011 |

### Notes on the environment

- Every run leaves QA users and claims behind (the database now holds several thousand extra claims). Use a throwaway DB and reseed
  before a measurement run; performance figures above were taken on a database about twice the seed size.
- Sign-in is limited to 30 a minute per client; tests that exhaust it wait (`settleSignInLimit`, 429 retry in `HttpClient.login`).
- Config-changing tests (policy version, thresholds, auto-approve limit) restore the original and fail loudly if they cannot.
  An earlier version of the restore helper silently failed and left the limit at 2,000 and the sample rate at 100%; it was fixed
  and the live values were verified back at 5,000 and 10%.
- Test dates are unique per call from a counter kept in `tests/.state/date-counter` (shared by all workers and runs).
=======
>>>>>>> ece0be1ca3fec62586541ecdf58c2edc6463e77e
