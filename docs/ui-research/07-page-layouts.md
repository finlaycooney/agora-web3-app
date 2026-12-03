# 07 · Page layouts (section by section)

Phase 2 synthesis, 3 Dec 2026, for the recommended **proof-led** direction (see 07a-structural-directions.md). Wireframes for every page below are in `wireframes/` (open `wireframes/index.html`).

References: **01** = 01-current-site.md, **02** = 02-competitors.md, **03** = 03-references.md, **04** = 04-patterns.md, **05** = 05-audiences.md. "§" names the heading in that file. Efferd blocks follow the mapping in 03 §Mapping: Agora page types to Efferd blocks. (F) = free, (P) = Pro, **Build** = no Efferd block fits; compose from shadcn primitives in Efferd's bordered, hairline style.

## Key findings / rules that apply to every page

- **Say what Agora does in the first screen, then prove it immediately.** Every company page opens with a plain sentence and puts proof (logos, numbers or a named case) within the first 900px of a 1440px screen (03 §Patterns to borrow 1 to 3; 02 §Gaps 1).
- **One primary CTA per audience:** "Book a call" for companies, "Apply" for candidates. The 3-field form is always one click from "Book a call" (00-brief, Conversions; 04 §6).
- **No motion except the logo strip.** No fade-ins, number tickers, typewriters or carousels (03 §Patterns to avoid 2 to 4; 02 §Key findings, last bullet). The strip itself is slow, pauses on hover, stops for `prefers-reduced-motion` and becomes a static grid on mobile (Q2).
- **Tight spacing.** Section padding about 48 to 64px desktop, 32 to 40px mobile; no full-height hero; no empty framed columns from the Efferd demos (03 §Part A, Observations; 01 §Key findings, blank space).
- **Sections that depend on missing content (testimonials, team photos) are built hideable**, so the page never ships with an empty-looking placeholder (05 §Where audiences conflict, last row).
- **Copy is factual, not self-describing.** Headings state what the section shows ("Teams we've hired for", "How a search runs"), not adjectives (03 §Patterns to avoid 7). Avoid RecruitBlock's identical clipped-declarative heading rhythm (02 §RecruitBlock, point 2).

Global header (Efferd Header 1 (F); Header 3 (F) if the dropdown needs nested menus) and footer (Footer 2 (F)) are described in 06-information-architecture.md.

---

## 1. Home `/`

Audience: founders first (P), everyone else secondary (05 §Page × audience matrix).

