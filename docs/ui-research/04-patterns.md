# 04. UX patterns for the core flows

Scope: jobs list, job detail, candidate apply and sign-up, application tracking, private job links, company enquiry, case studies, team and trust sections. Each section opens with the recommendation for Agora, then the evidence. Screenshots were taken live on 3 Dec 2026 (desktop 1440x900, mobile 390x844).

Where a recommendation names a data field, it uses the field names already in the Agora backend (`supabase/migrations`), so the public pages line up with what staff enter: job `title`, `employmentType`, `workplaceMode`, `locations`, `remoteRegions`, `compensationMin`/`compensationMax`/`currency`/`payPeriod`/`bonuses`, `descriptionDocument`; client `isStealth` and `anonymousDescription`; job `publicly_listed`; pipeline stages Review, Initial screen, Interview, Offer, Hired, Rejected (plus a Withdrawn outcome).

## Key findings

- **The jobs list should be a plain text list, not cards.** With 20 to 30 roles, the best boards (Greenhouse, Paradigm, Ashby) use one row per role: title, then one meta line (sector, salary, location, remote). There are no logos or images, and a count sits above the list. The anonymised quant recruiter Durlston uses big grey cards with only a title and "Read more". A row like that tells the candidate nothing.
- **For anonymised roles, the anonymous company line and the salary do the work a logo would do.** Durlston's detail page opens with "A technology-first algorithmic market maker..." and "£180,000 Base + Benefits". The list row should carry a short version of `anonymousDescription`, for example "Series A L2 protocol". 91% of US candidates say a salary range affects whether they apply (LinkedIn).
- **A no-results result must never be a dead end.** NN/g says state it plainly, show the query, keep it editable and offer a way forward. Greenhouse's "There are no jobs that fit these filter criteria" offers nothing more. For a recruiter, no results is a lead: show "Send us your profile and we'll match you" (the general apply) and a job alert.
- **Keep the apply form to about 5 fields on one page, with no forced account.** Appcast: applications under 5 minutes convert at 12.47%, against 3.61% for those over 15 minutes. Mobile applicants complete 53% fewer applications. Baymard: most checkouts need only 8 fields, and 17% of shoppers abandon a checkout that is too long. Google sign-in should prefill fields, not gate the form.
- **Mobile job detail pages need a persistent Apply bar.** On Greenhouse's mobile job page you scroll through thousands of words with no apply button in view. Ashby keeps only an "Overview / Application" tab bar. A slim bottom bar ("Apply · £180k · London") is the standard fix, kept small as NN/g advises.
- **Application tracking should work like order tracking.** Show 4 or 5 candidate-facing stages as a progress bar, with a date on each step and "what happens next". Notify by email on every change. 61% of job seekers report being ghosted after an interview (Greenhouse 2024), and Indeed shows statuses such as "Application viewed" and "Response seems unlikely". Clear status is a real point of difference.
- **Private job links:** use an unguessable token URL, `noindex` through both meta and `X-Robots-Tag`, and no JobPosting schema. Allow expiry and revocation (W3C capability-URL practice). Don't use robots.txt for this, because Google says a page blocked there "can still appear in search results".
- **Company enquiry:** put the booking calendar first, inline on desktop and as a full-screen step on mobile, with a 3-field form one click away. Form-length evidence is mixed (CXL: removing fields sometimes cut conversions by 14%), so keep the 3 fields but make them the right 3. B2B buyers are "very reluctant" to fill in forms before trust is built (NN/g), so put proof next to the CTA.
- **Case studies:** lead with metrics, as Stripe does with a "Billions of dollars / 50%" stat rail next to Challenge, Solution, Results, and a fact box (client, stage, region, roles). Vercel opens with a three-bullet summary. NN/g: testimonials work best when attributed by name and title, and when they move "from reservation to confidence".
- **Team page:** show photo, name, role and a one-line speciality, with LinkedIn. Avoid Paradigm's large empty band above the grid. Fin dislikes excess blank space.

---

## 1. Jobs list (search only, 20 to 30 roles)

