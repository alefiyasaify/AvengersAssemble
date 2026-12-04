# ACTIONS

> Two parts: **open action items** (things someone must do) and an **append-only action log** (things that were done).
> Rules are in `WORKFLOW.md`. Append at the **bottom** of the log. Never rewrite or delete old entries; correct them with a new entry.

## 1. Open action items
Status values: `todo`, `in-progress`, `blocked`, `done`, `dropped`. Move finished items to `done` (keep the row), then log the work below.

| ID | Action | Owner | Area | Due | Status | Link |
|---|---|---|---|---|---|---|
| AI-001 | Fill docs/00-project-overview.md and the Overview in CLAUDE.md | | docs | | done | Filled from UseCase.docx (A-0006) |
| AI-002 | Replace placeholder team names in .github/CODEOWNERS | | infra | | todo | |
| AI-003 | Decide hosting target for staging/production | | infra | | todo | PLAN D-002 |
| AI-004 | Recreate git history in the cloned repo: commit P1-01 (`chore(infra): bootstrap repository`) and P1-02 (`feat(backend): scaffold FastAPI service`) separately | | infra | | done | Repo cloned; history exists on main (A-0013) |
| AI-005 | Add the tracking enforcement WORKFLOW.md describes but the repo lacks: `ACTIONS.md merge=union` in .gitattributes, "Tracking updated" PR-template checkbox, `scripts/check-tracking.sh`, tracking items in docs/10 | | infra | | in-progress | WORKFLOW.md s6. Done in A-0005: union merge, PR checkbox, docs/10 items. Left: `scripts/check-tracking.sh` + CI (Prompt 11, P1-07) |
| AI-006 | Install pnpm (`winget install pnpm.pnpm` or `scripts/install-prereqs.ps1`) before P1-03; start Docker Desktop before P1-06 | | infra | | in-progress | pnpm done (12.23); Docker daemon still stopped |
| AI-007 | Move the frontend CSP to per-request nonces (proxy.ts) and drop `'unsafe-inline'` scripts; requires dynamic rendering, measure the cost | | frontend | | dropped | Next.js CSP no longer applies, frontend is CRA (ADR-0012) |
| AI-009 | Implement `scripts/progress.py` + `make progress` so the PROGRESS.md snapshot is generated, not hand-written | | infra | | todo | Prompt 11, P1-09 |
| AI-010 | Re-align backend domain to the ARD (docs/14 section B), then write integration tests; coverage gate currently fails (63.96% < 85%) | | backend | | done | A-0007: 168 tests, coverage 86.97%; remaining gaps listed in docs/14 E |
| AI-012 | Regenerate the frontend client from the new `backend/openapi.json` (`make gen-contract`, fix `make typecheck`) in a frontend PR with label `contract-change` | | frontend | | dropped | No generated TS client in the JS frontend (ADR-0012); see AI-018 |
| AI-013 | Store `Idempotency-Key` + response for 24 h on mutating endpoints (ARD 7, C12) | | backend | | todo | A-0007, docs/14 E |
| AI-014 | Integration tests for auth (login/lockout/refresh), org admin and policy admin endpoints (coverage 33-52% in those services) | | backend | | todo | A-0007 |
| AI-015 | Team sign-off on docs/14 E1-E9 (rules built where the ARD is silent) | | docs | | todo | PLAN Q-04 |
| AI-011 | Frontend features per ARD section 9 after the API matches the ARD | | frontend | | done | Built; three screens still open, see AI-016 (A-0013) |
| AI-008 | Real-browser check of the home page status card (deferred: Edge would not launch under automation here); cover it in the P1-05 smoke spec | | tests | | done | Covered by the tests/ pack (A-0011) |
| AI-016 | Build the three screens still routed to ComingSoonPage: My spend, Team spend (`GET /dashboard/summary`), Delegation (`GET/POST /delegations`, `DELETE /delegations/{id}`) | | frontend | | todo | A-0013, PLAN P3-03/P3-06 |
| AI-017 | Frontend tooling: `npm run lint` fails (ESLint 9 finds no `eslint.config.js`, CRA uses legacy `eslintConfig`); no unit or component tests exist (docs/10 wants 80% coverage); local `node_modules` is incomplete (no `react-scripts`), reinstall with `npm ci` | | frontend | | todo | A-0013 |
| AI-018 | Reconcile docs and Makefile with the as-built stack (ADR-0012): root Makefile `gen-client`, `check-contract`, `typecheck`, `setup` call pnpm scripts that do not exist; docs 04, 06, 08, 09, 11, SKILLS.md and docs/prompts still describe Next.js, pnpm, pytest | | docs | | todo | A-0013 |
| AI-019 | Fix the defects the test pack found: map the SQLite lock error to 409 `CLAIM_VERSION_CONFLICT` (backend, F-1); accessible names or test ids on Ant Design selects (frontend, F-2); then rerun to clear the 2 failing tests | | backend, frontend | | todo | A-0011 |
| AI-020 | Release readiness not built: Dockerfiles and compose (P1-06), CI workflows (P1-07), `/metrics` + dashboard + alert on oldest pending approval (P3-08), scheduled backup and audit-chain verification, RPO/RTO, hosting decision (D-002, AI-003) | | infra | | todo | docs/15 section 11 |
| AI-021 | Commit and review the uncommitted work on branch `Testing` (tests/ pack, docs/15, tracking updates, docs edits, removal of the ARD pdf and UseCase.docx from the root, new UseCaseDocuments/); confirm the pdf/docx deletions are intended since CLAUDE.md and ADR-0011 still cite the ARD file | | all | | todo | A-0013 |
| AI-022 | Run the P4 items: security review against docs/12 (P4-01), performance budget (P4-02), backup/restore drill (P4-03), then v1.0.0 (P4-04); also run `pip-audit` and `npm audit` for the frontend | | all | | todo | PLAN Phase 4 |