| # | Section | What it does and content needed | CTA | Why | Efferd |
|---|---|---|---|---|---|
| 1 | Hero | One plain H1: technical recruiters for crypto, quant and fintech. One sub line: founder-led searches, two offers, London/NYC/Chicago/APAC. No image. Height set by content (about 360 to 420px), not the viewport | **Book a call** (primary) · See open roles (secondary) | 03 §Borrow 1, 9; 05 §1 First 10 seconds; 01 §Key findings (H1 says nothing) | Hero 3 (F) layout, text only, no gradient or screenshot |
| 2 | Client logo strip | Labelled "Teams we've hired for". Confirmed clients only (Q3). Slow scroll, pause on hover, static on mobile and for reduced motion | none | 00-brief (keep strip); 03 §Borrow 2; 04 §7 Trust sections | Logo Cloud 3 (F) |
| 3 | Numbers row | 4 static cells: 55 placements · 3 weeks average time to hire · 97% probation retention · 6 heads of engineering placed this year. Small footnote: "100+ across the founders' careers" | none | 02 §Traditional agencies (Kore1 stat band); 03 §Borrow 3 | **Build** (4-cell ruled grid like Features 1 (F)) |
| 4 | Two offers | Two equal cards: Early-stage (hiring advice and first key hires, VC-intro model) and Scaling teams (delivery-focused hiring). 3 to 4 bullets each | "Early-stage hiring →" · "Scaling teams →" | 00-brief (two offers shown separately); 02 §Gaps 3; 05 §Where audiences conflict | Features 3 (F), two columns |
| 5 | How Agora works | 4 short points: founder-led (the people who pitch run the search) · crypto × TradFi/quant crossover · shortlist quality and speed · no profile spamming | none | 00-brief, Positioning; 02 §Gaps 2, 4 | Features 1 (F), text-led |
| 6 | Case studies | Atum flagship card (wide) + Accountable and Thea.ai short cards. Each shows client, stage, roles filled, one metric once confirmed | "Read the Atum case study →" · "All case studies" | 05 §1 Before converting; 04 §7; 02 §Key findings (named-client proof) | **Build** (or Blogs 2 (F) card grid) |
| 7 | Testimonial | One named quote: name, title, company, photo/logo, links to its case study. Hidden until a quote is approved | "Read the case study →" | 04 §7 Trust sections; 02 §Bull Moose (testimonial → case study) | Testimonials 1 (F) |
| 8 | Who runs your search | 2 to 3 founder cards: photo, name, role, one-line focus. Hidden until bios and photos exist | "Meet the team →" | 02 §Gaps 2; 04 §6 (named founders next to CTA) | Team 2 (F), compact |
| 9 | Open roles preview | Candidate band, visually separate. 5 latest live roles as rows (title · anonymised company line · salary · location), live count | "See all [N] roles" · "Send us your profile" | 05 §Where audiences conflict (persistent jobs path); 01 §Keep/Change/Remove (replace fake roles table) | **Build** (Blogs 1 (F) row style) |
| 10 | Insights | 3 latest posts, mono date, title, one line | "All insights →" | 03 §Part B, Writing as proof; 05 §3 VCs | Blogs 1 (F) |
| 11 | Closing CTA | "Hiring for crypto, quant or fintech?" Book a call; "or send a short note" opens 3-field form | **Book a call** · Send a note | 04 §6; 02 §Gaps 5 | CTA 2 (F) (CTA 14 (P) has calendar/email buttons) |
| 12 | Footer | See 06 | | 01 §Keep/Change/Remove (footer) | Footer 2 (F) |

Not included on Home: FAQ (moved to the offer and candidate pages, 01 §Keep/Change/Remove), VC section (lives on early-stage, Q6), process steps (on offer pages).

## 2. Jobs list `/jobs`

Audience: senior engineers, quants, juniors (P). Utility page: no sales copy (05 §Where audiences conflict).

| # | Section | What it does and content needed | CTA | Why | Efferd |
|---|---|---|---|---|---|
| 1 | Page head | H1 "Open roles", one line ("Crypto, quant and fintech roles we're hiring for now"), links to /candidates and /apply | "How we work with candidates →" | 04 §1 Layout | **Build** |
| 2 | Search | One input (searches title, company line, location, sector), live count "[N] roles", "Get new roles by email" link (Q23). Query in URL. Sticky on mobile scroll | none | 00-brief (search only); 04 §1 Search | **Build** (shadcn input) |
| 3 | Role list | One row per role: title · anonymised company line · salary range · location · work mode · sector tag · posted. Whole row clickable. No cards, no stagger animation | Row → job detail | 04 §1 Row anatomy; 01 §Page: Jobs (cards 400px tall) | **Build** (Blogs 1 (F) row style) |
| 4 | No results state | "No roles match 'x'", query kept, Clear search, then "Send us your profile" and "Email me when a matching role opens", then 3 recent roles | Send us your profile | 04 §1 No results | **Build** |
| 5 | Trust note | "Client names are shared after a first call" + authenticity line (Q14) + "No charge to candidates" | none | 02 §Key findings (Odiin line); 03 §Borrow 8 | **Build** |
| 6 | Footer | | | | Footer 2 (F) |

## 3. Job detail `/jobs/[slug]`

Audience: candidates (P). Treated as a landing page because most candidates arrive here first (05 §Key findings).