### Recommendation for Agora
- **Layout:** a single-column list of rows, full width up to about 960px. Above it: page H1 ("Open roles"), one search input, a live count ("24 roles"), and a small "Get new roles by email" link on the right. Don't add filter chips, since the brief says search only.
- **Row anatomy (top to bottom):**
  1. Role `title` (link, largest text).
  2. Anonymised company line from `anonymousDescription`, trimmed to about 60 characters (e.g. "Seed-stage ZK infra protocol"). For non-stealth clients, use the company name.
  3. Meta line, separated by middots: salary range (`compensationMin`–`compensationMax` `currency`/`payPeriod`, plus "+ tokens" when `bonuses` mentions them) · location or `remoteRegions` · `workplaceMode` · `employmentType` only if not full-time · posted "3d ago".
  4. Optional: one tag for the sector (Crypto / Quant / Fintech). This helps scanning, since Agora's three markets are its positioning.
- **Whole-row tap target** on mobile, with no separate "Read more" buttons.
- **Search:** filter client-side as the user types (the list is small, so this is instant), and match title, the anonymous description, location and sector. Put the query in the URL (`?q=rust`) so searches can be shared.
- **No results:** show "No roles match 'solidity zk'", keep the query in the box, add a "Clear search" link, then two exits: **"Send us your profile"** (general apply, which feeds the screened-behind-the-scenes model) and **"Email me when a matching role opens"** (job alert with the query saved). Below that, still list 3 to 5 recent roles.
- **Empty board** (zero live roles, rare): the same two exits, plus a line that most searches are filled from the network before they are posted. This is a factual framing that doesn't sound self-congratulatory.
- **Mobile:** sticky search field at the top of the list once the user scrolls. The meta line wraps to 2 lines at most, and salary must never be truncated. Leave out logos on mobile even for named clients, because they cost a lot of vertical space.

### Evidence
- **Greenhouse (Anthropic board):** text-only rows (title plus location line), a count ("647 jobs") and a "Create a Job Alert" box above the search. It is dense, scannable and has no imagery.
  ![](screenshots/04-greenhouse-board-desktop.jpg) ![](screenshots/04-greenhouse-board-mobile.jpg)
- **Paradigm portfolio board:** a three-line row (company / title / "USD 115-150K/year · New York · Posted 1 day ago"). This is the clearest row anatomy found, with salary first in the meta line. The filters are more than Agora needs.
  ![](screenshots/04-paradigm-jobs-desktop.jpg) ![](screenshots/04-paradigm-jobs-mobile.jpg)
- **Ashby board:** groups roles by department with a "Talent Community" link as the catch-all. Grouping makes sense at 75 roles but is unnecessary at 25.
  ![](screenshots/04-ashby-board-desktop.jpg) ![](screenshots/04-ashby-board-mobile.jpg)
- **Lever (Palantir) board:** grouped list with location, work type and team filters.
  ![](screenshots/04-lever-board-desktop.jpg)
- **web3.career:** a crypto board with salary in the row ("$120k - $240k") and save hearts, but heavy ads, promos and cookie walls. On mobile, the first role is pushed well below the fold. An example of what to avoid.
  ![](screenshots/04-web3career-desktop.jpg) ![](screenshots/04-web3career-mobile.jpg)
- **a16z portfolio jobs:** on mobile, a large hero and four nav buttons push the search and filters below the fold. Agora's list should start within the first screen.
  ![](screenshots/04-a16z-portfolio-jobs-desktop.jpg) ![](screenshots/04-a16z-portfolio-jobs-mobile.jpg)
- **Durlston Partners (quant/crypto recruiter, anonymised roles):** a large photo hero, then grey cards holding only a title and a "READ MORE" button. No salary, location or company hint is visible in the list, though the detail pages have all three. Agora's list should carry those details.
  ![](screenshots/04-durlston-jobs-desktop.jpg) ![](screenshots/04-durlston-jobs-mobile.jpg)
- **No-results pages:** Greenhouse shows "0 jobs. There are no jobs that fit these filter criteria. Please change filters" with no alternative. Paradigm shows "Search: zzqxv. No jobs match your current filters" with a Reset link, which is a little better.
  ![](screenshots/04-greenhouse-no-results-desktop.jpg) ![](screenshots/04-greenhouse-no-results-mobile.jpg) ![](screenshots/04-paradigm-no-results-desktop.jpg)
