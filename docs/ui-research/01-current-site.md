# 01. Current site audit: agora4.xyz

Audited 3 Dec 2026 on the live site, plus a read of the Next.js routes in `src/app` (branch research/ui-layout). Screenshots: desktop 1440x900, mobile 390x844.

## Key findings

- **It does not say what Agora does.** The H1 is "High-Fidelity Talent Infrastructure" and the page title and meta description repeat it ("The discovery primitive for Web3 talent"). The words "recruiter", "search", "quant" and "fintech" appear nowhere above the fold. The copy is crypto-only, which leaves out two thirds of the positioning (crypto, quant, fintech).
- **The company journey breaks at every step.** The main company CTA, `[ ACCESS_TALENT ]`, is disabled and shows "COMING_SOON" on hover, in both the nav and the hero. The only working company contact is a Telegram link to a personal handle, near the bottom of a 7,500px page. There is no booking link, form, email or contact page. `/for-employers` exists, but nothing links to it, its image is broken, and its "Request a Consultation" button jumps to a footer with only two social icons.
- **Mobile navigation is broken.** At 390px the nav is a fixed desktop row: the logo disappears, "[ HOME ]" wraps, and "[ BLOG ]" and the hamburger render off-screen (right edge at 524 to 548px). The hamburger has no handler anyway. On a phone the only reachable nav link is "VIEW_JOBS", partly cut off.
- **The candidate journey works, but shallowly.** You can find a job (`/jobs`, 11 cards), open the detail and apply. But there is no search, no URL for each job (the detail opens in a modal, so it can't be shared, indexed or sent privately), no Google sign-in, a CV upload is required (the brief says a CV *or* a LinkedIn/X URL) and there is no way to track an application afterwards.
- **The tone is the opposite of the brief.** It is heavily gimmicky: a terminal/hacker vocabulary (`[ SYNC_GITHUB ]`, "Initialize connection", "Signal Submission", "SUBMIT_SIGNAL", "NODES_PLACED"), animated beams, a fake activity feed with wallet hashes, a "decrypting" scramble on the Jobs H1 and staggered fade-ins on cards. Fin explicitly dislikes fade-in text and anything gimmicky.
- **Some claims are unsupported or conflict with the brief.** The homepage says "NODES_PLACED: 150+", "NETWORK_VALUE: $2B+", "SIGNAL_INDEXED: 10K+", "top 1% developers", "GitHub's top 0.1%" and "in the space since 2019". The confirmed proof is 55 placements at Agora and 100+ across the founders' careers. The live site also pitches things that are not the offer: "Post a job to Hirechain… cheaper than agencies", "bounties from $5-50k" for referrers (in code), "Strategic Fundraising", and AI/ML as a core specialism in the FAQ.
- **There is a lot of empty space and length.** The hero is a full-height screen (min 800px) and is followed by 128px of empty margin before the logos. The homepage is 7,483px tall on desktop and 11,713px on mobile, with 8 decorative sections before the FAQ. There is no social proof beyond logos: no case studies, testimonials, team, or founder names anywhere.
- **Worth keeping:** the scrolling client-logo strip (confirmed by Fin), the job card information model (type, title, location, salary/equity, short description, tags), the anonymised job detail structure ("[REDACTED]" client, Role Overview, Key Responsibilities), the availability and closed-role handling in the apply flow, and the research articles as seed content for Insights.
- **Technical and SEO hygiene is missing:** no `sitemap.xml` or `robots.txt` (both 404), no Open Graph image, the same title on every page, logo alt "Agora Web3 Logo" with no link home, client logos alt-tagged "Partner 0" to "Partner 9", a broken image on `/for-employers`, and console errors on every page (next-auth CLIENT_FETCH_ERROR 500, plus a 402 on the homepage).

## Page inventory

Public routes come from `src/app` (everything else is `/staff/*` or `/api/*`). External links are from the nav and footer. No sitemap exists.

| URL | In nav? | Status | Notes |
|---|---|---|---|
| `/` | Yes ([ HOME ]) | 200 | Main page, 7,483px desktop |
| `/jobs` | Yes ([ VIEW_JOBS ]) | 200 | 11 live roles, modal detail and apply |
| `/for-employers` | **No** (orphan) | 200 | Nav "ACCESS_TALENT" is disabled instead of linking here |
| `[ ACCESS_TALENT ]` | Yes | Disabled | `href="/"` with `preventDefault`, "COMING_SOON" on hover |
| `[ BLOG ]` | Yes | External | medium.com/@agora4xyz, opens new tab |
| `/about`, `/contact`, `/candidates`, `/blog` | No | 404 | Default Next.js 404 page with site chrome |
| `/sitemap.xml`, `/robots.txt` | n/a | 404 | |
| Footer | n/a | n/a | LinkedIn, X, "© 2025 Agora4, part of Agora Group Limited", "Building the teams of the future." No links to pages, no email, no address |

Note: the live deployment differs slightly from the repo. The live apply modal has a "SYNC_GITHUB_IDENTITY" button that the repo modal no longer has, and `/api/public/jobs` returns 404 live. Treat the live site as the "current site" and the repo as work in progress.

## Page: Home (`/`)

![](screenshots/01-agora-home-desktop.jpg)
![](screenshots/01-agora-home-desktop-full.jpg)
![](screenshots/01-agora-home-desktop-lower.jpg)

**Purpose (implied):** speak to companies and engineers at once, with a "Web3 talent infrastructure" story.

**Sections in order:**

1. **Header.** Text logo "agora4" on the left; `[ HOME ] [ ACCESS_TALENT ] [ VIEW_JOBS ] [ BLOG ]` on the right. It hides when you scroll down and comes back when you scroll up.
2. **Hero** (full viewport, animated 3D beams background). H1 "High-Fidelity Talent Infrastructure". Sub: "Gain access to the elite crypto engineering talent that job boards miss… top 1% developers for Tier 1 projects". CTAs: `[ ACCESS_TALENT ]` (disabled, COMING_SOON) and `[ VIEW_JOBS ]`.
3. **Client logo marquee:** Backpack, Bagel, Helius, Jupiter, Maven11, Monkey Tilt, Perena, Orca, Axiom, Reya. Greyscale at 70% opacity, colour on hover, 20s loop, faded on the left edge. It sits after about 128px of empty space.
4. **"Transforming raw signal into Tier 1 infrastructure"** (FlowingHub). A paragraph plus an animated diagram: GitHub / Telegram Alpha / Elite Universities / Substack/Research → agora4 → Tier 1 Project x3. The labels are 10px.
5. **"Hiring with us"** (LaserStream). Copy, `[ ACCESS_TALENT ]` (disabled again), "Learn more" (no link), three ticks (Technical Expertise, "Lighting Fast Delivery" [sic], Working through uncertainty), a "See also: Hiring Blog" card and a "CLIENTS WE'VE WORKED WITH 100<" counter over a fake feed ("Maria joined [REDACTED]", "Kosta just uploaded his resume").
6. **"Sync your signal"** (TalentPortal, for candidates). Selective stealth mode, Open source discovery, Proof-of-work verification. CTA "Sync GitHub Identity" goes to `/jobs`. The copy has typos ("Our index authenticate", "qualificationswith").
7. **"Scaling infrastructure"** (CapitalLayer). VC Portco Support, Strategic Fundraising, Ecosystem Advisory, each with a "SIGNAL: LIVE" badge. No CTA.
8. **"Real time roles"** (ActiveNetworkQueries). A static terminal table of made-up roles ("[QUERY: 0x7A] Infrastructure Lead | L1 Ecosystem | $220k-$350k + Equity"). These are not the live jobs and are not clickable.
9. **"Our research":** 3 cards linking to Medium (DeFi vaults; institutions and hiring; H1 2025 fundraising). `READ_REPORT` links are 16px tall.
10. **"Initialize connection"** (TheHandshake). Stats bar (NODES_PLACED 150+, NETWORK_VALUE $2B+, SIGNAL_INDEXED 10K+). Two cards: "Access talent" → `[ CONTACT_AGORA4 ]` (t.me/fincooney) and "Sync signal" → `[ SYNC_GITHUB ]` (/jobs).
11. **FAQs** (5 accordion items). Two are for companies and three for candidates. The questions are coded as H2s. "Im a Web2 developer" is missing its apostrophe. The specialisms answer lists AI & ML, Blockchain & Web3 and DeFi & TradFi, which doesn't match crypto, quant, fintech.
12. **Footer.**

**CTAs:** 1 working company contact (Telegram, section 10), 3 disabled ACCESS_TALENT buttons, 1 dead "Learn more", and 4 routes to `/jobs` under different labels (VIEW_JOBS, Sync GitHub Identity, SYNC_GITHUB, nav).

**Content gaps against the brief:** no plain statement of the service; no crypto/quant/fintech framing; no early-stage vs scaling offers; no founder-led message or founders' names; no case studies, testimonials or team; none of the confirmed proof (55 placements, 3-week average time to hire, 97% probation retention, 6 heads of engineering this year); no locations (London, NYC, Chicago, APAC); no book-a-call; no VC path beyond one "VC Portco Support" card. Named clients from the brief that are missing from the strip: Trojan, Accountable, Spire Labs, Atum, Thea. Logos that are in the strip but not on the brief's confirmed list (Bagel, Jupiter, Monkey Tilt, Perena, Orca) should be checked with Fin before reuse.

**Mobile (390px):**

![](screenshots/01-agora-home-mobile.jpg)
![](screenshots/01-agora-home-mobile-full.jpg)

- The header overflows. The logo is not visible, "[ HOME ]" wraps onto two lines, "[ VIEW_JOBS ]" is clipped at the right edge, and "[ BLOG ]" and the hamburger sit at x=415 to 548, off-screen. The page doesn't scroll sideways because `overflow-x-hidden` hides the problem rather than fixing it. The hamburger button has no click handler, so mobile users have no menu.
- The page is 11,713px tall, about 14 screens.
- The logo marquee uses 160x192px tiles, so only about 2 logos are visible at once with large gaps between them.
- FlowingHub labels collide at 390px ("GITHUBTELEGRAMALPHA…" runs together) and are 10px. Other 10px text: the activity feed, wallet hashes and "SIGNAL: LIVE" badges.
- Tap targets under 44px: nav "VIEW_JOBS" and "BLOG" (24px tall), the hamburger (24x24), footer social icons (24x24), `READ_REPORT` (16px tall) and "Learn more" (24px).

## Page: Jobs (`/jobs`)

![](screenshots/01-agora-jobs-desktop.jpg)
![](screenshots/01-agora-jobs-desktop-full.jpg)
![](screenshots/01-agora-jobs-mobile.jpg)

**Purpose:** list open roles and take applications.

**Structure:** H1 "Open Positions" (with a character-scramble "decrypt" animation) → sub "Advance your career. Browse top openings from industry-leading web3 projects today." → `[ OPEN_POSITIONS ]` label → 3-column card grid with 11 roles (Founding Engineer, Sr Golang Engineer, Marketing Lead, Staff Rust Backend Engineer, Quantitative Analyst, Founding Rust Engineer, Staff Backend Engineer, Senior Frontend Engineer, Backend Engineer, Onchain Vault Manager, Fractional CTO) → footer. The cards fade and slide in one after another.

**Card:** employment type, title, decorative lightning icon, location, salary, a 3-line description, up to 3 tags (10px), `[ APPLY ]` and "Learn more".

**Job detail** (modal, no URL change):

![](screenshots/01-agora-job-detail-mobile.jpg)

Type, title, location, salary/equity, "Posted 2 days ago", tags, Role Overview, Key Responsibilities, "APPLY NOW". The client is anonymised as "[REDACTED]".

**Apply** (modal "Signal Submission"):

![](screenshots/01-agora-apply-modal-desktop.jpg)
![](screenshots/01-agora-apply-modal-mobile.jpg)

`SYNC_GITHUB_IDENTITY` ("verify technical signal to bypass manual form"), or Full Name*, Email*, Professional URL (LinkedIn/GitHub), "Briefly describe your core contribution to a Tier 1 protocol…", CV upload (required in code: "Attach your CV as a PDF or DOCX file"), and `SUBMIT_SIGNAL`. Fields use placeholders only, with no visible labels. Not submitted, as instructed.

**Friction in the candidate journey (find → apply → track):**

- **Find:** there is no search (the brief requires search only). Eleven cards, each about 400px tall, means about 5,200px of scrolling on mobile. The descriptions are clipped. Salary is often "Competitive". The Marketing Lead card shows a raw LaTeX artifact ("from $0\rightarrow1$"). The homepage's "Real time roles" shows different, fake roles, which is confusing.
- **Detail:** a modal with no URL can't be bookmarked, shared, indexed, deep-linked from LinkedIn/X posts, or used as a private unlisted link. The back button leaves the page.
- **Apply:** GitHub is offered instead of the Google sign-in in the brief. The CV is mandatory even when a LinkedIn URL is given. The free-text prompt assumes crypto ("Tier 1 protocol"), which shuts out quant and fintech candidates. The terminal labels are cryptic.
- **Track:** there are no candidate accounts, confirmation page or status view. Once a candidate submits, they have nothing to come back to.

**Mobile:** single column, readable body text. The nav overflow is the same as on Home. Tags are 10px. "Learn more" is 20px tall. `[ APPLY ]` is 38px tall. The apply modal fits the 390px screen well.

## Page: For employers (`/for-employers`), orphaned

![](screenshots/01-agora-for-employers-desktop-full.jpg)
![](screenshots/01-agora-for-employers-mobile.jpg)

**Structure:** Hero "Build Your Vision with Elite Web3 Talent" + "Request a Consultation" (anchor to `#contact`, the footer) → "Our Recruitment Services": Expert Sourcing, Rigorous Vetting, Strategic Partnership → "The Agora Advantage": three bullets plus an image that fails to load (`/why-partner-with-us.webp` returns 404, so the alt text shows) → footer.

**Assessment:** this is the closest thing to a plain "what we do" page, but it is generic agency copy with no proof, no offers, no named clients and no contact method. It uses a different visual language from the rest of the site (a solid blue button, a teal band). Nothing in the nav or on the homepage links to it, so visitors are unlikely to find it. The 280px hero with a 4-line H1 on mobile pushes all the content below the fold.

## Page: 404

![](screenshots/01-agora-404-desktop.jpg)

The stock Next.js "404 | This page could not be found." with no links back to jobs or contact. Every common guess (`/about`, `/contact`, `/blog`, `/candidates`) ends here.

## Company journey (land → trust → enquire)

1. **Land:** the hero gives no plain answer to "what is this?". "Talent infrastructure" could be a job board, an ATS or a protocol. Both company-facing CTAs are disabled.
2. **Trust:** the logo strip is the only real trust signal, and it comes after the empty space under the hero. Everything else is unverifiable claims or decorative animation. There are no people, case studies, testimonials or numbers from the brief, and the fake activity feed undermines credibility.
3. **Enquire:** the only route is a Telegram link to a personal account in the 10th section. There is no calendar, form, email or phone. A VC or a head of talent at a trading firm has no way to act.

## Keep / Change / Remove

| Element | Verdict | Why |
|---|---|---|
| Scrolling client-logo strip | **Keep** | Confirmed by Fin. Change: move it directly under the hero, use smaller tiles (about 40px logo height), add real alt text, confirm the logo list against the brief's named clients and add Accountable, Atum, Thea, Trojan and Spire Labs |
| Job card fields (type, title, location, comp/equity, summary, tags) | **Keep** | Good information model. Change: list rows or compact cards, larger tags, no stagger animation, cleaned descriptions |
| Anonymised job detail (Role Overview, Responsibilities, [REDACTED] client) | **Keep**, change | Move it to its own URL (`/jobs/[slug]`) so jobs can be shared, indexed and sent privately as unlisted pages |
| Apply flow basics (name, email, URL, CV, closed/unavailable handling) | **Keep**, change | Add optional Google sign-in, make it CV *or* LinkedIn/X URL, use visible labels and plain-English buttons, add a confirmation page and an application tracking view |
| Research articles (3 Medium posts) | **Keep**, change | Seed for an on-site Insights section instead of Medium links |
| FAQ accordion | **Keep**, change | Split it into company and candidate FAQs on their own pages, rewrite to match the positioning, fix typos and heading levels |
| Hero headline and meta ("High-Fidelity Talent Infrastructure") | **Change** | Replace with a plain statement: technical recruiters for crypto, quant and fintech |
| `[ ACCESS_TALENT ]` CTAs (nav, hero, Hiring with us) | **Change** | Make them the working "Book a call" primary CTA with a 3-field form fallback |
| `/for-employers` | **Change** | Rebuild as "For companies" with early-stage and scaling paths, link it from the nav, fix the image |
| Telegram as the only contact | **Change** | Keep it as a secondary option next to booking and email |
| Mobile header | **Change** | A working hamburger or drawer, the logo visible and linked home, and 44px tap targets |
| Stats bar (150+, $2B+, 10K+), "top 1%", "top 0.1%" | **Change** | Replace with the confirmed proof only: 55 placements, 3-week average time to hire, 97% retention, 6 heads of engineering |
| Footer | **Change** | Add page links, contact, locations, jobs and privacy |
| Terminal vocabulary (`SUBMIT_SIGNAL`, `SYNC_GITHUB`, "Initialize connection", bracketed nav) | **Remove** | Gimmicky and unclear; conflicts with "formal, modern, minimal" |
| Animated beams hero, FlowingHub diagram, LaserStream fake feed, signal radar | **Remove** | Decorative, slow on mobile, and the fake activity hurts credibility |
| "Real time roles" fake query table | **Remove** | Contradicts the real jobs list. Show 3 to 5 real roles instead |
| "Decrypting" Jobs H1 and fade-in or staggered cards | **Remove** | Fin dislikes fade-in text |
| "Scaling infrastructure" (Strategic Fundraising etc.) | **Remove** | Not the offer. Fold VC support into the early-stage offer copy |
| Hirechain / referrer bounty copy (code) | **Remove** | Not the current business model |
| Full-height hero plus 128px gap before the logos | **Remove** | Excess blank space |

## Sources

- https://agora4.xyz/ (home, live, 3 Dec 2026)
- https://agora4.xyz/jobs
- https://agora4.xyz/for-employers
- https://agora4.xyz/about (404 sample); /contact, /blog, /candidates, /sitemap.xml, /robots.txt (all 404)
- https://agora4.xyz/why-partner-with-us.webp (404, broken image)
- https://medium.com/@agora4xyz (blog link target)
- Repo: `src/app/page.jsx`, `src/app/jobs/jobs-board.jsx`, `src/app/for-employers/page.jsx`, `src/components/common/Header.jsx`, `Footer.jsx`, `SignalSubmissionModal.tsx`, `TheHandshake.jsx`, `Accordion.jsx`, `TalentPortal.jsx`
- Screenshots: `docs/ui-research/screenshots/01-agora-*.jpg` (18 files)