| # | Section | What it does and content needed | CTA | Why | Efferd |
|---|---|---|---|---|---|
| 1 | Breadcrumb + H1 | "Jobs / [Role]", role title, anonymised company line | Share (copy link) | 04 §2 Order of content | **Build** |
| 2 | Fact box | Salary range, location / remote regions, work mode, type, sector, posted. Right column on desktop, sticky; above the description on mobile | **Apply** | 04 §2; 03 §Mapping (sticky apply card) | **Build** |
| 3 | About the company | 2 to 4 sentences from `anonymousDescription`: stage, funding band, product, team size, why the role exists. Note "Client name shared after a first call" | none | 04 §2 point 5; 05 §Where audiences conflict (anonymity vs trust) | **Build** |
| 4 | Role body | What you'll do / what you'll bring / nice to have | none | 04 §2 | **Build** (prose) |
| 5 | How the process works | 4 steps: call with Agora → client intro → interviews → offer, plus "you can track every step" | none | 04 §2 point 7 | **Build** |
| 6 | Who runs this search | Recruiter or founder card: photo, name, LinkedIn (Q26) | none | 04 §2 point 8; 02 §Gaps 2 | Team 2 (F) single row |
| 7 | About Agora (compact) | One line on what Agora does, logo row (static), no profile spamming | "How we work with candidates →" | 05 §Where audiences conflict (most candidates never see Home) | Logo Cloud 1 (F) static |
| 8 | Apply again + similar roles | Repeat Apply, then 2 to 3 similar rows | **Apply** | 04 §2 point 9 | **Build** |
| 9 | Mobile sticky apply bar | 56 to 64px bar: salary left, Apply right; hidden when inline Apply is on screen | **Apply** | 04 §2 Mobile | **Build** |

SEO: JobPosting JSON-LD with `hiringOrganization.name = "confidential"` for stealth clients (04 §2 SEO).

## 4. Private job page `/jobs/p/[token]`

Same template as job detail, with these differences (04 §5; 05 §Where audiences conflict):