- **NN/g, "No Results" pages:** "must clearly state that no results have been found"; show the original query in an editable field; suggest alternatives; don't use humour that could feel like mockery.
- **Salary in the row:** LinkedIn data reported by Search Engine Journal (Feb 2023): 91% of US respondents said a salary range in a post affects whether they apply, and 82% said it gives a more favourable impression of the company.

## 2. Job detail page

### Recommendation for Agora
- **Order of content:**
  1. Breadcrumb "Jobs / Role".
  2. H1 `title`.
  3. **Fact box** (two columns on desktop, stacked on mobile): Salary, Location / remote regions, Work mode, Type, Sector, Posted. This mirrors Ashby's left-hand facts panel.
  4. Primary "Apply" button, plus a secondary "Share" (copy link).
  5. **"About the company"**: the `anonymousDescription` in 2 to 4 sentences covering stage, funding band, product category, team size and the real reason the role exists. Add a one-line note: "Client name shared after a first call." This turns anonymity into an explained process rather than a red flag.
  6. Role body from `descriptionDocument` (what you'll do / what you'll bring / nice to have).
  7. **"How the process works"** (3 to 4 steps: Agora call, client intro, interviews, offer) with a typical timeline. Durlston's "If you haven't heard back within 3 days, your application was unfortunately unsuccessful" is blunt but sets expectations. Agora's tracking page should do this better (section 4).
  8. Recruiter card: the founder or recruiter running the search, with photo, name and LinkedIn. This supports the "founder-led" point of difference.
  9. Repeat the Apply button at the end, then "Similar roles" (2 to 3).
- **Salary display:** always a range with currency and period ("£150k–£190k base + tokens"). If a client refuses a range, show "Competitive, shared on first call", but treat that as the exception.
- **Mobile:** a **sticky bottom bar** about 56 to 64px tall, showing the salary or title on the left and "Apply" on the right. Hide it while the inline Apply button is on screen, and keep it out of the way of the iOS home indicator (safe-area inset). Put the fact box before the description.
- **SEO (public roles only):** JSON-LD `JobPosting` with the required `title`, `description`, `datePosted`, `hiringOrganization`, `jobLocation`. Add the recommended `baseSalary` (min/max, `unitText` YEAR), `employmentType`, `validThrough`, `jobLocationType: TELECOMMUTE` + `applicantLocationRequirements` for fully remote roles, `directApply: true` and `identifier`. For stealth clients, Google's documented approach is `hiringOrganization.name = "confidential"`. When a role closes, return 404/410 or drop the markup, and ping the Indexing API.

### Evidence
- **Ashby job detail:** facts panel (Location, Employment type, Location type, Department, Compensation including equity and commission, with multiple ranges by region), then About / Requirements / "You might not be a fit if" / Interview Process / Benefits. It ships `JobPosting` JSON-LD. On mobile, only an Overview/Application tab bar stays fixed while scrolling, and there is no apply button in view.
  ![](screenshots/04-ashby-job-detail-desktop.jpg) ![](screenshots/04-ashby-job-detail-mobile.jpg) ![](screenshots/04-ashby-job-detail-mobile-scrolled.jpg)
  Full page: ![](screenshots/04-ashby-job-detail-desktop-full.jpg)
- **Greenhouse job detail (Anthropic):** a very long page with the compensation section far down. On mobile, nothing is sticky (the only fixed element is a reCAPTCHA badge). The apply form sits at the very bottom.
  ![](screenshots/04-greenhouse-job-detail-desktop.jpg) ![](screenshots/04-greenhouse-job-detail-mobile-scrolled.jpg)
- **Durlston job detail (anonymised crypto market maker):** a meta row with sector, "£180,000 Base + Benefits (Negotiable)", London and APPLY, then a two-sentence anonymous company description and bullets. This is the right content for an anonymised role, but the page has **no JobPosting structured data** (only a WebPage graph), so it is invisible to Google for Jobs.
  ![](screenshots/04-durlston-job-detail-desktop.jpg) ![](screenshots/04-durlston-job-detail-mobile.jpg)
