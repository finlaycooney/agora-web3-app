# agora4.xyz baseline audit, December 2026

Written alongside the `feat/measurement-seo` PR. It records where the site stood before that PR, what the PR changed, and a ranked list of the next fixes. Each fix is written so a builder agent can pick it up on its own.

**Primary metrics:** candidate sign-ups, company enquiries, job applications per job view, and organic search clicks. Time on site is not a target.

## 1. How this was measured

- Lighthouse 13.6 (mobile emulation, simulated throttling) against local production builds of `main` (a782731) and this branch, run in the same container. The public job listing was served by a synthetic fixture (`tests/fixtures/public-jobs-ci.sql`) with the same shape as `app.list_public_jobs_v1()`.
- The build container has no GPU. The home page and `/jobs` run WebGL backgrounds (`Beams`, `FaultyTerminal`), which fall back to software rendering, so **Total Blocking Time there is massively inflated** (60 to 160 s). Treat those two performance scores as a lower bound and a regression tripwire, not as what phones see. Re-measure on real hardware with PageSpeed Insights after deploy.
- Production (agora4.xyz) wasn't reachable from the build environment. Every number here comes from local builds.

## 2. Lighthouse scores (mobile)

Order: Performance / Accessibility / Best practices / SEO.

| Page | Before (main) | After (this PR) | Notes |
|---|---|---|---|
| Home `/` | 58 / 85 / 96 / 100 | 53–58 / **94** / 96 / 100 | Performance range across runs; WebGL TBT dominates |
| Jobs list `/jobs` | 62 / 88 / 96 / 100 | 45–62 / **100** / 96 / 100 | Cards are now server-rendered, so LCP can be a card instead of the heading |
| Job page `/jobs/[slug]` | did not exist | 76 / 100 / 96 / 100 | New |
| Company enquiry `/for-employers` | 84 / 90 / 96 / 100 | 80 / **100** / 96 / 100 | Enquiry form added |
| Candidate sign-up | does not exist | does not exist | See fix #1 |

Best practices is 96 locally because the Vercel Analytics scripts and the favicon return 404 outside Vercel. Lighthouse's SEO category only checks basics (title, meta description, crawlable links, robots), so it scored 100 even before this PR, when crawlers couldn't see a single job. The SEO status in section 3 is the real picture.

**Lighthouse CI budgets** (`lighthouserc.cjs`, enforced on every PR):

| Page | Performance | Accessibility | Best practices | SEO | CLS |
|---|---|---|---|---|---|
| `/` | ≥ 0.40 | ≥ 0.90 | ≥ 0.90 | ≥ 0.95 | ≤ 0.1 |
| `/jobs` | ≥ 0.35 | ≥ 0.95 | ≥ 0.90 | ≥ 0.95 | ≤ 0.1 |
| `/jobs/[slug]` | ≥ 0.65 | ≥ 0.95 | ≥ 0.90 | ≥ 0.95 | ≤ 0.1 |
| `/for-employers` | ≥ 0.70 | ≥ 0.95 | ≥ 0.90 | ≥ 0.95 | ≤ 0.1 |

Raise the home and `/jobs` performance floors once fix #4 lands.

## 3. Technical SEO status

| Item | Before | After |
|---|---|---|
| Per-page `<title>` and meta description | One site-wide title ("High-Fidelity Talent Infrastructure") | Unique per page (home, jobs, each job, employers) |
| Canonical URLs | None | On every public page |
| Open Graph / Twitter cards | None | On every public page (logo as the image for now) |
| `robots.txt` | 404 | Allows the site, disallows `/staff`, `/api/`, `/ingest/`, links the sitemap |
| `sitemap.xml` | 404 | Generated per request: home, jobs, employers and every open job |
| Organization JSON-LD | None | On the home page (name, URL, logo, X and LinkedIn) |
| Job listings visible to crawlers | **No.** Cards rendered only after JavaScript mounted | Yes, cards are in the server HTML with links to job pages |
| Individual job URLs | None (details in a modal) | `/jobs/<title>-<location>-<id>`, server-rendered |
| JobPosting JSON-LD | None | On every open job that can be marked up validly (see below) |
| Closed jobs | n/a | No structured data. Listed-but-closed jobs redirect (307) to `/jobs`, unlisted ones return 404 |
| Search Console verification | None | Meta tag from `GOOGLE_SITE_VERIFICATION` |
| `/staff` indexing | Indexable | `noindex` meta tag and disallowed in robots.txt |