| # | Section | Difference from job detail | Why | Efferd |
|---|---|---|---|---|
| 0 | Confidential banner (top, full width) | "Confidential role, shared with you directly. Please don't forward." Expiry date if set | 04 §5 Page design | **Build** |
| 1 | Header | Same header; the role is not listed anywhere else | 04 §5 | Header 1 (F) |
| 2 | Breadcrumb | Removed (no route back to a list it isn't on); replaced by "Shared by [recruiter name]" | 04 §5 | **Build** |
| 3 to 8 | Fact box, company, body, process, recruiter, About Agora | Same | | as job detail |
| 9 | Similar roles | Removed (keeps the page focused; avoids leaking context) | 04 §5 | |
| 10 | Authenticity line | Shown prominently: "Agora only contacts you from [@domain]" (Q14) | 03 §Borrow 8 | **Build** |
| 11 | Expired / revoked state (410) | "This role is no longer available" + "Talk to us about similar roles" + Send us your profile | 04 §5 Expiry | Not Found 1 (F) adapted |

Technical: noindex meta + header, no JobPosting, not in sitemap, `Referrer-Policy: no-referrer`, generic OG preview, no third-party scripts.

## 5. For companies: early-stage `/companies/early-stage`

Audience: founders (P) and VCs (P), heads of talent (S).

| # | Section | What it does and content needed | CTA | Why | Efferd |
|---|---|---|---|---|---|
| 1 | Offer switch | Two tabs: Early-stage (active) / Scaling teams | | 06 Secondary nav | **Build** |
| 2 | Hero | H1 on first key hires and hiring advice for early-stage teams; sub line on founder-led and the VC-intro model | **Book a call** | 00-brief Positioning; 05 §1 | Hero 3 (F), text only |
| 3 | Logo strip | Early-stage clients first (Q10) | none | 05 §Where audiences conflict (logo ordering) | Logo Cloud 3 (F) |
| 4 | What you get | 3 to 4 points: hiring advice before the first hire, first key technical hires, founder-led search, no profile spamming | none | 00-brief Positioning | Features 3 (F) |
| 5 | How a search runs | Numbered steps (brief → shortlist → interviews → offer), with "3 weeks average time to hire" against the timeline | none | 02 §Traditional agencies (Kore1 4-step process); 03 §Mapping (process: Build) | **Build** |
| 6 | Working with VCs and portfolios | The model: VC intros → deal sourcing → team build, in 3 steps. Maven11 named only once Q9 is answered | "Talk to us about your portfolio" (book a call) | 05 §3 VCs; 02 §Eos (VC model, closest analogue) | Features 1 (F) |
| 7 | Case study | Atum feature (fact box + 2 lines) + Thea.ai short card | "Read the Atum case study →" | 05 §1 Proof they need | **Build** |
| 8 | Testimonial | Founder quote (Atum or Thea.ai). Hideable | | 04 §7 | Testimonials 1 (F) |
| 9 | FAQ | Terms (contingency wording, Q5), exclusivity, speed, how candidates are approached. No prices | | 01 §Keep/Change/Remove (split FAQ); 02 §Plexus (FAQ answers buyer questions) | FAQs 2 (F) |
| 10 | Book a call + form | Inline calendar left, 3-field form right (desktop); button + form stacked (mobile) | **Book a call** · Send | 04 §6 | Contact 4 (F) + **Build** calendar embed |

## 6. For companies: scaling teams `/companies/scaling`

Audience: heads of talent at trading firms and later-stage companies (P), founders (S). More numbers, less story (05 §5).

| # | Section | What it does and content needed | CTA | Why | Efferd |
|---|---|---|---|---|---|
| 1 | Offer switch | Early-stage / Scaling teams (active) | | 06 | **Build** |
| 2 | Hero | H1 on delivery-focused hiring for scaling crypto, quant and fintech teams; sub line on markets and locations | **Book a call** · Send a brief (form) | 05 §5 First 10 seconds | Hero 3 (F) |
| 3 | Numbers row | Same 4 confirmed numbers, placed in the hero fold | none | 05 §5 Proof they need | **Build** |
| 4 | Logo strip | Later-stage and trading logos first (Q10) | | 05 §Where audiences conflict | Logo Cloud 3 (F) |
| 5 | Markets covered | Three columns: Crypto · Quant · Fintech, each with typical roles [Placeholder] | none | 03 §Borrow 10 (Aspen practice areas, structure only) | Features 3 (F) |
| 6 | How delivery works | Steps + what you get each week (shortlist, feedback loop) [Placeholder: Fin to confirm process] | none | 05 §5 Before converting | **Build** |
| 7 | Case study | Accountable (about 5 hires) as the multi-hire example | "Read the Accountable case study →" | 05 §5 Proof | **Build** |
| 8 | Testimonial | Accountable or Reya quote. Hideable | | 04 §7 | Testimonials 1 (F) |
| 9 | FAQ | Terms, exclusivity, locations, volume hiring | | 05 §5 | FAQs 2 (F) |
| 10 | Book a call + form | As early-stage; form may be the preferred route here | **Book a call** · Send | 05 §5 Action we want | Contact 4 (F) |

## 7. For candidates `/candidates`

Audience: senior engineers, quants and juniors (P). Low-friction tone, no sales copy.

| # | Section | What it does and content needed | CTA | Why | Efferd |
|---|---|---|---|---|---|
| 1 | Hero | H1 on how Agora works with engineers and quants; open to all | **See open roles** · Send us your profile | 05 §2, §4; 00-brief (open to all) | Hero 3 (F) |
| 2 | How we work with you | 4 points: we never send your profile without asking · you can see the status of every application · the people who run the search talk to you · client name shared after a first call | none | 02 §Gaps 6, 9; 05 §2 Before converting | Features 1 (F) |
| 3 | Latest roles | 5 rows, same as Home section 9 | "See all roles" | 03 §Mapping (shared with Home) | **Build** |
| 4 | What happens after you apply | The 5 candidate-facing statuses as a horizontal stepper (vertical on mobile) | "Sign in to track applications" | 04 §4 | **Build** |
| 5 | Candidate testimonial | Named candidate quote. Hideable | | 05 §2 Proof | Testimonials 1 (F) |
| 6 | FAQ | Privacy, screening, crossing from TradFi/Web2 into crypto, juniors welcome, no charge | | 01 §Keep/Change/Remove (FAQ); 05 §4 Juniors | FAQs 1 (F) |
| 7 | CTA | Send us your profile / Sign in | Send us your profile | 05 §2 Action | CTA 2 (F) |

## 8. Apply and sign-in `/jobs/[slug]/apply`, `/apply`, `/sign-in`

One page, about 5 inputs, no forced account (04 §3).

| # | Section | What it does and content needed | CTA | Why | Efferd |
|---|---|---|---|---|---|
| 1 | Role summary | Role title, company line, salary, location (or "General profile" on /apply). Link back to the role | | 04 §3 | **Build** |
| 2 | Google option | "Continue with Google" prefills name and email | Continue with Google | 00-brief Apply flow | Auth 2 (F) social button |
| 3 | Email form | Full name · Email (required if no Google) · Profile: Upload CV **or** LinkedIn/X URL (one is required) · Optional note. Visible labels | **Submit application** | 00-brief Apply flow; 04 §3; 01 §Page: Jobs (CV forced today) | **Build** inside Auth 3 (F) card |
| 4 | Consent line | Privacy link, "We never send your profile to a client without asking you" | | 02 §Gaps 6 | **Build** |
| 5 | Side panel (desktop) | What happens next: 3 steps + "track it from your account" | | 04 §3 Confirmation | **Build** |
| 6 | Confirmation state | "Application sent for [Role]", what happens next, magic-link sent, Track / Browse roles | Track your application | 04 §3 Confirmation | **Build** |

`/sign-in` is the same card with only Google + email magic link (Auth 3 (F)).

## 9. Application tracking `/account/applications`

| # | Section | What it does and content needed | CTA | Why | Efferd |
|---|---|---|---|---|---|
| 1 | Account bar | My applications · Profile · Sign out | | 03 §Mapping (no sidebar) | App Shell 1 (F), simplified |
| 2 | Page head | H1 "My applications", count, "Updated" marker explanation | Browse roles | 04 §4 | **Build** |
| 3 | Application cards | Per application: status label first, role, company line, date applied, stepper with dates (Received → In conversation with Agora → Interviewing with the client → Offer stage → Placed), next-step line, recruiter name and contact, Withdraw link | Withdraw · View role | 04 §4 statuses table | **Build** |
| 4 | Closed applications | Greyed: Not progressing / Withdrawn / Role closed, with "Keep me in mind" toggle | Similar roles | 04 §4 | **Build** |
| 5 | Profile prompt | CV on file, email preferences, delete account | Edit profile | 03 §Mapping (Settings 1/4) | Settings 4 (F) |

## 10. Case study `/case-studies/atum` (and index `/case-studies`)

Index: 3 cards (Atum wide, Accountable, Thea.ai), Blogs 2 (F). Long form:

| # | Section | What it does and content needed | CTA | Why | Efferd |
|---|---|---|---|---|---|
| 1 | Breadcrumb + outcome headline | States the outcome with a real figure once confirmed | | 04 §7 Case study template | **Build** |
| 2 | Metrics rail | 2 to 4 numbers (hires, time to first hire, roles, retention). Left rail desktop, 2x2 grid mobile | | 04 §7 (Stripe stat rail) | **Build** |
| 3 | Fact box | Client, stage, sector, region, roles filled, offer type | | 04 §7 | **Build** |
| 4 | Summary | 3 bullets before any prose | | 04 §7 (Vercel summary) | **Build** |
| 5 | Challenge / Approach | 1 to 3 short paragraphs each | | 04 §7 | **Build** (prose) |
| 6 | Pull quote | Founder quote, name, title, photo | | 04 §7; 02 §Bull Moose | Testimonials 1 (F) |
| 7 | Outcome + roles placed | Paragraph + list of titles | | 04 §7 | **Build** |
| 8 | CTA + related | "Hiring for something similar?" + 2 case study cards | **Book a call** | 04 §7 point 6 | CTA 2 (F) + Blogs 2 (F) |

## 11. About and team `/about`

| # | Section | What it does and content needed | CTA | Why | Efferd |
|---|---|---|---|---|---|
| 1 | Intro | Short plain statement of who Agora is and the markets; no hero band | | 04 §7 Team page; 03 §Avoid 6 | **Build** (prose) |
| 2 | Numbers row | Reused from Home, plus 100+ across the founders' careers | | 03 §Mapping (story + numbers) | **Build** |
| 3 | Founders | Larger cards: photo, name, role, 2 to 3 sentence bio, LinkedIn/X, "Book a call with [name]" | Book a call with [name] | 04 §7 Team page; 02 §Gaps 2 | Team 9 (P) or Team 3 (F) |
| 4 | Team | Grid: photo, name, role, one-line focus | | 04 §7 | Team 2 (F) or Team 3 (F) |
| 5 | Where we work | London · New York · Chicago · APAC (wording Q16) | | 00-brief Positioning | Contact 1 (F) strip |
| 6 | How we work (principles) | Founder-led, no profile spamming, shortlist quality. Factual, not adjectives | | 03 §Avoid 7 | Features 1 (F) |
| 7 | CTA | Book a call / See open roles | **Book a call** | | CTA 2 (F) |

## 12. Insights list `/insights` and article `/insights/[slug]`

List:

| # | Section | What it does and content needed | CTA | Why | Efferd |
|---|---|---|---|---|---|
| 1 | Page head | H1 "Insights", one line on the market data published | | 03 §Part B, Writing as proof | **Build** |
| 2 | Featured | Latest report, larger row | Read | | Blogs 1 (F) |
| 3 | List | Rows: mono date · title · market tag (Crypto / Quant / Fintech) · read time | | 03 §Borrow 6 | Blogs 1 (F) |
| 4 | Subscribe / CTA | Optional email updates (Q25) + Book a call | | 05 §3 VCs (share insights) | CTA 5 (F) or CTA 2 (F) |

Article:

| # | Section | What it does and content needed | CTA | Why | Efferd |
|---|---|---|---|---|---|
| 1 | Header | Breadcrumb, title, author, date, market tag | | 03 §Part B (mono metadata) | **Build** |
| 2 | Key takeaways | 3 bullets first | | 04 §7 (summary-first pattern) | **Build** |
| 3 | Body + charts | Prose column about 680px, chart blocks, data source notes | | 03 §Mapping (article: Build) | **Build** (typography prose) |
| 4 | Author card | Name, role, photo | Book a call with [name] | 02 §Gaps 2 | Team 2 (F) row |
| 5 | Related + CTA | 3 related insights, "Hiring in this market?" | **Book a call** | | Blogs 1 (F) + CTA 2 (F) |

## 13. Contact / book a call `/contact`

| # | Section | What it does and content needed | CTA | Why | Efferd |
|---|---|---|---|---|---|
| 1 | Left column | H1 "Talk to a founder", 3 bullets on what the call covers, named founders (small avatars), 3 proof numbers | | 04 §6 Recommendation | Contact 4 (F) |
| 2 | Right column | Inline booking calendar (30 min) | **Book a call** | 04 §6; 02 §Gaps 5 | **Build** (Calendly/Cal.com embed, Q15) |
| 3 | Fallback form | "Prefer to write?" Name · Work email · What are you hiring for? | **Send** | 00-brief (3-field fallback); 04 §6 | Contact 5 (F) form |
| 4 | Other routes | Email address, Telegram (Q17), LinkedIn | | 01 §Keep/Change/Remove (Telegram as secondary) | Contact 1 (F) strip |
| 5 | Candidate redirect | "Looking for a role? See open roles" | See open roles | 02 §Odiin (shared forms confuse audiences) | **Build** |

Mobile: no inline calendar mid-page. "Book a call" opens a full-screen booking step; the form sits directly under the button (04 §6 Mobile).

## Sources

00-brief.md; 01 §Key findings, §Page: Home, §Page: Jobs, §Keep/Change/Remove; 02 §Key findings, §Gaps Agora can own, §Bull Moose, §Plexus, §Odiin, §Eos, §RecruitBlock, §Kore1; 03 §Mapping, §Part B, §Patterns to borrow, §Patterns to avoid; 04 §1 to §7; 05 §1 to §5, §Where audiences conflict, §Page × audience matrix.