- **Google Search Central, JobPosting:** lists the required and recommended properties above. For anonymous employers, "set `hiringOrganization.name` to `confidential`". Expired postings must be removed (past `validThrough`, 404/410, or removed markup). Expired postings left live risk a manual action. Job descriptions must be visible without logging in. TELECOMMUTE is for 100% remote roles only and needs an eligible country.
- **NN/g, sticky headers:** persistent bars should take "the smallest amount of space that still provides appropriately readable text and tappable target sizes". Partially persistent bars (hidden on scroll down, shown on scroll up) are common on mobile.

## 3. Candidate sign-up and apply

### Recommendation for Agora
- **One page, about 5 inputs, no forced account:**
  1. "Continue with Google" button at the top (prefills name and email, and creates the account in the same step).
  2. Divider: "or apply with email".
  3. Full name · Email.
  4. **"Your profile"**: a choice of "Upload CV" (PDF/DOCX, max 10MB) **or** "LinkedIn or X URL". Use a single field that accepts either, and validate that at least one is present. Don't ask for both.
  5. Optional: "Anything we should know?" (one textarea, e.g. notice period, location).
  6. Consent line with a privacy link (no checkbox, unless the privacy work requires one), then "Submit application".
- **Account creation after the event:** if the candidate applied with email, the confirmation screen says "Track this application: we've emailed you a sign-in link" (magic link). There is no password at apply time. This follows Baymard's guest-checkout and delayed-account-creation guidance.
- **Logged-in repeat applicants:** one tap, "Apply with your saved profile" (CV on file), with an option to replace the CV.
- **Progress indicator:** not needed for a single page. If screening questions are ever added, use a "Step 1 of 2" label (GOV.UK and NN/g), not a percentage bar.
- **Confirmation page:** "Application sent for *Senior Rust Engineer*", followed by what happens next (who reviews it, a typical response time Agora can actually keep), a "Track your application" button, and "Browse other roles". Send the same content by email.
- **Mobile:** use the native file picker. The "Upload CV" button should be the visible main route, with drag-and-drop as desktop-only enhancement (DWP Design System). Use `type="email"` and `type="url"` inputs for the right keyboards, plus `autocomplete="name"`/`"email"`. Make labels visible above inputs, not placeholders only (Linear and Ashby both do this). Show a full-width submit button, and keep the error summary at the top.

### Evidence
- **Ashby apply tab:** "Autofill from resume" at the top, then Name, Email, Resume (upload or drag and drop), LinkedIn, then 2 logistics questions, 4 long-form screening questions and a diversity survey. That is a lot more than Agora needs, but the autofill idea is worth copying later.
  ![](screenshots/04-ashby-apply-form-desktop.jpg) ![](screenshots/04-ashby-apply-form-mobile.jpg)
  Full page: ![](screenshots/04-ashby-apply-form-desktop-full.jpg)
- **Greenhouse apply** (bottom of the job page): resume via "Attach / Dropbox / Google Drive / Enter manually". Offering multiple sources helps on mobile, where files often live in cloud drives.
- **Application length (Appcast, via Pin.com):** sub-5-minute applications complete at 12.47% vs 3.61% past 15 minutes. Mobile is about 62% of job-ad clicks, but mobile applicants complete 53% fewer applications. Indeed reports that 45+ screener questions correlate with 88.7% applicant loss.
- **SHRM (Appcast study of about 500k job seekers):** completion drops almost 50% at 50+ questions vs 25 or fewer. Keeping an application to 5 minutes or less can lift conversion by up to 365%. 60% of seekers quit long or complex applications (CareerBuilder).
- **Baymard:** most checkouts need only 8 form fields (the average is 11.3). 17% of shoppers abandoned a checkout that was "too long or complex". Asking guests to create an account too early made participants hesitate and stop.
- **GOV.UK question pages:** start with one question per page and group only when research supports it. Label the button "Continue", not "Next". Never break the browser back button. Progress indicators "do not scale well on small screens".
- **NN/g wizards:** if a process has steps, say how many up front and highlight the current step.
- **DWP Design System, file upload:** drag-and-drop is desktop-first. "The Choose files button should remain the constant, visible route for everyone". On mobile, offer the native photo/file options.