**JobPosting choices**
- `hiringOrganization`: Google's guidelines say that when "a staffing agency [is hiring] on behalf of an anonymous employer", the agency should use `confidential` as `hiringOrganization.name`. Stealth clients are published that way. A client that has chosen to be named on the job board is named in the markup too, consistent with the visible page.
- `validThrough` is omitted. The database stores no closing date, and Google says to leave it out when the expiry is unknown. Instead, a job drops its markup and page the moment it closes.
- `baseSalary` is included when the job has a currency, a pay period and at least one amount.
- `directApply: true`: the application form is on the job page and needs no login.

**Remaining SEO issues**
1. **Fully remote jobs whose only region is broad** (Worldwide, EMEA, APAC, LATAM, Europe and so on) **get no JobPosting markup.** Google requires at least one eligible country for `TELECOMMUTE` jobs. These pages are still indexed as normal pages. See fix #6.
2. A job whose description doesn't say "100% remote" may be marked `TELECOMMUTE` against Google's guidance. Staff should write it into remote job descriptions.
3. Google recommends the Indexing API for job URLs. It isn't set up yet. Sitemap and recrawl will work, just more slowly.
4. Expired job pages return 404 rather than 410. App Router pages can't send 410, and Google treats the two the same for job removal.
5. No `favicon.ico`, and the OG image is the logo. Both should come with the rebrand.
6. `/for-employers` has no inbound links, so crawlers only find it through the sitemap. See fix #2.
7. The blog lives on medium.com, so content authority accrues to Medium, not agora4.xyz. See fix #9.

## 4. Conversion UX review

### Candidate journey: home → jobs → apply
- **No candidate sign-up exists.** The only way to register interest is to apply to a specific open job. Strong candidates with no matching role today have nowhere to go, which is the biggest leak for metric 1.
- The hero has two CTAs, but **"ACCESS_TALENT" is a dead "coming soon" button** in the most prominent spot on the page. It says coming soon on hover, which is invisible on touch devices.
- The jobs board is clear, but cards show raw salary strings like `150000.00 – 200000.00 GBP/year` (see the job page screenshot in the PR). That reads as unfinished.
- The application modal asks for name, email, professional URL, a technical achievement (free text) and a **mandatory CV upload**. That's reasonable for a specialist agency, but a required CV upload on mobile is a known drop-off point. The new `job_apply_clicked` → `job_application_submitted` funnel will show how big it is.
- After applying, the success state shows a reference number but no next step, such as when to expect a reply or "browse other roles".
- The terminal/hacker copy (`SUBMIT_SIGNAL`, `HANDSHAKE_COMPLETE`, `[ OPEN_POSITIONS ]`) is on-brand but can obscure what buttons do, especially for quant and HFT candidates who aren't crypto-native. Worth testing in the rebrand.

### Company journey: home → contact
- Before this PR there was no enquiry form. The only company path was a Telegram link in the "Handshake" section, about 80% of the way down the home page.
- `/for-employers` (now with the enquiry form) is **not linked from anywhere**. The nav's "ACCESS_TALENT" item is a disabled "coming soon" link.
- The `/for-employers` hero background points at `/background-for-employers.webp`, which doesn't exist (the file is `for-employers-background.webp`), so the hero shows a flat colour. Its "why partner" image `/why-partner-with-us.webp` is also missing and renders broken.
- `/for-employers` copy still says "Web3 talent" only. The positioning now includes fintech and HFT.

### Mobile
- **The header doesn't fit on phones.** At 390 px the nav runs off-screen (VIEW_JOBS and BLOG are cut off), the logo is pushed out, and the hamburger button does nothing.
- The home page is about 11,700 px tall on an iPhone 13, about 17 screens. The CTAs after the hero are spread out, with long WebGL sections in between.
- The WebGL backgrounds keep the main thread busy on low-end phones, which delays taps.