## 2. Action log (append-only, newest at the bottom)

### Entry format
```
### A-NNNN | YYYY-MM-DD | <area> | <short title>
- By: <human name> | agent (<tool/model>) on behalf of <human name>
- Type: feat | fix | refactor | docs | test | build | ci | chore | decision | contract | migration | incident
- Plan refs: <P1-02, D-001, ...>
- Branch / PR / commits: <branch>, #<PR>, <short SHAs>
- What changed: <1-4 lines, factual>
- Files/areas touched: <paths or modules>
- Contract impact: none | additive | breaking (describe)
- Migration: none | <revision id>
- Verification: <commands run and result, e.g. make test: pass>
- Follow-ups: <new AI-xxx items or "none">
```
`area` is one of: `frontend`, `backend`, `tests`, `docs`, `infra`, `contract`, `plan`.
IDs: take the next number after the last entry. If two entries collide after a merge, the later one is renumbered in a new correction entry.

---

### A-0001 | 2026-11-27 | docs | Guideline pack created
- By: agent (Claude) on behalf of <human name>
- Type: docs
- Plan refs: P0 (Phase 0)
- Branch / PR / commits: n/a (not yet in git)
- What changed: Created CLAUDE.md files (root, backend, frontend, tests, docs), docs 00-12, ADR template and ADR-0001 to 0005, agent prompts, and the tracking files PLAN.md, WORKFLOW.md, ACTIONS.md.
- Files/areas touched: whole pack
- Contract impact: none
- Migration: none
- Verification: files reviewed by author: pending
- Follow-ups: AI-001, AI-002, AI-003

### A-0002 | 2026-11-27 | infra | Repository bootstrap and developer prerequisites
- By: agent (Claude Code, claude-opus-5-5) on behalf of the project lead
- Type: chore
- Plan refs: P1-00, P1-01
- Branch / PR / commits: none. A local commit was made, then the user deleted `.git` on purpose (the repo will be cloned); see AI-004
- What changed: Moved the guideline pack to the repo root. Added .gitignore/.gitattributes/.editorconfig, root Makefile (delegating targets + `doctor`), .pre-commit-config.yaml, commitlint.config.js, .github (CODEOWNERS, PR and issue templates), README/CONTRIBUTING/CHANGELOG/SECURITY/LICENSE. Added `scripts/install-prereqs.ps1` (winget) and `scripts/doctor.sh`; documented Windows setup in docs/11. Installed GNU make (winget ezwinports.make) and pre-commit (uv tool) on the dev machine; `pip install make` is not GNU make.
- Files/areas touched: repo root, .github/, scripts/, docs/11, CLAUDE.md (commands)
- Contract impact: none
- Migration: none
- Verification: `make help`: lists all targets; `make lint` with no packages: TODO + exit 0; `pre-commit validate-config`: pass; `make doctor`: pass except pnpm missing and Docker daemon stopped (expected, AI-006)
- Follow-ups: AI-004, AI-005, AI-006