## 4. Candidate application tracking

### Recommendation for Agora
- **"My applications" page** (signed in): one card per application, newest first. Each card has the role title, the anonymised company line, the date applied, the **current status as a labelled progress bar**, and a "What happens next" line.
- **Candidate-facing statuses.** Map the internal pipeline to plain language, and don't expose internal stages one-for-one:

  | Internal stage | Shown to candidate | Next-step line (example) |
  |---|---|---|
  | Review | **Received** | "A recruiter reviews every application, usually within X working days." |
  | Initial screen | **In conversation with Agora** | "We'll be in touch to book a call." / call date |
  | Interview | **Interviewing with the client** | "Stage 2 of 3. Next: technical interview." |
  | Offer | **Offer stage** | "Your recruiter will walk you through the offer." |
  | Hired | **Placed** | "Congratulations." |
  | Rejected | **Not progressing** (closed, greyed) | One kind sentence. Optional "Keep me in mind for similar roles" toggle |
  | Withdrawn | **Withdrawn** (closed) | |
  | Job closed or filled | **Role closed** | Link to similar roles |

  Only use "X days" if the staff side can keep to it. Don't show a fake "Application viewed" state.
- Each step shows the **date reached** (like a shipping history), and the recruiter's name and contact on the card. This reflects the founder-led point of difference.
- **Notifications:** an email on every candidate-facing status change (subject line names the role and new status). Skip SMS. On the page, mark changed cards with a "Updated" dot. Add a candidate-side "Withdraw application" action.
- **Mobile:** use a vertical stepper inside the card rather than a horizontal bar; 5 labelled steps don't fit 390px horizontally. The card list should take the full width, with the status label first, above the role title.

### Evidence
- **Indeed "My jobs":** statuses are split by who sets them. Candidate-set: Interviewing, Offer received, Hired, No longer interested. Employer-set: Application viewed, Employer reached out, Not selected. Indeed-set: Applied, Employer reviewing applications, **"Response seems unlikely"** (no activity for 2+ weeks), Job closed. This is a useful reference for honest closed states.
- **Baymard, order tracking:** order tracking ranked as the most important self-service account feature (50%). Users check it at many points. Key elements are the expected date, a progress bar and a detailed history. Only 33% of sites showed all key details.
- **Greenhouse 2024 State of Job Hunting:** 61% of job seekers have been ghosted after an interview, and 42% want stronger recruiter communication. Greenhouse now gives employers a "communicative" badge for sending rejections (Axios, Sept 2024).

## 5. Private, unlisted job pages (confidential roles)

### Recommendation for Agora
- **URL:** `/jobs/p/<random-token>` (a 128-bit or longer random value, never the job ID or a slug that hints at the client). Issue **one link per job**, or ideally one per recipient, so a single link can be revoked and staff can see who opened it.
- **Indexing:** `<meta name="robots" content="noindex, nofollow">` **and** an `X-Robots-Tag: noindex` header. Leave out JobPosting JSON-LD and the sitemap. **Don't** block the path in robots.txt, or Google can't see the noindex.
- **Leak hygiene:** `Referrer-Policy: no-referrer` on these pages, with no third-party scripts (analytics included, or use first-party only) and `rel="noreferrer"` on outbound links. Leave the OG preview generic ("Confidential role · agora4") so a pasted link in Slack or Telegram reveals nothing.
- **Page design:** the same layout as a public job detail, plus a small banner: "Confidential role. Shared with you directly. Please don't forward." Show the expiry date if one is set. Applying works as normal and is tagged to the link.
- **Expiry and revocation:** staff set "expires on" (default, e.g., 30 days) and can revoke the link. An expired or revoked link returns 410 with a friendly page ("This role is no longer available. Talk to us about similar roles") and a general-apply CTA. If the role later goes public, 301 to the public URL.
- **Mobile:** same as job detail. The page will mostly be opened from messaging apps, so it must load fast with no cookie wall in the way of the content.
- This maps to the existing `publicly_listed = false` flag. The token, expiry and revocation would be additions for the backend team to confirm.

