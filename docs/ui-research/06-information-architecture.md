# 06 · Information architecture

Phase 2 synthesis, 3 Dec 2026. Built on the approved brief (`00-brief.md`) and research files 01 to 05. File references use short codes: **01** = 01-current-site.md, **02** = 02-competitors.md, **03** = 03-references.md, **04** = 04-patterns.md, **05** = 05-audiences.md.

## Key findings / recommendation

- **Five top-level nav items plus one button:** For companies ▾ · Jobs · Case studies · Insights · About, then **Book a call** (button) and a quiet **Sign in** text link. This sits in the 2 to 5 item range used by credible small firms (03 §Part B, Nav length) and keeps "Book a call" visible on every page (02 §Gaps 5).
- **"For companies" is the only dropdown**, with two children: Early-stage and Scaling teams. The brief wants the two offers shown separately, and heads of talent are served by a clear "scaling teams" path, not a homepage slot (00-brief, Audiences).
- **"For candidates" is not in the top bar.** Candidates are audience 2, and the item they actually use is "Jobs" (05 §Where audiences conflict). The candidate page is linked from the top of the Jobs page, the homepage candidate band, the mobile menu and the footer. If Fin prefers it in the top bar, it replaces "Insights" (see 09-open-questions.md).
- **Every job has its own URL** (`/jobs/[slug]`), and confidential roles get an unguessable token URL (`/jobs/p/[token]`) that is `noindex`, excluded from the sitemap and has no JobPosting schema (04 §5). The current site opens jobs in a modal with no URL (01 §Key findings).
- **Candidate account pages live under `/account/`**, with `/account/applications` as the landing page after sign-in. Sign-in is a magic link or Google; there is no password (04 §3, §4).
- **Fin edits through two tools:** a CMS for case studies, insights, team, testimonials, logos, FAQs and site-wide numbers; the staff UI (built separately) for jobs, private links and application statuses (00-brief, Constraints).

## Sitemap

```
agora4.xyz
├── /                                   Home
├── /companies                          (dropdown parent; no page, or 301 to /companies/early-stage)
│   ├── /companies/early-stage          For companies: early-stage (incl. "Working with VCs" section)
│   └── /companies/scaling              For companies: scaling teams
├── /candidates                         For candidates
├── /jobs                               Jobs list (search only, ?q= in URL)
│   ├── /jobs/[slug]                    Job detail (anonymised, public, JobPosting schema)
│   │   └── /jobs/[slug]/apply          Apply to this role (sign-in optional)
│   └── /jobs/p/[token]                 Private unlisted job page (noindex, no schema, not in sitemap)
│       └── /jobs/p/[token]/apply       Apply via private link (tagged to the link)
├── /apply                              General profile: "send us your profile" with no specific role [pending Q7]
├── /sign-in                            Google or email magic link (candidates only)
├── /account
│   ├── /account/applications           Application tracking (signed in)
│   └── /account/profile                CV / links / email prefs / delete account
├── /case-studies                       Case studies index (3 at launch)
│   └── /case-studies/[slug]            Case study (Atum long form; Accountable, Thea.ai short)
├── /insights                           Insights index (list, newest first)
│   └── /insights/[slug]                Article / market report
├── /about                              About + team (team is a section, not a separate page)
├── /contact                            Book a call + 3-field form + email / Telegram
├── /privacy  /candidate-privacy  /terms  /cookies
├── /sitemap.xml  /robots.txt           (both 404 today, 01 §Key findings)
└── 404 / 410                           410 for expired or revoked private links and closed roles
```

Not proposed: separate VC page (section on early-stage page instead, pending Q6), separate team page, pricing page (no pricing, 00-brief), per-location SEO pages (RecruitBlock and Kore1 pattern, 02 §RecruitBlock, §Kore1), job filters (search only, 00-brief).

## Primary navigation

| Position | Item | Target | Why |
|---|---|---|---|
| 1 | For companies ▾ | Early-stage · Scaling teams | Client-first; two offers shown separately (00-brief; 05 §5 Heads of talent) |
| 2 | Jobs | /jobs | Most-used candidate route; persistent nav item (05 §Where audiences conflict) |
| 3 | Case studies | /case-studies | Founders and heads of talent both need proof before booking (05 matrix) |
| 4 | Insights | /insights | "Well-informed" is one of Fin's three words; replaces the Medium link (01 §Keep/Change/Remove) |
| 5 | About | /about | Founder-led searches need visible people (02 §Gaps 2) |
| Utility | Sign in | /sign-in, or /account/applications when signed in | Tracking is a must-have; a text link keeps it out of the client path |
| CTA | **Book a call** | Opens booking modal on desktop; /contact on mobile | Primary company conversion (00-brief, Conversions; 04 §6) |

**Mobile (390px):** logo left, "Book a call" small button and a "Menu" button right. The menu is a full-height drawer with no animation, listing: Early-stage, Scaling teams, Jobs, For candidates, Case studies, Insights, About, Contact, Sign in. Tap targets 44px minimum (fixes the broken mobile header, 01 §Page: Home, Mobile).

## Secondary navigation

