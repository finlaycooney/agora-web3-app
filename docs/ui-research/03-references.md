# 03 · Reference sites outside recruitment (Efferd blocks + restrained credibility sites)

Researched 3 Dec 2026. All figures below come from the live sites on that date (URLs in Sources). Type sizes were measured with `getComputedStyle` at 1440px desktop and 390px mobile.

## Key findings

- **Efferd covers about 70% of Agora's sections with free blocks alone.** It has 199 blocks in 19 categories; 82 are free. The free set includes everything for a marketing site's skeleton: header (3), hero (3), logo cloud (5, including the infinite scrolling strip Fin wants to keep), features (6), testimonials (6), team (3), blog list (3), contact (5), FAQ (5), CTA (5), footer (6), auth (5), 404 (2), plus app shell (5) and settings (5) for the candidate area.
- **Pro is a one-time $149 (one person) or $399 (team of up to 10), with a commercial licence that allows client work.** Free blocks can also be used commercially without an account or attribution. Neither licence lets you redistribute the blocks as a kit or template.
- **Efferd is a shadcn/ui registry.** It installs with `npx shadcn@latest add @efferd/<block>` into the project as source. The Agora repo already has `components.json` (shadcn, new-york style, `tsx: false`), Tailwind 4 and `motion`, so blocks drop in directly. The CLI should convert TSX to JSX because `tsx` is false. This needs checking on the first install.
- **Efferd has no block for the parts that make Agora a recruiter**: jobs list with search, job detail, apply form, application status tracker, case study page, numbers/proof row, two-offer comparison, or a process/timeline. These need building from shadcn primitives, using Efferd's visual grammar (bordered grids, hairline dividers, mono metadata).
- **Efferd's demos are padded with empty bordered columns and decorative grid lines, and many Pro blocks use animation (number tickers, floating cards, rotating logos).** Fin has said he dislikes too much blank space and fade-in text. The build should take Efferd's structure, tighten the spacing and drop the animated variants.
- **The most credible restrained sites state what they do in one plain sentence above the fold, then show proof as hard numbers or named people.** They do not use adjectives about themselves. Examples: Aspen Search ("Placing software engineers, quantitative researchers, and AI/ML scientists into the firms shaping markets and technology since 2006"), Jump (25 years, 2000+ employees, 13 offices) and RRE ($2.5B+ AUM, 125+ exits, 400+ companies, 12 named founder quotes).
- **Aspen Search (from minimal.gallery) is the closest analogue to Agora**: a quant and tech search firm with 4 nav items, a "Recent hires from:" logo strip in the fold, 500+ placements, four practice areas and no public job board. It is the best structural reference. Its look (huge wordmark, halftone art, mint panels) is distinctive and should not be copied.
- **Navigation stays short.** Credible small firms use 2 to 5 top-level items plus one CTA (RRE 2, Variant 4, Aspen 4 + Contact, a16z Frontier 5 + search). The executive search majors use 7 to 20+ links over two tiers (Egon Zehnder, Heidrick, Spencer Stuart). They feel corporate and harder to scan.
- **Jobs pages at trading firms split by audience first, then list roles. Most are search-led.** Jane Street and Jump both start with "Experienced / Students & new grads" and add a scam warning that recruiters only email from the company domain. Paradigm's portfolio board puts one search field above everything else. Tempo's Ashby board groups 12 roles by department. This supports Agora's "search only, 20 to 30 roles" plan and the private-link feature.
- **Patterns to avoid are common among top crypto brands**: full-screen generative art with no headline (Dragonfly, Paradigm, Wintermute), content that only appears on scroll (Mercury's full-page capture renders blank below the hero), marquees (Stripe Press), hero carousels and video (Egon Zehnder). All of these work against "obvious what we do within seconds".

---

## Part A · efferd.com

![Efferd homepage, desktop](screenshots/03-efferd-home-desktop.jpg)

Homepage: [desktop full](screenshots/03-efferd-home-desktop-full.jpg) · [mobile](screenshots/03-efferd-home-mobile.jpg)

### What it is

- The site describes itself as "a shadcn/ui block registry. The blocks drop into your project, and they are written so an agent can place and theme them." It is run by Efferd LLC and built by Shaban (efferd.com/about).
- **Stack:** React + Tailwind + shadcn/ui. The homepage says "Compatible with any React framework you choose", "Support for both Radix UI and Base UI", and lists Lucide, Tabler, HugeIcons, Phosphor and Remix as switchable icon sets. Theming works through CSS variables ("Inherits your brand colors automatically via CSS variables"), and blocks support light and dark mode. Blocks are `.tsx` files. Animated ones depend on `motion` (for example `logo-cloud-3` → `infinite-slider` → `motion`, `react-use-measure`).
- **Install** (from efferd.com/llms.txt and the docs):
  1. The project needs a `components.json` (`npx shadcn@latest init`). Agora already has one.
  2. Add the registry: `"registries": { "@efferd": "https://efferd.com/r/{style}/{name}.json" }`.
  3. `npx shadcn@latest add @efferd/hero-1`. Preview without installing: `npx shadcn@latest view @efferd/hero-1`.
  4. Pro blocks need `EFFERD_REGISTRY_TOKEN` in `.env.local`, sent as a Bearer header from `components.json`. Without a token, Pro blocks return HTTP 401. Free blocks returned 200 (verified on `hero-1` vs `hero-4`).
  5. Agents can browse and install blocks through the shadcn MCP server (`npx shadcn@latest mcp`).
- Blocks pull in other blocks as registry dependencies. For example `hero-1` installs `header-1` and `logo-cloud-3`; `team-1` installs shadcn `avatar`, `button` and Efferd's `full-width-divider` plus social icons.
- **Repo fit:** `/home/user/agora-web3-app/components.json` uses style `new-york`, `tsx: false`, Tailwind 4.1, React 18.3, and already has `motion` and `lucide-react`. Two things to check before the build: that the shadcn CLI writes JSX correctly for these blocks, and whether any block assumes React 19.

### Pricing and licence (what the site says, verbatim where quoted)

From efferd.com/pricing:
- **Free, $0, "No Card Needed"**: "All free blocks", "Shadcn CLI", "add to favorites".
- **Pro, $149, "One-time payment"**: "All Pro blocks", "Lifetime updates", "Commercial license", "Priority support".
- **Team, $399, "One-time payment"**: "Everything in Pro, plus" "Up to 10 members", "Team workspace", "Role-based permissions".
- FAQ: "Is this a subscription? No. Pro and Team are a one-time payment. That includes updates for the life of this product."

From efferd.com/license (last updated 1 Nov 2026):
- **Free blocks**: "Anyone may take these. An account is not required." You may "Use them commercially, inside a company, in a product you sell, and on client work… No attribution on your interface." You may not "sell, share, sublicense, or publish them on their own, or as a UI kit, component library, template, theme, or starter."
- **Pro and Team**: "Use, copy, and change Pro blocks in any number of things you make… and sell what you make. No attribution needed." On clients: "Build with Pro blocks for a client and hand the finished thing over. The client may run and change it as part of that project." On seats: "Pro is one person… Everybody who takes Pro blocks to work with needs their own seat." "We do not offer refunds once a plan is unlocked."
- The demo photos inside blocks (some from Unsplash) are not licensed for reuse: "Swap your own in."

**Implication for Agora:** the free tier is enough to start. If the build uses any Pro block, one Pro seat ($149) covers one developer. Two or more people pulling Pro blocks need Team ($399). This is a decision for Fin.

### Block inventory (live count, 3 Dec 2026)

Total **199 blocks, 82 free**. The homepage card shows "Hero Sections: 9 blocks (+ 3 Free)", which means 3 of the 9 are free, not 12 blocks.

| Category | Total | Free | Free variants (short) | Notable Pro variants |
|---|---|---|---|---|
| Header | 14 | 3 | 1 sticky with scroll blur and mobile menu · 2 scroll-styled with drawer · 3 with nested menus | 6/14 multi-column dropdowns, 11 centred nav |
| Hero | 9 | 3 | 1 centred, radial gradient, badge, logo strip · 2 vertical border accents, gradient text · 3 left-aligned with screenshot | 4 outline text + dot grid, 6–8 animated |
| Logo cloud | 11 | 5 | 1 bordered grid · 2 grid with plus icons · **3 infinite scrolling strip with edge mask** · 4 carousel with blur edges · 5 centred wrap | 10 bordered grid with case-study hover badge · 11 split with vertical sliders + CTA |
| Features | 10 | 6 | 1 linear grid with vertical rules · 2 three-col, dashed lines · 3 grid with full-width dividers · 4 cards with corner marks · 5 single card · 6 bento | 7–10 interactive or animated |
| Testimonials | 8 | 6 | 1 single centred quote with logo · 2 minimal quote · 3 staggered cards · 4 multi-col with gradient · 5 bordered grid · 6 vertical scroller | 7–8 infinite sliders |
| Team | 9 | 3 | 1 grayscale avatar grid · **2 compact bordered list with "join us" CTA** · 3 three-col with socials + hiring CTA | 5 grouped by department · 7 name-to-role table · 8 intro with stats · 9 split with 3 portraits |
| Blogs | 5 | 3 | **1 list with dashed leaders and mono dates** · 2 bordered card grid · 3 image grid | 4 bento · 5 magazine with featured post |
| Contact | 11 | 5 | 1 strip with phone, email, office · 2 three cards · 3 office info page · 4 info + form card · 5 bordered two-column form | 7 two-col intro + card form · 8 split details + form · 11 editorial with map |
| CTA | 20 | 5 | 1 centred bar, two buttons · 2 minimal headline + two buttons · 3 bordered with icons · 4 rounded card · 5 newsletter with avatars | 14 inverted, large type, **email/calendar buttons**; 6–13 and 15–20 animated |
| FAQs | 8 | 5 | 1 accordion + support CTA · 2 split screen · 3 two-col with guide line · 4 category sidebar · 5 filters + search | 6–8 variants of two-col / numbered |
| Footer | 14 | 6 | 1 simple · 2 company + resources links · 3 animated · 4 social cards grid · 5 multi-col with app stores · 6 sticky gradient | 7 status indicator · 8–12 newsletter · 14 large type |
| Auth | 14 | 5 | 1 particle background · **2 split, social + email** · 3 minimal focused form · 4 full-width divider · 5 signup with testimonial sidebar | 10 testimonial card · 13 minimal |
| Pricing | 7 | 4 | (not needed: no pricing on site) | |
| Integrations | 12 | 5 | (could be repurposed as a "where our candidates come from" logo grid; low priority) | |
| Image gallery | 1 | 1 | masonry | |
| 404 | 2 | 2 | 1 bold type · 2 masked type | |
| App shell | 15 | 5 | 1 bordered frame + sidebar · 3 collapsible groups · 4 inset sidebar · 5 command search | 8 top header over sidebar |
| Dashboard | 15 | 5 | SaaS KPI dashboards (too heavy for candidates) | |
| Settings | 14 | 5 | 1 stacked profile + notifications · 4 account fields + deletion · 5 connected accounts | 11 social login + data export + sessions |

There is **no** category for: stats or metrics, case study or long-form article, job listing or job detail, multi-step application form, status timeline or kanban, process/steps, comparison of two services, or a newsletter-only page.

### Sample blocks (desktop)

| | |
|---|---|
| ![hero-3](screenshots/03-efferd-hero-3-desktop.jpg) Hero 3 (free) | ![logo-cloud-3](screenshots/03-efferd-logo-cloud-3-desktop.jpg) Logo Cloud 3 (free, scrolling) |
| ![team-2](screenshots/03-efferd-team-2-desktop.jpg) Team 2 (free) | ![blogs-1](screenshots/03-efferd-blogs-1-desktop.jpg) Blogs 1 (free) |
| ![contact-5](screenshots/03-efferd-contact-5-desktop.jpg) Contact 5 (free) | ![testimonials-5](screenshots/03-efferd-testimonials-5-desktop.jpg) Testimonials 5 (free) |
| ![auth-2](screenshots/03-efferd-auth-2-desktop.jpg) Auth 2 (free) | ![features-3](screenshots/03-efferd-features-3-desktop.jpg) Features 3 (free) |

Also captured: [faqs-2](screenshots/03-efferd-faqs-2-desktop.jpg), [cta-2](screenshots/03-efferd-cta-2-desktop.jpg).

Observations:
- Efferd's shared visual grammar is a centred column (about `max-w-5xl`) framed by full-height hairlines, full-width horizontal dividers, small plus or corner marks, mono dates and metadata, and a neutral greyscale palette. Fonts on the demo site are Geist and Outfit. This grammar suits "formal, modern, minimal" and makes a greyscale wireframe easy.
- **Blank space:** previews such as Team 2 and Blogs 1 have 200px+ of empty framed space above and below. Some of this comes from the preview canvas, but the blocks also use generous `py`. Tighten section padding to match Fin's feedback.
- **Placeholder copy needs replacing.** Hero 3 ships with a "Building Digital Experiences That Drive Growth" agency template, and Testimonials 5 uses joke quotes attributed to famous CEOs. Every block needs real copy before review, or it will look like the "AI-made" recruitblock.io pattern Fin rejected.
- Free hero blocks use gradient text, radial glows or a dashboard screenshot. For Agora, keep Hero 3's left-aligned layout and logo strip. Replace the screenshot with a proof row or a short live-jobs preview, and drop the gradient effects.

### Mapping: Agora page types to Efferd blocks

F = free, P = Pro. "Build" means no suitable block; compose from shadcn primitives using Efferd's grid and divider style.

| Agora page | Section | Efferd block | Notes |
|---|---|---|---|
| **Global** | Header | Header 1 (F) or Header 2 (F) | 5 items + "Book a call" button. Header 3 (F) only if nav needs nested menus (for example For companies → Early-stage / Scaling). |
| | Footer | Footer 2 (F) | Link groups + socials. Add office cities (London, NYC, Chicago, APAC) as text. |
| | 404 | Not Found 1 (F) | |
| **Home** | Hero | Hero 3 (F) layout, no screenshot | One sentence: who you hire for (crypto, quant, fintech) + two CTAs (Book a call / See open roles). |
| | Client logo strip (keep) | Logo Cloud 3 (F) | Already the infinite scroller with edge mask. Keep the speed slow and the logos greyscale. |
| | Proof numbers (55 placements, 3 weeks, 97%, 6 HoE) | Build (or adapt Features 1 (F) layout) | No stats block. Use a four-cell bordered row like Features 1's vertical rules. No number tickers (CTA 9/11 P animate). |
| | Two offers (early-stage / scaling) | Features 3 (F) or Features 4 (F), two columns | Two cards, each with 3–4 bullets and a link to For companies. |
| | Why Agora (founder-led, crypto × quant crossover, no spamming) | Features 1 (F) | Icon optional. Text-led. |
| | Case study teaser | Build (or Blogs 2 (F) card grid) | One flagship card (Atum) + two short cards. |
| | Testimonial | Testimonials 1 (F) single quote, or Testimonials 5 (F) grid once 3+ quotes exist | Avoid the scrolling variants 6–8. |
| | Live roles preview | Build | 3–5 latest roles from the backend + "All roles". Could borrow Blogs 1's row styling. |
| | Closing CTA | CTA 2 (F); CTA 14 (P) has email/calendar buttons | Book a call (primary) + email. |
| **Jobs list** | Search + list | **Build** | Single search input (shadcn `input`) + rows. Blogs 1 (F) row style works well: title, dotted leader, location/date in mono on the right. |
| | Empty or no-match state | Build | Link to general application / candidate sign-up. |
| **Job detail** (incl. private unlisted) | Body | **Build** | Two-column: description left; sticky apply card right (salary band, location, "Apply" button). Private pages reuse the same template with a "Confidential role, shared privately" note and `noindex`. |
| | Apply CTA bar on mobile | Build | Sticky bottom button. |
| **For companies** (early-stage / scaling) | Hero | Hero 3 (F) text only | |
| | Offer detail | Features 3 (F) | One section per offer, or tabs. |
| | Process (VC intro → deal sourcing → team build) | **Build** | Numbered steps. FAQs 7 (P) numbered rows could be adapted. |
| | Logos + testimonial | Logo Cloud 1 (F) static grid + Testimonials 1 (F) | |
| | FAQ | FAQs 2 (F) | Contingency, speed, exclusivity. No pricing. |
| | Book-a-call + 3-field form | Contact 4 (F) or Contact 7 (P) | Left: calendar embed (build). Right: 3-field fallback form. |
| **For candidates** | Hero + "how we work" | Hero 3 (F) + Features 1 (F) | "No profile spamming" belongs here too. |
| | Latest roles | Build (shared with Home) | |
| | Sign-up CTA | CTA 2 (F) | |
| | FAQ | FAQs 1 (F) | Privacy, how screening works, what happens after applying. |
| **Case study** | Index | Blogs 2 (F) card grid | |
| | Long form (Atum) | **Build** | Article layout: summary box (client, roles filled, time to hire), body, pull quote (Testimonials 1 (F)), "next case study". |
| **About / team** | Team | Team 2 (F) list or Team 3 (F) grid; Team 9 (P) split with 3 portraits fits a small founder team | Team 2's "Want to join us?" row can become "Work with us / Book a call". |
| | Story + numbers | Build (prose + proof row reused from Home) | |
| **Insights** | Index | Blogs 1 (F) list (best fit, dense and text-led) | Blogs 5 (P) magazine only once there are many posts. |
| | Article | **Build** (typography prose) | Charts for market data: build. |
| **Contact** | Page | Contact 5 (F) or Contact 4 (F) | Add the booking link at the top. Offices from Contact 1 (F) strip. |
| **Sign-in / apply** | Sign-in | Auth 2 (F) split (Google + email) or Auth 3 (F) minimal | Google optional, email required otherwise. |
| | Apply form (CV upload or LinkedIn/X URL) | **Build** | shadcn `field`, `input`, file input, and a "CV or link" toggle. Can sit inside Auth 3's card frame. |
| **Application tracking** | Shell | App Shell 1 (F) or 4 (F), simplified | Probably no sidebar: a single top bar is enough for a candidate with a few applications. |
| | Status list | **Build** | Rows per application with a status pill (Applied → Screening → Shared with client → Interview → Offer/Closed). No Efferd equivalent. |
| | Profile / account | Settings 1 (F) or Settings 4 (F) | Includes account deletion, useful for privacy requests. |

---

## Part B · Credibility through restraint (15 sites)

Two planned trading firms could not be captured: **Citadel Securities** and **Hudson River Trading** returned a Cloudflare bot challenge ("Just a moment…") to the headless browser, so there is no evidence for them here. Jump and Wintermute cover trading firms instead.

### Summary table

| Site | Type | Desktop h1 (px / weight) | Mobile h1 | Body text | Top nav | How proof is shown | Jobs/careers handling |
|---|---|---|---|---|---|---|---|
| [Aspen Search](https://www.aspensearch.com) (minimal.gallery) | Quant/tech search | 181 / 450 (wordmark) | 54 | 80px lead statement | 4 + Contact | "Recent hires from:" logos, 500+ placements since 2006, $1M–5M recent offer range, 19+ years, four practice areas with bullets, client list, testimonials, team | None public: "Start a conversation" |
| [RRE](https://rre.com) (minimal.gallery) | VC | 80 / 400 | 48 | 20 / 28 | 2 | $2.5B+ AUM, 125+ exits, 400+ companies in a bordered grid; 12 named founder quotes; latest-news list with type tags | "Jobs" in footer only |
| [Variant](https://variant.fund) | Crypto VC | 36 / 400 | 44 | 17.6 / 24.6 | 4 | Writing list (title · authors · date in mono); text-only team list with titles | none on site |
| [a16z Frontier](https://a16zcrypto.com) (formerly a16z crypto) | Crypto VC | 50 / 500 (61 for article h2) | 30 | 20 / 32 | 5 + search | Long-form letter on the homepage; portfolio and team pages | Portfolio job board (see 04) |
| [Paradigm](https://www.paradigm.xyz) | Crypto VC | 38 / 400 (wordmark) | 28 | 16 / 20 | Hidden behind [M] key | None on homepage (interactive research viz); team page grouped lists with List/Grid toggle | Portfolio job board: one search field, then filters, 2,103 jobs, rows with logo, title, salary, location, age |
| [Dragonfly](https://www.dragonfly.xyz) | Crypto VC | none (88px wordmark) | none | n/a | Hidden "MENU" | None above the fold (ASCII animation) | n/a |
| [Jane Street](https://www.janestreet.com) | Trading | 72 / 800 caps | 40 | 16 / 24 | 5 (dropdowns) + search | One-line description; band with "Partner with us" for clients | Open roles split first by "Experienced" vs "Students and new grads"; scam warning (emails only from @janestreet.com) |
| [Jump Trading](https://www.jumptrading.com) | Trading | 65 / 600 | 58.5 | 17 / 28 | 6 + "Join Us" | 25 years; 2000+ employees; 13 offices; 08 countries; office map | Same split (Experienced / Students); per-region contact emails; scam note |
| [Wintermute](https://www.wintermute.com) | Crypto trading | 48 / 400 | 35 | n/a | 6 caps + Log-in | Contact CTA; news strip at fold bottom | /careers returned a 404 page on 3 Dec |
| [Mercury](https://mercury.com) | Fintech | 49 / 480 | 28 | 18–24 | 6 + Log in + Open account | "Loved by 450K+…", "$1B in annualized revenue and 4+ years profitable", disclaimer in fold | Values + "96% of employees say Mercury is a great place to work" + roles |
| [Tempo](https://tempo.xyz) (minimal.gallery) | Crypto/fintech infra | 53 / 500 centred | 36 | 16 / 22 | 7 in a pill + Contact | Customer logo strip directly under CTAs (DoorDash, Fifth Third, MoneyGram, Shopify, SoFi, Standard Chartered) | Ashby board: 12 roles grouped by department, 4 filters |
| [Stripe Press](https://press.stripe.com) | Fintech editorial | none (137px serif marquee) | none | 16 | none | The books themselves | n/a |
| [Spencer Stuart](https://www.spencerstuart.com) | Exec search | 56 (h2; no h1) | n/a | 18 / 26 | 4 dropdowns + utility bar of 5 | Insight-led hero; "Explore ways we can help" service tabs | "Careers" in Who We Are |
| [Egon Zehnder](https://www.egonzehnder.com) | Exec search | 64 visual (40 h1) | 28 | 16–18 | 7 + search + locale | Video carousel hero; "Meet our consultants" (named people) on the homepage | in About |
| [Heidrick & Struggles](https://www.heidrick.com) | Exec search | 88 (no h1) | n/a | 16 / 24 | about 20 links over 2 tiers | "One leadership team at a time"; insight reports | "Careers @ Heidrick" in nav |

### Screenshots (above the fold, desktop + mobile)

| Desktop | Mobile |
|---|---|
| ![](screenshots/03-aspensearch-desktop.jpg) | ![](screenshots/03-aspensearch-mobile.jpg) |
| ![](screenshots/03-rre-desktop.jpg) | ![](screenshots/03-rre-mobile.jpg) |
| ![](screenshots/03-variant-desktop.jpg) | ![](screenshots/03-variant-mobile.jpg) |
| ![](screenshots/03-a16zcrypto-desktop.jpg) | ![](screenshots/03-a16zcrypto-mobile.jpg) |
| ![](screenshots/03-paradigm-desktop.jpg) | ![](screenshots/03-paradigm-mobile.jpg) |
| ![](screenshots/03-dragonfly-desktop.jpg) | ![](screenshots/03-dragonfly-mobile.jpg) |
| ![](screenshots/03-janestreet-desktop.jpg) | ![](screenshots/03-janestreet-mobile.jpg) |
| ![](screenshots/03-jump-desktop.jpg) | ![](screenshots/03-jump-mobile.jpg) |
| ![](screenshots/03-wintermute-desktop.jpg) | ![](screenshots/03-wintermute-mobile.jpg) |
| ![](screenshots/03-mercury-desktop.jpg) | ![](screenshots/03-mercury-mobile.jpg) |
| ![](screenshots/03-tempo-desktop.jpg) | ![](screenshots/03-tempo-mobile.jpg) |
| ![](screenshots/03-stripe-press-desktop.jpg) | ![](screenshots/03-stripe-press-mobile.jpg) |
| ![](screenshots/03-spencerstuart-desktop.jpg) | ![](screenshots/03-spencerstuart-mobile.jpg) |
| ![](screenshots/03-egonzehnder-desktop.jpg) | ![](screenshots/03-egonzehnder-mobile.jpg) |
| ![](screenshots/03-heidrick-desktop.jpg) | ![](screenshots/03-heidrick-mobile.jpg) |

Full-page desktop captures are saved as `03-<site>-desktop-full.jpg` for every site above. Cookie banners were left in place where they could not be closed without accepting tracking (Jane Street, Jump, Spencer Stuart, Heidrick, Wintermute).

Careers and jobs pages: [Paradigm jobs](screenshots/03-paradigm-careers-desktop.jpg) · [Jane Street open roles](screenshots/03-janestreet-open-roles-desktop.jpg) · [Tempo on Ashby, desktop](screenshots/03-tempo-careers-desktop.jpg) / [mobile](screenshots/03-tempo-careers-mobile.jpg) · [Variant team](screenshots/03-variant-team-desktop.jpg)

![Paradigm portfolio jobs: search first, plain rows](screenshots/03-paradigm-careers-desktop.jpg)

### Patterns observed

**Layout grid**
- The restrained sites use either a strict two-column split (RRE: headline left and prose right; Aspen: 50/50 grid of hard-edged panels) or a single offset text column (Variant: text starts at about 40% from the left, with a metadata column on the right). Content widths sit around 1,170–1,360px. The prose column is narrower: Variant about 450px, a16z body runs full width at 20px, which reads poorly.
- Bordered grids are used to hold proof. RRE's stats sit in a ruled 3-row box; its investment areas are a 2×5 ruled table. This matches Efferd's hairline grammar closely, so Agora can show proof without inventing a new visual language.

**Type scale**
- Headline sizes vary widely: 36px (Variant) to 80px (RRE) for normal h1s, with outliers at 181px (Aspen wordmark) and 137px (Stripe Press). The credible middle is **48–72px desktop and 28–48px mobile**, at regular or medium weight (400–500). Jane Street's 72px/800 caps and Jump's 65px/600 read louder and more like a careers recruitment campaign.
- Body copy is 16–20px with a line-height of about 1.4–1.6 (RRE 20/28, Jump 17/28, Variant 17.6/24.6, Jane Street 16/24).
- Mono or letter-spaced caps for metadata (dates, authors, tags) is a recurring credibility signal: Variant, RRE, Aspen, Paradigm. Efferd's Blogs 1 already does this.

**Density**
- Aspen and RRE fit a full proposition plus first proof into the first viewport. Variant fits its thesis plus eight writing entries. These feel dense but calm.
- Mercury and Egon Zehnder spend the whole first screen on imagery or video with a one-line headline. Mercury's full-page capture renders blank below the hero because sections only appear on scroll. A slow connection or screen reader would see the same thing.

**How proof is shown**
- **Numbers, unadorned:** Jump (25 / 2000+ / 13 / 08), RRE ($2.5B+ / 125+ / 400+), Aspen (500+ / $1M–5M / 19+), Mercury (450K+, $1B annualised revenue). Each number has a short label and nothing else. None of these use counters that tick up on screen.
- **Named logos as a sentence:** Aspen labels its strip "Recent hires from:", which is more precise than "Trusted by". Tempo puts the strip directly under the CTAs.
- **Named people:** RRE has 12 founder quotes with name and company; Egon Zehnder shows named consultants on the homepage; Variant and Paradigm list team members as text with titles. Proof comes from who is talking, not from adjectives.
- **Writing as proof:** Variant and a16z show their thinking on the homepage. For Agora this maps to Insights ("well-informed").

**Careers/jobs pages**
- Trading firms split by seniority before listing anything (Jane Street, Jump). Agora's audiences 2 and 4 (senior engineers vs juniors) could use the same split as two entry links, without filters.
- Search-first lists (Paradigm) and grouped lists (Tempo/Ashby: department, location, type, remote) keep each row to one line of metadata.
- Both Jane Street and Jump publish **scam warnings** ("emails will always come from @janestreet.com", "We will never ask for banking information"). This is directly relevant to Agora's private unlisted job links, which candidates receive by message.

**Nav length**
- Small, credible firms: RRE 2, Variant 4, Aspen 4 + Contact, a16z 5 + search, Jane Street 5. Large firms: Mercury 6 + 2 buttons, Tempo 7, Egon Zehnder 7, Heidrick about 20. The larger the nav, the more "corporate portal" it feels.

---

## Patterns to borrow

1. **One plain sentence that says what you do, above the fold**, in the way Aspen does ("Placing [roles] into [firms]… since 2006"). Brief: "obvious what Agora does within seconds". Example shape: "Technical recruiters for crypto, quant and fintech teams in London, New York, Chicago and APAC."
2. **A labelled logo strip directly under the hero CTAs**, captioned as a fact ("Recent placements at:" or "Clients include:") rather than "Trusted by". Brief: keep the scrolling client-logo strip; named clients Axiom, Trojan, Accountable, Backpack, Helius, Maven11 and others. Efferd Logo Cloud 3.
3. **A four-cell proof row in a ruled grid, numbers static** (RRE, Jump): 55 placements · 3 weeks average time to hire · 97% probation retention · 6 heads of engineering placed this year. Brief: confirmed proof figures; "strong track record".
4. **Named quotes with name, title and company** (RRE). Brief: testimonials from Thea.ai, Atum, Accountable and Reya. One strong quote per page beats a carousel.
5. **Short nav: 4–5 items + one primary button** (Variant, Aspen, Jane Street). Brief: priority audiences are founders then candidates. Suggested: For companies · For candidates · Jobs · Case studies · Insights, plus "Book a call".
6. **Mono metadata rows for lists** (Variant writing list, Efferd Blogs 1). Use for Insights and for the jobs list (role · location · type · posted). Brief: search-only jobs list of 20–30 roles. One line per role fits all 20–30 on about two screens.
7. **Search box first on the jobs page, then plain rows** (Paradigm). Brief: "search only, no filters". Optionally add two entry links (Senior / Early-career) like Jane Street and Jump, for audiences 2 and 4.
8. **A scam/authenticity note on jobs and on private job pages** (Jane Street, Jump): "Agora only contacts you from @agora4.xyz addresses and never asks for payment." Brief: private unlisted job links sent to candidates. *(The domain wording needs Fin to confirm.)*
9. **Two audience paths in the fold** (Jane Street: "Join us" + a band with "Partner with us"). Brief: client-first, but candidates are audience 2. Use primary "Book a call" and secondary "See open roles".
10. **Practice areas as columns with bullet lists** (Aspen's four areas). Brief: crypto, quant, fintech. Also usable for the two offers, early-stage and scaling.
11. **Headline 48–64px desktop, 32–40px mobile, weight 400–500; body 17–18px / 1.5.** Measured middle of the credible set. Formal without shouting.

## Patterns to avoid

1. **Full-screen art or animation with no headline** (Dragonfly ASCII, Paradigm's research viz, Wintermute particles). It fails "obvious what we do" and reads as gimmicky, which the brief rules out.
2. **Content that appears only on scroll** (Mercury's full-page capture is blank below the hero). Fin dislikes fade-in text. Render all sections statically.
3. **Animated number tickers and rotating or shuffling logo grids** (Efferd CTA 9/11, Logo Cloud 6–9, Pro). They are self-congratulatory and fade-in by another name. Static numbers carry the proof.
4. **Hero carousels and autoplay video** (Egon Zehnder). Slow to read; the message changes before it lands.
5. **Two-tier mega-navs with 15+ links** (Heidrick, Spencer Stuart's utility bar). They signal corporate scale Agora does not need, and bury "Book a call".
6. **Oversized wordmark heroes and decorative empty panels** (Aspen 181px wordmark, Efferd's empty framed columns). They waste the first screen. Brief: avoid excess blank space.
7. **Self-describing adjectives as headlines** ("Radically different", "We build to win", "We help our clients change the world"). Brief: no self-congratulatory tone. State the work and the numbers instead.
8. **Shipping template placeholder copy** (Efferd's agency hero, joke testimonials). This is how sites end up looking "AI-made" like recruitblock.io. Every block gets real Agora copy before review.
9. **Marquee text** (Stripe Press). Hard to read, and it adds motion with no information.
10. **Hiding the nav behind a key or icon on desktop** (Paradigm "[M]", Dragonfly "MENU"). Credible for a brand everyone already knows; a recruiter still has to explain itself.

## Sources

Efferd
- https://efferd.com · https://efferd.com/blocks · https://efferd.com/pricing · https://efferd.com/license · https://efferd.com/llms.txt · https://efferd.com/docs
- Category pages: https://efferd.com/blocks/{auth, blogs, contact, cta, faqs, features, footer, header, hero, image-gallery, integrations, logo-cloud, not-found, pricing, team, testimonials, app-shell, dashboard, settings}
- Block previews: https://efferd.com/view/{hero-3, logo-cloud-3, team-2, contact-5, auth-2, blogs-1, testimonials-5, faqs-2, features-3, cta-2}
- Registry JSON (dependencies, free vs 401 for Pro): https://efferd.com/r/new-york/hero-1.json, https://efferd.com/r/new-york/hero-4.json and others

Reference sites
- https://www.aspensearch.com (via https://minimal.gallery/aspen-search/)
- https://rre.com (via https://minimal.gallery/rre/)
- https://tempo.xyz (via https://minimal.gallery/tempo-xyz/) · https://jobs.ashbyhq.com/tempo-xyz
- https://variant.fund · https://variant.fund/team
- https://a16zcrypto.com
- https://www.paradigm.xyz · https://www.paradigm.xyz/careers · https://www.paradigm.xyz/team
- https://www.dragonfly.xyz
- https://www.janestreet.com · https://www.janestreet.com/join-jane-street/open-roles/
- https://www.jumptrading.com · https://www.jumptrading.com/careers
- https://www.wintermute.com · https://www.wintermute.com/careers (404 on 3 Dec 2026)
- https://mercury.com · https://mercury.com/jobs
- https://press.stripe.com
- https://www.spencerstuart.com
- https://www.egonzehnder.com
- https://www.heidrick.com
- Attempted, blocked by a bot challenge: https://www.citadelsecurities.com, https://www.hudsonrivertrading.com
- minimal.gallery tags used for picks: https://minimal.gallery/tag/venture-capital/, /tag/finance/, /tag/crypto-web3/, /tag/hiring/