### Evidence
- **Google, Block indexing with noindex:** a page "must not be blocked by a robots.txt file", or "the crawler will never see the noindex rule, and the page can still appear in search results". `X-Robots-Tag` works as an HTTP header too.
- **W3C TAG, Good Practices for Capability URLs:** URLs should be unguessable (UUID, not sequential), should expire (410/404 when expired), should be revocable with multiple URLs per resource, should use `rel="noreferrer"` on outbound links, and should 301 to the canonical URL when the resource becomes public. (Its robots.txt suggestion conflicts with Google's guidance above. Use noindex instead.)
- **Ashby docs:** an open job only shows on the board if its posting is "published and set as listed"; postings can also be unlisted. Confidential jobs are restricted internally to named users. ATS vendors treat "listed" and "confidential" as separate switches, which matches Agora's `publicly_listed` plus `isStealth` model.
- **Google JobPosting:** private pages shouldn't carry JobPosting markup, since Google requires job descriptions to be visible without login and indexable.

## 6. Company enquiry (book a call, form as fallback)

### Recommendation for Agora
- **Contact / "Hire with Agora" page, two columns on desktop:**
  - Left (about 40%): H1 "Talk to a founder", then 3 bullets on what the call covers (e.g. scope the role, market and salary view, realistic timeline), then the **named founders with photos** who take the call, then one testimonial or 3 proof numbers from the brief (55 placements, 3-week average time to hire, 97% probation retention).
  - Right (about 60%): a **Cal.com or Calendly inline embed** (30-minute call).
  - Below the embed: "Prefer to write? Send a short note", which opens the **3-field form**: Name, Work email, "What are you hiring for?" (textarea). Show a direct email address too, as Linear does.
- **Prefill and handoff:** if the form is submitted first, the thank-you state offers the calendar with name and email prefilled. Chili Piper reports about 70% of prospects book when offered a slot right after a form (vendor claim).
- **Elsewhere on the site:** "Book a call" buttons open the booking as a popup modal on desktop rather than navigating away. Calendly supports inline, pop-up text and pop-up widget embeds. Skip the floating badge widget, which reads as salesy.
- **Mobile:** don't embed a full calendar inline mid-page. Cal.com's mobile page puts the time slots below the fold after a full month grid. Instead, the "Book a call" button opens a full-screen booking step. Put the 3-field form directly under that button so either route is one tap away. Make the founders' faces small (40px avatars) but visible next to the CTA.
- Avoid qualifying dropdowns (company size, budget). Agora is contingency-only with no pricing, and every extra question raises the bar for a busy founder.

### Evidence
- **Linear, Contact sales:** a two-column page. On the left, the H1 and 3 checkmarked reasons ("Get a demo / Learn which plan / Onboarding support"). On the right, a 4-field form (name, work email, company size, requirements) and "You can also email us at sales@linear.app". This is the cleanest short-form reference found. (A layout reference, not one to clone.)
  ![](screenshots/04-linear-contact-sales-desktop.jpg) ![](screenshots/04-linear-contact-sales-mobile.jpg)
- **Cal.com booking page** (public demo event): the profile, event length and timezone sit above a month grid. On mobile, the grid takes the whole first screen and the time slots start below the fold.
  ![](screenshots/04-calcom-booking-desktop.jpg) ![](screenshots/04-calcom-booking-mobile.jpg)
- **Calendly embed options:** inline embed, pop-up text and pop-up widget.
- **CXL, "Should you really reduce form fields?":** removing fields is not always a win. In one Unbounce test, cutting 9 fields to 6 caused a 14% drop. Changing the label copy instead gave +19.2%. 1 to 3 fields are likely to convert well. HubSpot's view: form length trades lead quantity against quality.
- **Chili Piper (vendor article):** reports "~70% of prospects on average will book after completing a form", and cites HubSpot data that responding within an hour is 7x more likely to give a positive buyer experience. Treat both as indicative, not neutral research.
- **NN/g, B2B usability:** users are "very reluctant" to fill in lead forms, and "you must establish a certain level of credibility before people are willing to give out their contact information". B2B sites had a 58% task success rate vs 66% for mainstream sites.

## 7. Case studies, team pages and trust sections

### Recommendation for Agora
- **Case study template (long, for Atum):**
  1. Breadcrumb, then a headline that states the outcome (e.g. "How Atum built its core engineering team in N weeks"; use real figures only once confirmed).
  2. **Metrics rail first:** 2 to 4 numbers (hires made, time to first hire, retention, roles). On desktop, put it in a left column beside the body (Stripe). On mobile, make it a 2x2 grid directly under the headline.
  3. **Fact box:** client, stage, sector, region, roles filled, offer type (early-stage / scaling).
  4. **Challenge → Approach → Outcome**, each 1 to 3 short paragraphs, with a pull quote from the founder (name, title, photo) between Approach and Outcome.
  5. "Roles placed" list (titles only).
  6. CTA: "Hiring for something similar? Book a call", then 2 related case studies.
- **Short case studies (Accountable, Thea.ai):** the same template minus the body. Headline, metrics, a 3-bullet summary (as Vercel opens its stories), a quote and a CTA. These could also run as cards on the homepage and the "For companies" pages.
- **Team page:** a grid with a 1:1 or 4:5 photo, name, role, a **one-line focus** ("Leads quant and trading searches, London"), and LinkedIn/X icons. Founders get a larger card with a 2 to 3 sentence bio and a "Book a call with [name]" link. Start the grid straight under a short intro, with no empty hero band.
- **Trust sections (homepage and "For companies"):**
  - **Logo strip** (kept from the current site): greyscale logos, scrolling, labelled "Teams we've hired for".
  - **Numbers band:** 3 or 4 stats from the brief only, each with a plain label (e.g. "55 placements at Agora", "3 weeks average time to hire", "97% probation retention"). Avoid superlatives.
  - **Testimonials:** 1 to 3 at a time, each with a full name, title, company and photo or logo. Prefer quotes that name a specific concern and then the outcome. Show separate candidate testimonials on the candidate pages.
- **Mobile:** metrics as a 2-column grid. Logos in a 2-row static grid or a slow marquee that respects `prefers-reduced-motion`. Testimonials as a stacked list, not a swipe carousel, since carousels hide all but the first. Team grid in 2 columns with no hover-only reveals.

### Evidence
- **Stripe customer story (Cursor):** breadcrumb, an outcome headline ("Cursor scales to billions in recurring revenue with Stripe"), a fact box (logo, products used, country, "Startup"), then a **left stat rail ("Billions of dollars", "50%")** beside **Challenge / Solution / Results** sections, then "Read more customer stories" and the CTA.
  ![](screenshots/04-stripe-case-study-desktop.jpg) ![](screenshots/04-stripe-case-study-mobile.jpg)
  Full page: ![](screenshots/04-stripe-case-study-desktop-full.jpg)
- **Vercel customer story (Ramp):** a metric in the headline ("100% uptime through 100x traffic surges"), then a 3-bullet summary before any prose, with Article JSON-LD tagged "Case Study".
  ![](screenshots/04-vercel-case-study-desktop.jpg) ![](screenshots/04-vercel-case-study-mobile.jpg)
- **Paradigm team:** photo, name and title in a clean grid with List/Grid toggle and group anchors. But about 250px of empty space sits above the grid on desktop.
  ![](screenshots/04-paradigm-team-desktop.jpg) ![](screenshots/04-paradigm-team-mobile.jpg)
- **a16z crypto team** (now a16zfrontier.com): grouped by function (Investing, Engineering, Research, Talent...), with name and role per person. Grouping helps once the team passes about 15 people.
  ![](screenshots/04-a16zfrontier-team-desktop.jpg) ![](screenshots/04-a16zfrontier-team-mobile.jpg)
- **NN/g, B2B trust from B2C:** "hearing an opinion from a fellow customer provides a sense that the product is right". Participants were "especially sensitive to testimonials that started out with some sort of reservation then turned to confidence". Eyetracking shows people look at "the author's job title and affiliation". Varied case studies address more concerns. Showing the people and location behind a business "bolster[s] their trust that the business is a legitimate one".
- **NN/g, B2B usability:** visitors check a vendor's website first, and "the website represents the company to prospects".

---

## Sources

- Baymard: [Checkout form fields average](https://baymard.com/blog/checkout-flow-average-form-fields) · [Current state of checkout UX](https://baymard.com/blog/current-state-of-checkout-ux) · [Order tracking information](https://baymard.com/blog/integrate-tracking-info)
- Nielsen Norman Group: [No-results SERPs](https://nngroup.com/articles/search-no-results-serp/) · [Sticky headers](https://www.nngroup.com/articles/sticky-headers/) · [Wizards](https://www.nngroup.com/articles/wizards/) · [B2B usability](https://www.nngroup.com/articles/b2b-usability/) · [B2B trust from B2C](https://www.nngroup.com/articles/b2b-trust-from-b2c/)
- GOV.UK Design System: [Question pages](https://design-system.service.gov.uk/patterns/question-pages)
- DWP Design System: [File upload research](https://design-system.dwp.gov.uk/research/file-upload/discoverable)
- Google Search Central: [JobPosting structured data](https://developers.google.com/search/docs/data-types/job-posting) · [Block indexing with noindex](https://developers.google.com/search/docs/advanced/crawling/block-indexing)
- W3C TAG: [Good Practices for Capability URLs](https://www.w3.org/TR/capability-urls/)
- SHRM: [Study: most job seekers abandon online applications](https://shrm.org/topics-tools/news/technology/study-job-seekers-abandon-online-job-applications)
- Pin.com: [Application length drop-off study](https://www.pin.com/blog/application-length-drop-off-study/) (summarises Appcast 2023/2024, Indeed, iHire, LiveCareer)
- Search Engine Journal: [LinkedIn data: 91% of applicants want salary range](https://www.searchenginejournal.com/linkedin-data-91-of-applicants-want-salary-range-in-job-posting/479267)
- Indeed: [My jobs: managing applied jobs](https://www.indeed.com/help/job-seekers/articles/4412589551757-my-jobs-managing-applied-jobs)
- Greenhouse: [2024 State of Job Hunting report](https://www.greenhouse.com/blog/greenhouse-2024-state-of-job-hunting-report) · Axios: [Greenhouse takes on job ghosting](https://www.axios.com/2024/09/24/greenhouse-job-ghosting-hiring-rejection-email)
- Ashby docs: [Creating and opening jobs](https://docs.ashbyhq.com/creating-and-opening-jobs)
- CXL: [Should you really reduce form fields?](https://cxl.com/blog/reduce-form-fields/)
- Chili Piper: [Embed calendar on landing pages](https://www.chilipiper.com/article/embed-calendar-landing-pages)
- Calendly: [Embed options overview](https://calendly.com/help/embed-options-overview)
- Live examples (screenshots): [Greenhouse board (Anthropic)](https://job-boards.greenhouse.io/anthropic) · [Greenhouse job detail](https://job-boards.greenhouse.io/anthropic/jobs/5183044008) · [Paradigm portfolio jobs](https://jobs.paradigm.xyz/jobs) · [Ashby board](https://jobs.ashbyhq.com/ashby) · [Ashby job detail](https://jobs.ashbyhq.com/ashby/206c6a86-74e3-4fcf-9175-fdfe07858676) · [Ashby apply](https://jobs.ashbyhq.com/ashby/206c6a86-74e3-4fcf-9175-fdfe07858676/application) · [Lever board (Palantir)](https://jobs.lever.co/palantir) · [web3.career](https://web3.career/) · [a16z portfolio jobs](https://portfoliojobs.a16z.com/jobs) · [Durlston Partners jobs](https://durlstonpartners.com/jobs/) · [Durlston job detail](https://durlstonpartners.com/jobs/low-latency-trading-systems-developer/) · [Stripe: Cursor](https://stripe.com/us/customers/cursor) · [Vercel: Ramp](https://vercel.com/customers/how-ramp-kept-100-uptime-through-100x-traffic-surges-on-vercel) · [Cal.com demo booking](https://cal.com/rick/get-rick-rolled) · [Linear contact sales](https://linear.app/contact/sales) · [Paradigm team](https://www.paradigm.xyz/team) · [a16z crypto team](https://a16zfrontier.com/our-team/)
