# agora4.xyz

Agora (Agora4, part of Agora Group Limited) is a crypto, fintech and HFT recruitment consultancy. This site does two jobs: it builds credibility with hiring companies, and it captures candidates. It also contains the private staff workspace (`/staff`) that the team uses to run clients, jobs and applications.

## Primary metrics

Optimise for these, in this order of importance. Time on site and pageviews are **not** goals.

1. **Candidate sign-ups** (`candidate_signup_completed`). There's no sign-up flow yet. See fix #1 in `docs/audit/2026-12-baseline.md`.
2. **Company enquiries** (`company_enquiry_submitted`, the form on `/for-employers`).
3. **Job applications per job view** (`job_application_submitted` / `job_viewed`).
4. **Organic search clicks** (Google Search Console).

## Ground rules (every change, every agent)

- **Propose → PR → Fin merges.** Work on a new branch from `main` and open a PR. **Never merge, never deploy to production, never push to `main`.**
- **Never touch or rebase the staff-workspace branches** (`integration/staff-workspace`, `feat/staff-*`, `fix/staff-*` and similar) or anyone else's branch.
- **No visual redesign or brand changes.** A rebrand (new logo and brand guidelines) is in progress. Copy, layout and visual changes go in an audit or PR description as recommendations unless Fin has approved them for that task.
- **No Supabase schema migrations and no production data writes** without asking Fin first. There is a single production Supabase project.
- **No secrets in the repo.** Use environment variables, and list every new one (names only) in the PR description and `.env.example`.
- **No PII to PostHog:** no emails, names, CV contents or free-text form fields. IDs, enums and booleans only (see "Analytics" below).
- If a task doesn't fit the codebase, stop and say so rather than forcing it.
- At low traffic, don't run or recommend A/B tests. Ship clear improvements and watch the metric.

## Stack

- **Next.js 16** App Router (webpack build), React 18, Tailwind 4, framer-motion, Three.js/OGL WebGL backgrounds. Node 22 only (`.nvmrc`).
- **Hosting:** Vercel. Vercel Web Analytics and Speed Insights are also installed.
- **Data:** Supabase Postgres, accessed server-side with `pg` through narrow login roles. The public site uses `INTAKE_DATABASE_URL` (role `app_intake`), and the staff workspace uses `STAFF_DATABASE_URL`. Business logic lives in SQL functions under `supabase/migrations` (e.g. `app.list_public_jobs_v1()` for the job board).
- **Auth:** next-auth with Google, for staff only. Candidates and companies never sign in.
- **Email:** Resend (company enquiry form).
- **Analytics:** PostHog (cookieless, proxied through `/ingest`).

Key files:

| Area | Files |
|---|---|
| Public job data | `src/lib/public-jobs.server.js`, `src/lib/public-jobs.js` (mapping), `src/data/jobs.js` (non-production fallback) |
| Job URLs | `src/lib/job-paths.js` (`/jobs/<title>-<location>-<12-hex id suffix>`) |
| Job pages | `src/app/jobs/page.jsx` + `jobs-board.jsx`, `src/app/jobs/[slug]/` |
| Applications | `src/components/common/SignalSubmissionModal.tsx` → `src/app/api/submit-signal/route.ts` |
| Company enquiries | `src/app/for-employers/company-enquiry-form.jsx` → `src/app/api/company-enquiry/route.ts` |
| SEO | `src/lib/seo.js` (metadata, Organization and JobPosting JSON-LD), `src/app/robots.js`, `src/app/sitemap.js` |
| Analytics | `src/instrumentation-client.js` (init), `src/lib/analytics-events.js` (event contract), `src/lib/analytics.js` (`track()`) |
| Audits | `docs/audit/` (dated reports and the ranked fix list) |

## Running locally

```bash
nvm use               # Node 22
npm ci
cp .env.example .env.local   # fill in what you need; everything is optional for the public site
npm run dev           # http://127.0.0.1:3000
```

- With no `INTAKE_DATABASE_URL`, the job board serves the static fallback in `src/data/jobs.js`. That only happens outside production. A production build without the DB shows "listings unavailable".
- For realistic jobs locally without Supabase, load `tests/fixtures/public-jobs-ci.sql` into any throwaway Postgres and point `INTAKE_DATABASE_URL` at it. That's what Lighthouse CI does.
- Analytics stays off unless `NEXT_PUBLIC_POSTHOG_KEY` is set.
- Full local Supabase: `npm run local:start` (needs Docker). See `AGENTS.md` for the database test suites.

## Checks

```bash
npm run lint          # warnings are pre-existing; errors fail CI
npm run typecheck
npm test              # unit tests (tests/unit)
npm run build
npm run test:e2e      # Playwright (tests/e2e), needs Chromium
```

CI (`.github/workflows/ci.yml`) runs lint, typecheck, unit tests, build and browser tests. `.github/workflows/lighthouse.yml` runs Lighthouse CI (mobile, budgets in `lighthouserc.cjs`) and a broken-link crawl on every PR. If a change lowers a score below its budget, fix the regression. Don't lower the budget without Fin agreeing.

@AGENTS.md

## Analytics (PostHog)

- Initialised in `src/instrumentation-client.js`: `persistence: 'memory'` (no cookies), `person_profiles: 'identified_only'`, autocapture, pageview/pageleave, heatmaps, session recording with all inputs masked. Mark any other sensitive element with `data-ph-mask`. Nothing is captured on `/staff`.
- **Send custom events only with `track(event, props)` from `@/lib/analytics`.** Every event and property must be declared in `src/lib/analytics-events.js`. Undeclared events are dropped, and so are undeclared or wrongly typed properties.
- **Naming:** `snake_case`, `object_action` in the past tense (`job_viewed`, `company_enquiry_submitted`). Properties are `snake_case` too. Values are IDs (lowercase slug), enums, booleans or a clean path (`source_page`, no query string).
- **Completion events** (`*_completed`, `*_submitted`) fire only after the server confirms success, never on button click.
- To add an event: declare it in the contract, add a unit test in `tests/unit/analytics-events.test.js`, call `track()`, and list it in the PR's "how to verify" section.

Current events: `candidate_signup_started`, `candidate_signup_completed` (declared, not wired), `company_enquiry_started`, `company_enquiry_submitted`, `job_viewed` (`view_type: page | modal`), `job_apply_clicked`, `job_application_submitted`, `cta_clicked`, `outbound_contact_clicked`.

## SEO conventions

- Every public page exports metadata via `pageMetadata({ title, description, path })` from `src/lib/seo.js`, which gives the title, description, canonical, OG and Twitter tags.
- Job pages are server-rendered and dynamic. A job that closes must stop advertising immediately: no JobPosting markup, and its URL redirects to `/jobs` (still listed but closed) or returns 404 (unlisted). Never leave an expired job marked as live.
- JobPosting `hiringOrganization` is `confidential` for stealth clients (Google's rule for agencies with anonymous employers). Don't put client names into markup for stealth jobs.
- New public routes go in `src/app/sitemap.js`. Private routes go in the `disallow` list in `src/app/robots.js`.

## Agent workflow

Agents live in `.claude/agents/`, and the weekly loop is `.claude/commands/weekly-review.md`.

1. **`seo-auditor`** checks production or a preview URL and writes a dated report to `docs/audit/` with a ranked fix list.
2. **`analyst`** reads PostHog and Search Console and writes 3 to 5 evidence-backed hypotheses. It says when the data is too thin.
3. **`builder`** implements one fix or hypothesis per branch and PR, with before/after notes and the metric to watch.
4. **Fin reviews and merges.** Nothing ships without Fin.