### A-0003 | 2026-11-27 | backend | Scaffold FastAPI service
- By: agent (Claude Code, claude-opus-5-5) on behalf of the project lead
- Type: feat
- Plan refs: P1-02, D-001, D-003
- Branch / PR / commits: none (no git; AI-004). Suggested commit: `feat(backend): scaffold FastAPI service`
- What changed: backend/ with uv project (locked), app factory, core (Settings, engine with WAL/foreign_keys/busy_timeout/synchronous PRAGMAs, UUIDv7 ids, UTC datetimes, error envelope, JSON logging, request-id middleware, Argon2 + JWT helpers, pagination), health module (live/ready/version), `_template` module, Alembic (batch mode, baseline a29597f219cf), deterministic OpenAPI export with `--check`, import-linter contracts, 63 tests. ADR-0006 (auth) and ADR-0007 (UUIDv7). Updated docs/02, 05, 08, backend/CLAUDE.md.
- Files/areas touched: backend/**, docs/adr/0006, docs/adr/0007, docs/02, docs/05, docs/08, CHANGELOG.md, .gitignore
- Contract impact: additive (`GET /api/v1/health/live`, `/health/ready`, `/version`; operationIds `health_get_*`)
- Migration: a29597f219cf (empty baseline)
- Verification: `make lint`: pass (ruff, format, 4/4 import contracts kept); `make typecheck`: pass (mypy strict, 46 files); `make test`: 63 passed, coverage 99.37% (gate 85%); `make migrate`: pass; `make gen-openapi` + `make check-openapi`: pass; `make audit`: no known vulnerabilities; server started, `/api/v1/health/ready` returned 200
- Deviations: `httpx2` instead of `httpx` (Starlette 1.10 deprecates httpx for TestClient); uvicorn started via `--factory app.main:create_app` (docs/08 updated); shared fixtures in `backend/conftest.py` instead of `backend/tests/conftest.py` (docs/05 updated)
- Follow-ups: none new


### A-0004 | 2026-11-27 | frontend | Scaffold Next.js app and contract sync
- By: agent (Claude Code, claude-opus-5-5) on behalf of the project lead
- Type: feat
- Plan refs: P1-03, D-004 (part of P1-04 pulled forward: contract-sync targets)
- Branch / PR / commits: none (no git; AI-004). Suggested commits: `feat(frontend): scaffold Next.js app`, `ci(contract): add gen-contract and check-contract targets`
- What changed: frontend/ on Next.js 16.4 + React 19 + TS strict + Tailwind v4 (pnpm 12, Node 24). Generated typed client from backend/openapi.json (`pnpm gen:client`, `--check` drift mode), `apiClient`/`serverApiClient`/`unwrap`/`ApiError`, zod-validated env, same-origin `/api` rewrite, security headers + CSP, QueryClient provider, `system-status` feature (live readiness + version), `_template` feature, shared/ui primitives, ESLint boundaries/a11y/strict-TS rules, Vitest + MSW typed fixtures (30 tests). Root `make gen-contract` / `make check-contract`. ADR-0008. Docs 01, 02, 04, 08, 09, 11, root/frontend CLAUDE.md and READMEs updated.
- Files/areas touched: frontend/**, Makefile, docs/01, docs/02, docs/04, docs/08, docs/09, docs/11, docs/adr/0008, CLAUDE.md, README.md, CHANGELOG.md, PLAN.md
- Contract impact: none (consumes existing `health_get_ready`, `health_get_version`; no backend change needed)
- Migration: none
- Verification: `make lint`: pass (backend ruff + 4/4 import contracts, frontend eslint 0 warnings + prettier); `make typecheck`: pass (mypy strict, next typegen + tsc); `make test`: backend 63 passed (99.37%), frontend 30 passed (100% lines, 93.5% branches; gate 80%); `make check-contract`: pass; `pnpm build`: pass (/ static); deliberate violations caught by ESLint (app -> feature internals, shared -> feature, `any`, raw `fetch`); contract drift demo: renaming a backend field failed check-openapi, then check:client, then `tsc` in the UI and MSW mocks, reverted; live run: backend :8000 + `pnpm start` :3000, `/api/v1/health/ready` via proxy 200, security headers present. NOT verified: rendering in a real browser (AI-008).
- Deviations: Next.js 16 instead of "current stable" assumptions in docs (error.tsx props `{error, retry}`, `next typegen`); MSW 3 `onUnhandledFrame`; `vite-tsconfig-paths` replaced by Vite's native `resolve.tsconfigPaths`; system font stack instead of next/font/google (offline builds); design tokens in globals.css `@theme` (Tailwind v4 has no tailwind.config).
- Follow-ups: AI-007, AI-008

### A-0005 | 2026-11-27 | docs | Sync all Markdown files with the implementation
- By: agent (Claude Code, claude-opus-5-5) on behalf of the project lead
- Type: docs
- Plan refs: P1-01..P1-03 (docs), P1-09, P1-10, AI-005
- Branch / PR / commits: none (no git; AI-004). Suggested commit: `docs(docs): sync guides and tracking files with the implementation`
- What changed: Root CLAUDE.md (name, status, repo map incl. tracking files and scripts, ADR summary, accurate command notes), README (status, tracking table), CONTRIBUTING (tracking, check-contract), PR template (plan/entry IDs, tracking and contract checkboxes); docs/02 (UUIDv7, 405/503, error codes, X-Request-ID), 03 (pysqlite BEGIN handling, engine on app.state, `scope="function"` sessions, mixins, fixtures), 05 (core modules, import-linter contracts, exceptions, module checklist), 06 (httpx2, typed MSW, make e2e root vs tests, coverage gates), 07 (required checks = docs/09 names, regenerate on conflict, union merge, .gitignore list), 10 (contract sync + tracking items), 11 (SECRET_KEY, realistic first-run checks), 12 (ADR-0006 helpers, header/CSP status), docs/CLAUDE.md (doc + ADR index); backend/tests CLAUDE.md; WORKFLOW (PROGRESS/SKILLS rows, verify step, honest status of slash commands and check-tracking); SKILLS (status, contract-sync outputs); PLAN (P1-04 note, P1-09 note, new P1-10, change history); PROGRESS (snapshot by hand, labelled as manual; focus, metrics, blockers, first weekly report); agent-prompts (new Prompt 11, which WORKFLOW/PLAN/SKILLS referenced but the pack lacked). `.gitattributes`: `ACTIONS.md merge=union`.
- Files/areas touched: *.md at root, .github/pull_request_template.md, docs/**, backend/CLAUDE.md, tests/CLAUDE.md, .gitattributes
- Contract impact: none
- Migration: none
- Verification: stale-term scan over all *.md (ULID, structlog, node:22, httpx, SQLAlchemy 2.0, tailwind.config, `<Project Name>`): only intentional mentions remain (ADR-0003/0007 history, ACTIONS log); `make lint` (includes frontend prettier check): see session summary; every command named in the updated docs exists in the Makefiles/package.json (checked with `make help` and package scripts)
- Not changed on purpose: docs/00 (needs product input, AI-001); accepted ADRs 0001-0005 (never rewritten); frontend/AGENTS.md (regenerated by Next.js); ACTIONS log entries A-0001..A-0004 (append-only)
- Follow-ups: AI-009; P1-10 needs plan-owner approval

### A-0006 | 2026-11-27 | backend | ExpenseFlow architecture and first-cut backend domain; ARD adopted
- By: agent (Claude Code, claude-opus-5-5) on behalf of the project lead
- Type: feat
- Plan refs: P2-01..P2-09, Q-01, AI-001
- Branch / PR / commits: none (no git; AI-004)
- What changed: docs/00 filled from UseCase.docx; docs/13 (containers, state machine, policy-as-config, bypass review); ADR-0009/0010; root CLAUDE.md business rules. Backend: policy engine written tests-first (35 rule tests), modules org, auth (login/refresh/logout/me, cookie JWT + CSRF, rate limit), audit (append-only, DB triggers verified), policy (versions), receipts (magic-byte check, 5 MB bounded read, SHA-256 storage, sandboxed serving), claims (lifecycle, steps, delegation, visibility), approvals (decisions, bulk, queue, sample audit), payouts (batch, CSV with formula-injection guard, paid), reports (dashboard); migration 5f26b26424cd (reviewed by hand). Mid-session the ARD arrived; adopted as the contract (ADR-0011, ADR-0009/0010 superseded) and every gap listed in docs/14.
- Files/areas touched: docs/00, docs/13, docs/14, docs/adr/0009-0011, docs/CLAUDE.md, CLAUDE.md, PLAN.md, backend/app/core (auth, clock, config, security), backend/app/modules/*, backend/app/seeds/policy_v1.json, backend/app/migrations, backend/conftest.py, backend/pyproject.toml (+python-multipart, 13 import contracts)
- Contract impact: additive in code, but NOT yet regenerated (openapi.json / TS client not updated on purpose: the API shape changes again for the ARD)
- Migration: 5f26b26424cd (will be replaced/extended for the ARD schema before it reaches main)
- Verification: policy tests 35 passed; `make lint` pass (ruff + 13/13 import contracts kept); `make typecheck` pass (mypy strict, 115 files); `make test` 98 passed but FAILS the coverage gate (63.96% < 85%) because the domain modules have no integration tests yet; migration upgrade/downgrade round trip pass; audit triggers block UPDATE/DELETE (checked with sqlite3)
- Follow-ups: P2-00 / Q-03 (ARD conflicts), AI-010, AI-011

### A-0007 | 2026-11-27 | backend | Backend re-aligned to the ARD: claims, approvals, payouts, reports, seed
- By: agent (Claude Code, claude-opus-5-5) on behalf of a team member
- Type: feat
- Plan refs: P2-00, P2-03..P2-10, AI-010, Q-03, Q-04
- Branch / PR / commits: branch `feat/P2-05-ard-backend-domain` (local, not committed or pushed)
- What changed: The pulled `main` (58e59e1) had the ARD schema, models and engine but no claims/approvals/payouts/reports services or routers, so `app.main` did not import and lint/mypy failed (21/23 errors). Added `claims/{service,chain,router,deps}.py` (lifecycle, submit/resubmit/withdraw, policy-preview, timeline, comments, receipt download with claim-based authorisation, chain with frozen levels, escalation, separation of duties, delegation, sample audit, bulk approve, review queue, reassign), `approvals/{service,router,deps}.py` (facade), `payouts/{schemas,repository,service,router,deps}.py` (maker-checker, ARD CSV, SHA-256, cancel), `reports/{schemas,service,router,deps}.py` (role-scoped dashboard), `/healthz` + `/readyz` (G5), `app/seeds/generate.py` + `seed_manifest.json` + `make seed`. Fixed stale code: offset pagination and lowercase error codes in `_template`/tests (G2/G4), `conftest.py` seeding call and roles, mypy errors in the claims repository and policy schemas, `policy.engine.evaluate` split for complexity. Added `tzdata` (Asia/Kolkata on Windows and slim images). Rules the ARD leaves open are recorded in docs/14 E. Deleted the agent's own duplicate scaffold `expenseflow/` and draft `docs/architecture/erd.md` (both untracked; the ARD and `backend/` supersede them).
- Files/areas touched: backend/app/modules/{claims,approvals,payouts,reports,health,_template,policy,audit,auth,org,receipts}, backend/app/core/{auth,middleware}.py, backend/app/main.py, backend/app/seeds, backend/conftest.py, backend/tests, backend/pyproject.toml, backend/uv.lock, backend/Makefile, backend/openapi.json, Makefile, CLAUDE.md, backend/CLAUDE.md, docs/01, 02, 06, 08, 11, 14, PLAN.md. `frontend/` not touched.
- Contract impact: additive and breaking-vs-committed-spec (the committed spec still had pre-ARD shapes): 53 paths now; needs label `contract-change`; frontend client NOT regenerated (AI-012)
- Migration: none (uses 0f946151ac98; single head)
- Dependencies: + `tzdata` (runtime): Python's zoneinfo has no timezone database on Windows or slim images, and the ARD's IST day/weekend rules need Asia/Kolkata
- Verification (run in backend/): `ruff check .`: pass; `ruff format --check .`: pass; `lint-imports`: 13 kept, 0 broken; `mypy`: no issues in 122 files; `pytest --cov`: 168 passed, coverage 86.97% (gate 85%); `python -m scripts.export_openapi --check`: up to date; `alembic heads`: one head; `pip-audit --skip-editable`: no known vulnerabilities; full seed on a scratch DB: 3,016 claims (2,064 PAID, 616 APPROVED, 275 REJECTED, 36 SENT_BACK, 25 pending), 9 batches, 383/383 planted cases detected, audit chain valid over 22,325 events, dashboard summary 166 ms. NOT run: `make` targets themselves (GNU make is not installed on this machine; the same commands were run with `uv run`), `make check-contract` (fails by design until AI-012), frontend checks, e2e (P1-05).
- Follow-ups: AI-012, AI-013, AI-014, AI-015 (PLAN Q-04); P3-08 for `/metrics` and the nightly audit-chain job

### A-0008 | 2026-11-27 | backend | requirements.txt for pip users
- By: agent (Claude Code, claude-opus-5-5) on behalf of a team member
- Type: chore
- Plan refs: P2-10 (demo setup)
- Branch / PR / commits: branch `feat/P2-05-ard-backend-domain` (local, not committed)
- What changed: `backend/requirements.txt` (runtime) and `backend/requirements-dev.txt` (runtime + dev) exported from `uv.lock`; `make requirements` target; plain venv + pip steps in docs/11; backend/CLAUDE.md command list.
- Contract impact: none
- Migration: none
- Verification: fresh Python 3.12 venv, `pip install -r requirements-dev.txt`: pass; `alembic upgrade head` on an empty DB: pass; in-process `/readyz` 200 with database ok, `/docs` 200, `/api/v1/claims` 401 unauthenticated; `pytest tests/test_app.py` in that venv: 6 passed
- Follow-ups: none

### A-0009 | 2026-11-27 | backend | Seed applies migrations itself
- By: agent (Claude Code, claude-opus-5-5) on behalf of a team member
- Type: fix
- Plan refs: P2-10
- Branch / PR / commits: branch `feat/P2-05-ard-backend-domain` (local, not committed)
- What changed: `python -m app.seeds.generate` failed with `no such table: users` on a database that had not been migrated (reported by a team member following the onboarding steps). The seed now runs `alembic upgrade head` first; docs/11 corrected.
- Contract impact: none
- Migration: none
- Verification: `migrate()` twice on a fresh SQLite file creates the tables and is idempotent; `pytest tests/test_seed.py`: 1 passed; `mypy`: no issues
- Follow-ups: none

### A-0010 | 2026-11-27 | backend | Self-registration API
- By: agent (Claude Code, claude-opus-5-5) on behalf of a team member
- Type: feat
- Plan refs: P2-02 (auth), docs/14 E10
- Branch / PR / commits: branch `feat/P2-05-ard-backend-domain` (local, not committed)
- What changed: `POST /api/v1/auth/register` (auth router/service, `org.service.self_register`): inactive EMPLOYEE, no role input, enumeration-safe 202, per-client rate limit shared with sign-in, audited `user.registered`; setting `SELF_REGISTRATION_ENABLED` (+ .env.example); `GET /admin/users` gains `pending=true` and matches email (admin only). Docs 02, 08, 14 updated.
- Contract impact: additive (`auth_register`; `pending` query param); openapi.json regenerated; frontend client still pending (AI-012)
- Migration: none
- Verification: `pytest app/modules/auth app/modules/org`: 9 passed; full `pytest --cov`: 177 passed, coverage 89.99%; `ruff check`, `ruff format --check`, `lint-imports` (13 kept), `mypy` (123 files), `export_openapi --check`: pass
- Follow-ups: none new

### A-0011 | 2026-11-27 | tests | Playwright + TypeScript pack: BDD features, specs, Allure, Winston (3 logs)
- By: agent (Claude Code, claude-sonnet-5-5) on behalf of a team member
- Type: test
- Plan refs: P1-05 (tests scaffold; the team chose TypeScript instead of the Python plan)
- Branch / PR / commits: branch `Testing` (local, not committed)
- What changed: Rebuilt `tests/` against the real contract (`backend/openapi.json`) and the real React/Ant Design UI. API services, page objects (roles, labels, text; the UI has no test ids), data factories, step definitions. 100 Gherkin scenarios (`features/api|ui|mobile`, run through `playwright-bdd`) and 119 spec tests (`specs/*`) share fixtures. Winston writes `logs/app-<date>.log` (daily), `logs/execution.log` (latest run only, reset in `global-setup.ts`) and `logs/error.log` (all failures). Allure report with epic/feature/severity/traceability and a per-test log attachment. The pack provisions its own employees and managers through the head's admin API (the seed does not link its demo employee to its demo manager). `tests/CLAUDE.md`, README and `docs/TEST_PLAN.md` rewritten.
- Files/areas touched: tests/ only (+ ACTIONS.md). `frontend/` and `backend/` not changed.
- Contract impact: none
- Dependencies (tests/): + `playwright-bdd` (compile Gherkin features to Playwright specs so one runner executes features and specs), + `winston-daily-rotate-file` (one app log per day)
- Verification (stack: backend on :8000 with a scratch seeded DB, CRA frontend on :3000; password via EF_DEMO_PASSWORD): `npx tsc --noEmit`: pass; `npm test` (219 tests: specs + features): 217 passed, 2 failed; `npm run allure:generate`: report written; the 3 log files written and error.log holds only the failures. Both failures are finding F-1: two simultaneous approvals of one step return 500 (`sqlite3.OperationalError: database is locked`) instead of 409 (ARD 7 / C12). NOT run: Firefox/WebKit, staging/qa environments, `workers` > 1.
- Follow-ups: AI-new: backend to map the SQLite lock error to 409 `CLAIM_VERSION_CONFLICT` (F-1); frontend to add accessible names / test ids to Ant Design selects (F-2); `/metrics` test once P3-08 lands; extend UI suites as the "coming soon" screens ship

### A-0012 | 2026-11-27 | docs | Operations runbook
- By: agent (Claude Code, claude-sonnet-5-5) on behalf of a team member
- Type: docs
- Plan refs: P3-08 (runbook part), P4-03 (restore drill procedure documented, drill not run)
- Branch / PR / commits: branch `Testing` (local, not committed)
- What changed: new `docs/15-runbook.md` (config, start/stop, health checks, logs, backup/restore, routine ops, audit-chain check, troubleshooting, incident steps, known gaps); index row in `docs/CLAUDE.md`.
- Contract impact: none
- Migration: none
- Verification: content derived from reading Makefiles, `config.py`, `db.py`, `openapi.json` paths, auth lockout code and docs/03, 08, 11. No command in the runbook was executed (backup/restore and audit-chain snippets are untested).
- Follow-ups: run and time the restore drill (P4-03); add Docker/compose, `/metrics`, scheduled backup and audit verification (then update the runbook); define RPO/RTO. Note: CLAUDE.md and docs/04 still say Next.js but `frontend/` is react-scripts (CRA).

### A-0013 | 2026-11-27 | docs | Close-out audit and update of all tracking and status docs
- By: agent (Claude Code, claude-sonnet-5-5) on behalf of a team member
- Type: docs
- Plan refs: all phases (PLAN statuses reconciled), P4-*
- Branch / PR / commits: branch `Testing` (local, not committed)
- What changed: PLAN.md (task statuses, phase and milestone status, D-005, change history); PROGRESS.md (snapshot, focus, milestones, metrics, blockers, weekly report); ACTIONS.md open items (AI-004, 007, 008, 011, 012 closed; AI-016..AI-022 added); ADR-0012 (as-built frontend and test stack) superseding ADR-0004, 0005, 0008; README.md, CLAUDE.md, CHANGELOG.md, docs/CLAUDE.md, docs/01, docs/15 aligned to the code.
- Contract impact: none
- Migration: none
- Verification (run in backend/): `uv run pytest -q --cov`: 177 passed, coverage 89.99% (gate 85%); `uv run ruff check .`: pass; `uv run mypy`: no issues in 123 files; `uv run python -m scripts.export_openapi --check`: up to date. Frontend: `npm run lint` FAILED (no ESLint 9 config), `npm test` and `npm run build` could not run (`react-scripts` missing from the local node_modules); not fixed, logged as AI-017. Tests pack: not re-run in this session; the 217/219 result is from A-0011. `make lint-imports`, `pip-audit`, `npm audit`, docker, CI: not run / do not exist.
- Follow-ups: AI-016 to AI-022

### A-0014 | 2026-11-27 | docs | Runbook refreshed with the close-out state
- By: agent (Claude Code, claude-sonnet-5-5) on behalf of a team member
- Type: docs
- Plan refs: P3-08 (runbook), P4-03
- Branch / PR / commits: branch `Testing` (local, not committed)
- What changed: `docs/15-runbook.md`: added section 0 (release status), section 8 (running the test pack, known 2 failures), renumbered later sections, release step gated on AI-020..AI-022, known gaps extended (placeholder screens, frontend tooling, Makefile targets). Also removed stack opinions from ADR-0012, PLAN R-04 and PROGRESS at the user's request (the stack is not up for change).
- Contract impact: none
- Migration: none
- Verification: documentation only; commands in the runbook were taken from `tests/README.md`, the Makefiles and config, and were not executed in this session.
- Follow-ups: AI-016..AI-022 unchanged

### A-0012 | 2026-11-30 | tests | Test case catalogue automated; execution status written to ExpenseFlow_Test_Cases.xlsx
- By: agent (Claude Code, claude-sonnet-5-5) on behalf of a team member
- Type: test
- Plan refs: P1-05
- Branch / PR / commits: branch `Testing` (local, not committed)
- What changed: Automated the catalogue in UseCaseDocuments/ExpenseFlow_Test_Cases.xlsx (323 cases): 271 cases have a Playwright test whose title starts with the case id (specs/catalogue, specs/ui/catalogue-*, specs/cross-browser). Added helpers (ConfigAdmin with guaranteed restore, seeded employee/manager pair for payout, temp users, paged inbox/queue/sample lists), a persisted unique-date counter, global-setup provisioning of QA users, sign-in rate-limit handling, five browser profiles, and scripts/update_test_cases.py which writes Test Status and Actual Results into the workbook. Database-level cases (hash format, audit triggers, hash chain, state-machine trigger) were run by script on a COPY of the scratch DB; results and not-automated reasons are in tests/docs/catalogue-manual.json. tests/ docs updated (README, CLAUDE.md, TEST_PLAN section 9).
- Files/areas touched: tests/ and UseCaseDocuments/ExpenseFlow_Test_Cases.xlsx (columns I and J only). frontend/ and backend/ not changed.
- Contract impact: none
- Dependencies (tests/): + `@axe-core/playwright` (accessibility scan, TC-UI-014). Python `openpyxl` is needed only to run update_test_cases.py.
- Verification: full run `npm test` against the scratch DB (backend :8000, CRA frontend :3000): 503 tests, 453 passed, 50 failed (47 catalogue tests, AP-10 and its feature twin = known concurrency 500, one unexplained intermittent older UI test). Workbook result: 243 Pass, 45 Fail, 10 Blocked, 25 Not Run. `npx tsc --noEmit`: pass. Backend unit evidence: `pytest app/modules/payouts tests/test_db.py`: 27 passed. alembic upgrade/downgrade/upgrade on an empty DB: pass. NOT run: PostgreSQL, Docker, CI pipeline gates, make targets, fault-injection cases, manual visual/device cases.
- Found and fixed in the pack during this session: the config-restore helper silently failed (left auto-approve limit at 2,000 and sample rate 100%; restored and verified 5,000 / 10%); test dates collided after worker restarts; the approval inbox shows only 100 items, so inbox tests clear old QA items first.
- Follow-ups: backend: map SQLite lock errors to 409 (APR-022/023, PAY-004, SEC-013, CLM-029), store Idempotency-Key (AI-013), revoke/rotate tokens on logout and refresh, read role per request, register the audit router, add security headers; frontend: autosave, inline validation, filter state in URL, review_duration telemetry, accessibility fixes; QA: investigate the intermittent `UI-02 auditor` failure and the TC-UI-019 timeouts on a DB at seed volume.

### A-0013 | 2026-12-04 | infra | Docker deployment: backend and frontend images, compose, demo seed on first start
- By: agent (Claude Code, claude-sonnet-5-5) on behalf of a team member
- Type: feat
- Plan refs: P1-06
- Branch / PR / commits: branch `Testing` (local, not committed)
- What changed: Added `docker-compose.yml`, `backend/Dockerfile` (python:3.12-slim, non-root, named volume for the SQLite DB and receipts, entrypoint applies migrations and seeds once), `frontend/Dockerfile` (node:24 build, nginx:1.27 serves the build and proxies `/api`, `/healthz`, `/readyz`), `.dockerignore` files, `.env.example`. Docs updated: runbook (section 3 and known gaps), onboarding note, root CLAUDE.md.
- Files/areas touched: docker-compose.yml, .env.example, backend/{Dockerfile,docker-entrypoint.sh,.dockerignore}, frontend/{Dockerfile,nginx.conf,.dockerignore}, docs/15-runbook.md, docs/11-onboarding.md, CLAUDE.md. No application code changed.
- Contract impact: none
- Dependencies: none added (base images python:3.12-slim, node:24-alpine, nginx:1.27-alpine).
- Verification: `docker compose build` ok; `docker compose up -d --wait`: backend and frontend healthy (first start seeded 3,000 claims, 4 minutes); page, SPA route, /healthz, /readyz, /api/v1/version return 200 on :3000; head login sets cookies through nginx and /me, claims (3,016) and dashboard answer; `docker compose restart backend`: no reseed, data intact. NOT run: the Playwright pack against the containers, `make up` itself (GNU make not installed), TLS, backups.
- Follow-ups: CI image build (P1-07), `docker compose --profile e2e` stack for the test pack (AI-018), TLS and a real SECRET_KEY store for any shared environment.