- **Jobs pages:** a line under the H1: "New to Agora? How we work with candidates →" (/candidates) and "Send us your profile →" (/apply).
- **For companies pages:** a two-tab switch at the top (Early-stage | Scaling teams), so a visitor on the wrong offer can jump across in one tap.
- **Case study and insight pages:** breadcrumb (Case studies / Atum), "Next case study" or "More insights" at the end.
- **Account pages:** a slim top bar with "My applications · Profile · Sign out". No sidebar (03 §Mapping, Application tracking).

## Footer

Four link columns plus a bottom bar (Efferd Footer 2 (F), 03 §Mapping):

| Companies | Candidates | Agora | Legal |
|---|---|---|---|
| Early-stage | Jobs | About and team | Privacy |
| Scaling teams | For candidates | Insights | Candidate privacy |
| Case studies | Send us your profile | Contact | Terms |
| Book a call | My applications | LinkedIn · X | Cookies |

Bottom bar: "London · New York · Chicago · APAC" (wording pending Q16), "© [legal entity]", and an authenticity line: "Agora only contacts candidates from [@domain] addresses and never asks for payment" (pending Q14; pattern from 03 §Borrow 8 and 02 §RecruitBlock).

## URL rules

- Lowercase, hyphenated, no trailing slash, no IDs in public URLs except the private token.
- `/jobs/[slug]` = `role-title-location-shortid` (e.g. `senior-rust-engineer-london-7f3k`). The short id prevents collisions when the same title repeats. The slug never contains the client name.
- `/jobs/p/[token]`: 128-bit random token, one per job or per recipient. Headers: `X-Robots-Tag: noindex, nofollow`, `Referrer-Policy: no-referrer`. Generic OG preview ("Confidential role · agora4"). Not blocked in robots.txt (Google must see the noindex). Expired or revoked returns 410 with a "talk to us about similar roles" page. If the role goes public, 301 to `/jobs/[slug]` (04 §5).
- Closed public roles return 410 (or 404) and drop JobPosting markup (04 §2, SEO).
- `/jobs?q=rust`: search query in the URL so searches can be shared (04 §1).
- `/account/*` is `noindex`, requires sign-in, and redirects to `/sign-in?next=` when signed out.
- `/case-studies/[slug]` and `/insights/[slug]` use the client or article name (`/case-studies/atum`).

## Audience per page (from 05 §Page × audience matrix)

P = primary, S = secondary, blank = not expected. Audiences: 1 founders/CTOs · 2 senior engineers/quants · 3 VCs · 4 juniors · 5 heads of talent.

| Page | URL | 1 | 2 | 3 | 4 | 5 | Edited by |
|---|---|---|---|---|---|---|---|
| Home | / | P | S | S | S | S | CMS (section copy, numbers, logos, featured case study, testimonial) |
| Early-stage | /companies/early-stage | P | | P | | S | CMS |
| Scaling teams | /companies/scaling | S | | | | P | CMS |
| For candidates | /candidates | | P | | P | | CMS |
| Jobs list | /jobs | S | P | | P | | Staff UI (jobs from backend) |
| Job detail | /jobs/[slug] | | P | | P | | Staff UI |
| Private job | /jobs/p/[token] | | P | | S | | Staff UI (create, expire, revoke links) |
| Apply / sign-in | /jobs/[slug]/apply, /apply, /sign-in | | P | | P | | Code (form); copy in CMS |
| Application tracking | /account/applications | | P | | P | | Staff UI sets statuses; status labels in code |
| Case studies | /case-studies, /case-studies/[slug] | P | | S | | P | CMS |
| Insights | /insights, /insights/[slug] | S | S | P | S | S | CMS |
| About and team | /about | P | S | S | | S | CMS (bios, photos) |
| Contact / book a call | /contact | P | | P | | P | CMS (copy), booking tool settings |
| Legal | /privacy etc. | | S | | S | | CMS |

## Content Fin edits himself (no developer)

| Content | Tool | Notes |
|---|---|---|
| Jobs, salary, anonymised company line | Staff UI | Already in the backend (`anonymousDescription`, `compensationMin/Max`, `publicly_listed`, 04 intro) |
| Private links (create, expiry, revoke) | Staff UI | Token, expiry and revocation are backend additions to confirm (04 §5) |
| Application statuses | Staff UI | Mapped to candidate-facing labels (04 §4) |
| Case studies, testimonials | CMS | Structured fields: client, stage, roles, metrics, quote, person |
| Insights articles, charts | CMS | Charts as uploaded images or simple data tables at launch |
| Team bios and photos | CMS | |
| Client logos (and order per page) | CMS | Upload SVG, alt text = client name (fixes "Partner 0", 01 §Key findings) |
| Site numbers (55 placements etc.) | CMS "site settings" | One place, reused on Home, Scaling, Contact, About |
| FAQs | CMS | Separate company and candidate sets |
| Page copy (heroes, offer text) | CMS | Fin's call how much is editable (Q20) |

## Sources

00-brief.md · 01 §Key findings, §Page inventory, §Keep/Change/Remove · 02 §Gaps Agora can own, §RecruitBlock · 03 §Mapping, §Part B Nav length, §Patterns to borrow · 04 §1, §2, §3, §4, §5, §6 · 05 §Page × audience matrix, §Where audiences conflict.