### Trust signals
- **Present:** a client logo marquee (Backpack, Helius, Jupiter, Orca and others), stats in "The Handshake" ("150+ placed", "$2B+ network value"), FAQs and research links.
- **Missing or weak:** the logos are greyed out with alt text "Partner 0", "Partner 1" and so on (no names for screen readers or crawlers). There are no testimonials (the component exists but isn't rendered), no case studies and no named team. The stats have no source or context. The footer still says © 2025.

## 5. Content and SEO opportunities (crypto, fintech and HFT recruitment)

**Target queries.** Search volumes are unverified, so confirm in Search Console after 4 to 6 weeks of data.
- Role + sector: "rust engineer crypto jobs", "solidity developer jobs remote", "quant researcher crypto", "HFT software engineer jobs London", "low latency C++ developer jobs", "crypto business development jobs", "DeFi protocol engineer jobs".
- Hiring intent (company side): "crypto recruitment agency", "web3 recruiter", "blockchain recruitment agency UK", "HFT recruitment", "quant recruitment agency", "hire solidity developers".
- Salary and market: "crypto engineer salary 2026", "quant researcher salary crypto", "web3 developer salary UK/US/remote".

**Insights topics.** Publish these on agora4.xyz, not only on Medium.
1. A salary guide for crypto, fintech and HFT roles (yearly, by role, seniority and region). Built from Agora's own placement data, it's the strongest link-earning asset available.
2. "How to hire a protocol engineer": a guide for founders, which supports company enquiries.
3. A quarterly hiring market report (the "H1 2025 fundraising" piece, refreshed and on-site).
4. Moving from TradFi or HFT to crypto: what transfers and what doesn't. This targets quant and HFT candidates.
5. Role explainers: what an MEV engineer, a market-making quant or a DeFi risk analyst actually does.

## 6. Ranked fix list

Ranked by impact on the primary metrics × effort (S under ½ day, M 1–2 days, L over 2 days). Every task follows the repo's ground rules in `CLAUDE.md`: its own branch and PR, no merge or deploy, no brand or visual redesign without Fin's sign-off, no schema migrations or production data writes without asking, and no PII to PostHog.

| # | Task | Metric | Impact | Effort | Needs Fin |
|---|---|---|---|---|---|
| 1 | Candidate sign-up ("join the talent network") | Sign-ups | High | L | Yes: schema + design |
| 2 | Link /for-employers and replace dead ACCESS_TALENT CTAs | Enquiries | High | S | Yes: copy/layout |
| 3 | Fix the mobile header | All | High | M | Yes: layout |
| 4 | Pause WebGL backgrounds on low-power and reduced-motion devices | All, perf | Med–High | M | No |
| 5 | Format salaries properly | Applications/view | Medium | S | No |
| 6 | Countries for remote regions, so JobPosting covers remote roles | Organic clicks | Medium | S–M | Yes: staff UI/data |
| 7 | Fix the two missing images on /for-employers | Enquiries | Medium | S | Yes: visual |
| 8 | Name the client logos (alt text) | Trust, SEO | Low–Med | S | No |
| 9 | On-site insights section, starting with the salary guide | Organic clicks | High (slow) | L | Yes: content |
| 10 | Post-application next steps | Applications | Low–Med | S | Yes: copy |
| 11 | Real job categories in the schema | Analysis quality | Medium | M | Yes: migration |
| 12 | Google Indexing API for job URLs | Organic clicks | Low–Med | M | Yes: GCP key |
| 13 | Favicon and OG image | CTR from search/social | Low–Med | S | Yes: rebrand asset |

### 1. Candidate sign-up flow
**Goal:** give candidates without a matching open role a way to register, and measure it as `candidate_signup_started` / `candidate_signup_completed`.
**Do:** propose (don't build) a data design first. This needs a Supabase migration for a candidate-interest record, and Fin must approve it. Then build a short form (name, email, professional URL, optional CV, role interests) reachable from the hero and the jobs board, reusing the CV validation in `src/lib/application-file.js` and the rate limit in `src/lib/rate-limit.js`. Fire `candidate_signup_started` on first field focus and `candidate_signup_completed` (`method: 'email'`, `cv_uploaded`) only after the API confirms the write. Both events are already in `src/lib/analytics-events.js`.
**Done when:** the form submits end to end against local Supabase, the events appear, and there's no PII in event properties.
**Watch:** candidate sign-ups per week. Applications per job view shouldn't fall.

### 2. Link /for-employers and replace the dead ACCESS_TALENT CTAs
**Goal:** company enquiries have a reachable form.
**Do:** point the nav "ACCESS_TALENT" item and the hero "ACCESS_TALENT" button at `/for-employers#enquiry` (remove the "coming soon" hover state), and add a footer link. Track with `cta_clicked` (`cta_id: 'access_talent'`, `location: 'nav' | 'hero' | 'footer'`) using `TrackedLink` or `track()`. Fin must approve, because it changes visible copy and behaviour during the rebrand.
**Watch:** `company_enquiry_started` and `company_enquiry_submitted` per week.

### 3. Fix the mobile header
**Goal:** navigation works below 768 px.
**Do:** in `src/components/common/Header.jsx`, hide the inline nav below `md` and make the hamburger toggle an accessible menu (`aria-expanded`, focus management, Escape closes it). Keep the desktop header pixel-identical. Check at 390 px for no horizontal scroll and a visible logo.
**Watch:** mobile `cta_clicked` with `location: 'nav'`, and mobile bounce rate.

### 4. Pause WebGL backgrounds on low-power devices
**Goal:** cut main-thread work on phones without changing the desktop look.
**Do:** in `Beams`, `BeamsWrapper` and `FaultyTerminal`, render a static gradient fallback when `prefers-reduced-motion: reduce` is set, when `navigator.hardwareConcurrency <= 4`, or when WebGL reports a software renderer (`WEBGL_debug_renderer_info` containing "SwiftShader" or "llvmpipe"). Defer mounting until after first paint (`requestIdleCallback`). Then raise the home and `/jobs` performance floors in `lighthouserc.cjs`.
**Watch:** Lighthouse mobile performance and Vercel Speed Insights INP and LCP on mobile.

### 5. Format salaries properly
**Goal:** salaries read like a recruiter wrote them, e.g. "£150k – £200k / year".
**Do:** update `salaryText` in `src/lib/public-jobs.js` to use `Intl.NumberFormat` with compact notation and the currency symbol, and drop trailing `.00`. Add unit tests in `tests/unit/public-jobs.test.js`. No visual change beyond the string.
**Watch:** `job_apply_clicked` / `job_viewed`.

### 6. Countries for remote regions
**Goal:** remote jobs get JobPosting markup, so they can appear in Google's job search.
**Do:** either (a) ask staff to add at least one country to every remote job (a staff UI hint in the job editor), or (b) extend `REGION_COUNTRIES` in `src/lib/seo.js` with agreed country lists for EU/Europe/EMEA etc. Option (b) is a product decision: Google requires the job to be genuinely open to applicants in every listed country. Confirm with Fin which option to take.
**Watch:** Search Console "Job postings" enhancement report: valid items count.

### 7. Fix the two missing images on /for-employers
**Do:** the hero CSS references `/background-for-employers.webp`, but the file is `/for-employers-background.webp`. `/why-partner-with-us.webp` doesn't exist. Restoring them changes visuals, so check against the new brand before fixing. Then remove the `why-partner-with-us` skip from `.github/workflows/lighthouse.yml`.

### 8. Name the client logos
**Do:** in `src/app/page.jsx`, change the marquee `alt={`Partner ${index}`}` to each company's name (Backpack, Bagel, Helius, Jupiter, Maven 11, Monkey Tilt, Perena, Orca, Axiom, Reya). There's no visual change.

### 9. On-site insights section
**Do:** add `/insights` with MDX or CMS-backed articles, each with `Article` JSON-LD, canonical and OG tags, a sitemap entry, and a CTA block linking to `/jobs` and `/for-employers#enquiry`. Start with the salary guide (section 5). This needs content from Fin and a design pass for the rebrand.
**Watch:** Search Console clicks and impressions for non-brand queries.

### 10. Post-application next steps
**Do:** in the success state of `SignalSubmissionModal.tsx`, add one line on what happens next and a link back to `/jobs`. That's a copy change, so Fin must approve the wording.

### 11. Real job categories
**Do:** propose a `category` column on job revisions (enum: engineering, quant, trading, research, product, design, bd, marketing, operations, legal, finance, people, other), exposed in `app.job_public_projection_v1`. This is a migration, so ask Fin first. Then replace `inferJobCategory()` in `job_viewed` with the real value.

### 12. Google Indexing API
**Do:** on publish and close, notify the Indexing API (`URL_UPDATED` / `URL_DELETED`) for the job's public URL from the staff publish route. This needs a Google Cloud service account added as an owner in Search Console. Fin must create it, and the key goes in Vercel env, never in the repo.

### 13. Favicon and OG image
**Do:** once the rebrand assets exist, add `src/app/icon.png`, `apple-icon.png` and a 1200×630 `opengraph-image.png`, and set `DEFAULT_OG_IMAGE` in `src/lib/seo.js`.
