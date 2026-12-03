# 02 · Competitor teardown

Scope: the five specialist competitors named in the brief, four traditional agencies that rank for generic "software recruiters" searches, and RecruitBlock as the example to avoid. Everything below comes from the live sites, captured on 3 Dec 2026 (screenshots in `screenshots/02-*`).

## Key findings

- **No competitor combines founder-led credibility with a clean jobs board.** The specialists split into two groups. Polished but vague sites (Bull Moose, Eos) say little about the work. Busy but well-evidenced sites (Plexus, Odiin) carry logos, numbers and FAQs under a lot of noise. Agora can be the one that is both calm and evidence-dense.
- **Bull Moose has rebuilt its site.** It is now on Webflow, not Squarespace: serif headlines, a stage-based offer (Seed / Series A / B / C+), named case studies and team emails. Fin's "dodgy Squarespace" impression probably dates from the old build (search results still index `salmon-ruby-pzm3.squarespace.com` case-study URLs). Its current weaknesses are a lot of blank space, scroll-reveal text and a jobs page that is a third-party portfolio board.
- **Anonymised jobs are the norm among specialists.** Plexus, Odiin and RecruitBlock all write "Our client is…" summaries. Odiin says it outright: "Client names stay confidential until we speak." None of them offers **private unlisted job links** or **application tracking**. Both are gaps Agora can own.
- **Booking a call is rare.** Only Plexus offers a call (Calendly link, with a form below). Every other site uses a form, a `mailto:` link or a phone number. Agora's "book a call first, 3-field form second" would be best in class.
- **Forms are either too long or too thin.** The long end is La Fosse (about 12 fields, 7 of them required) and Plexus (8). The thin end is Eos (mailto only). RecruitBlock (2 required + optional) and Bull Moose (3 required + 3 optional) are the closest to Agora's 3-field plan.
- **Proof is mostly generic or anonymous.** Eos quotes "Founder, Distributed AI Start Up" and "Lead Partner, Tier 1 Crypto VC". Big counters (Odiin's "1851 placements", Plexus's "650K+ database") are about volume, not quality. The strongest proof pattern is Bull Moose's named-client tabbed testimonial that links to a case study. Agora's named clients, case studies and time-to-hire and retention metrics fit that pattern.
- **Plexus lists Thea.ai as a client in a homepage testimonial.** Thea is one of Agora's named clients and case studies, so expect prospects to see both names side by side. Agora's Thea case study should be specific: the head of engineering and head of marketing hires.
- **Traditional agencies are SEO machines, not credibility sites.** Kore1's mega-menu has 30+ service pages, Harrington Starr's homepage lists 12 functions, and La Fosse runs a group of brands. They show the "search plus many filters" job board Agora is deliberately not building, but their pattern of a stat band directly under the hero (Kore1: "17 days avg time-to-hire · 92% 12-month retention") maps directly onto Agora's 3-week and 97% numbers.
- **RecruitBlock looks AI-made** because of a stack of default-trendy patterns (detailed below). Its useful ideas are a scam-warning line on the jobs page and a "Recent appointments" grid. Agora should drop the look.
- **Things Fin dislikes are common:** count-up number animations (Plexus, Odiin), typewriter headlines (Eos), scroll-reveal paragraphs (Bull Moose), autoplay hero video (Odiin's shows "This video is unavailable" in the hero) and large empty bands (Bull Moose, Eos).

---

## How the sites were chosen

| Site | URL verified | How verified |
|---|---|---|
| Bull Moose | https://www.bullmoose.co/ | Given in brief; site states "Trusted by the best teams in crypto, AI, and fintech", © Bull Moose Consulting, LLC |
| Plexus | https://plexusrs.com/ | Search "Plexus recruitment crypto…"; title "Leading Crypto, Blockchain + Digital Assets Recruitment" |
| Odiin | https://odiin.tech/ (jobs on https://www.odiinhub.com/jobs) | `odiin.io` is an empty Norwegian WordPress placeholder; Himalayas company profile names odiin.tech as the site of "a specialist recruitment agency founded in 2018" for Web3, AI, Trading |
| ppl3 | https://www.ppl3.co/ | `ppl3.com` is a domain-for-sale page; ppl3.co schema says "Experts in talent for early stage web3 startups", founded Mar 2025, Manchester |
| Eos | https://eostalent.co/ | Search "Eos recruiting firm crypto"; site says "partners with leading VCs and early-stage Web3 and AI startups", London EC4R (not the EOS management-system recruiters that dominate results) |
| RecruitBlock (avoid) | https://recruitblock.io/ | Given in brief |

**Traditional agencies.** The WebSearch tool used a US engine, not Google UK, so the ranking is close to what Google shows but not identical.

- Query **"software recruiters"**: results were listicles (nexusitgroup.com, huntscanlon, tryexponent, Indeed), Korn Ferry's software-engineering page, then agency pages from Kore1 (2 results), Apollo Technical and Goodwin Recruiting. **Kore1** was the highest-ranking dedicated agency, with two pages in the top 25.
- Query **"software engineering recruitment agency"**: 1. Robert Walters (software recruitment page), 2. **Harvey Nash**, 3. **La Fosse**, 4. Halian, …, 13. **Harrington Starr** (fintech software).

Picked: **Kore1, Harvey Nash, La Fosse, Harrington Starr**. Robert Walters ranked first but blocked our headless browser with a PerimeterX "verify you are a human" wall, so Harvey Nash (#2) replaced it. Harrington Starr was taken over Halian because it is a fintech and quant specialist, the closest overlap with Agora's later-stage audience.

---

## Specialist competitors

### Bull Moose · https://www.bullmoose.co/

![](screenshots/02-bullmoose-desktop.jpg)
Full page: ![](screenshots/02-bullmoose-desktop-full.jpg) · Mobile: ![](screenshots/02-bullmoose-mobile.jpg) · Jobs: ![](screenshots/02-bullmoose-jobs-desktop.jpg) · Contact: ![](screenshots/02-bullmoose-contact-desktop.jpg)

- **Sitemap:** Partners (clients page) · Candidates · Resources (case studies + articles) · About (+ individual `/team/<slug>` pages) · Get in touch. "Join Talent Network" goes out to `jobs.bullmoose.co`.
- **Nav:** Partners, Candidates, Resources, About | Join Talent Network ↗, **Get in touch** (black pill).
- **Homepage order:** serif hero (one line, no subcopy, no CTA) → "We adapt to your hiring needs at every stage" (Seed / Series A / B / C+ timeline over a mountain image) → client logo grid (Paradigm, Tempo, Uniswap, Phantom, Dune…) → "Who we are" (scroll-highlighted paragraph) → "In numbers" carousel ($1M saved for Conduit, 186 hires since 2023, 3-year longest engagement, 16 talent partners) → "How we partner with you" (Embedded Talent Partner / Executive Search / Advisory, plus "certified Ashby consultant") → tabbed testimonials by client (Uniswap, 0x Labs, Squads, Ellipsis, Goldsky) with "Read case study" → Meet the team (photos, mailto per person) → newsletter → "Let's build together" CTA.
- **Jobs:** a third-party portfolio board "Powered by Consider" at jobs.bullmoose.co. "9 companies. 106 jobs. Bet on yourself." Six filter dropdowns (roles, skills, location, stage, industry, salary), toggles and search. Client names are shown (not anonymised). It feels like a VC job board, not the agency's own searches.
- **Credibility:** logo grid, specific numbers, named-client quotes tied to case studies, full team with photos. The strongest proof stack in the set.
- **CTA / form:** "Get in touch" leads to a 6-field form (name, company, company email required; number of roles, funding raised, message optional). No calendar.
- **Tone:** confident startup-operator talk. "We're forward-deployed operators who design, build, and execute the talent engine for inflection-stage startups." It edges into self-congratulation ("you deserve a partner who can match your intensity").
- **Strength:** the stage-based offer framing, and testimonial → case study linking.
- **Weakness:** the hero says nothing concrete (no "recruiting" in the H1, no CTA). There are large empty bands (hero about 650px tall with one line), fade and scroll-reveal text, and the jobs page is off-brand third-party UI.

### Plexus · https://plexusrs.com/

![](screenshots/02-plexus-desktop.jpg)
Full: ![](screenshots/02-plexus-desktop-full.jpg) · Mobile: ![](screenshots/02-plexus-mobile.jpg) · Jobs: ![](screenshots/02-plexus-jobs-desktop.jpg) · Contact: ![](screenshots/02-plexus-contact-desktop.jpg)

- **Sitemap:** Services · Jobs · Case Studies · Insights (Reports + Blogs, Crypto Salary Benchmark) · About · FAQ · Contact. There are also SEO landing pages (/web3-recruitment/, /blockchain-recruitment/, /crypto-recruitment/), Careers and a contractor timesheets login.
- **Nav:** 7 text links + two green buttons "All Jobs" and "Find Talent".
- **Homepage order:** H1 "The global leader for Crypto, Blockchain and Digital Assets Recruitment" + job search bar + All Jobs / Find Talent → scrolling logo strip (Ethereum Foundation, Boson, zkSync, Maple, Babylon…) → pitch line ("Ethereum Foundation, dYdX, Galaxy Digital and 100+ others… 300+ placements a year. Let's talk.") → About + sector chips (DeFi, Quant Trading, Infra, Blockchain x AI, Institutional, Security) → count-up stats (300+ placements/yr, 650k+ database, 9 years, #30 Recruiter Hot100) → about 12 named testimonials (Xapo Bank, **Thea.ai**, Kaiko, R3, Credora, Boson…) → FAQ accordion (process, time to hire, fees, salaries) → blog cards → gated "Crypto Hiring Report" download form.
- **Jobs:** own board, 3-column cards, keyword search only, salary range, remote/location, posted date, "View & Apply". Roles are anonymised ("Plexus is partnering with an established RPC and node infrastructure…").
- **Credibility:** the most of everything: logo marquee, numbers, many named testimonials, case studies, an industry ranking, salary reports, FAQ.
- **CTA / form:** the contact page leads with "Book a call with one of our managing consultants" (Calendly), then an 8-field form with a hiring / job-seeking / other selector, brief and CV upload. It is the only competitor with call booking.
- **Tone:** sales-forward and superlative. "The biggest names in crypto don't leave hiring to chance."
- **Strength:** proof density, plus FAQ and salary content that answer real buyer questions.
- **Weakness:** visually noisy (classical-statue collage, highlighter stripe, mint buttons, reCAPTCHA badge). "Global leader" claims, count-up animations, and a job-search box in the hero that splits a client-first message.

### Odiin · https://odiin.tech/

![](screenshots/02-odiin-desktop.jpg)
Full: ![](screenshots/02-odiin-desktop-full.jpg) · Mobile: ![](screenshots/02-odiin-mobile.jpg) · Jobs: ![](screenshots/02-odiin-jobs-desktop.jpg) · Contact: ![](screenshots/02-odiin-contact-desktop.jpg)

- **Sitemap:** About (Story, Join us, Odiin News) · Expertise (Core Infrastructure, Protocols & Oracles, dApps, AI, Trading) · Sectors (AI, Blockchain, Trading, Space, Tech) · Jobs (separate site odiinhub.com) · Contact. There is also an "Industry News" blog and an external "Learning" app on vercel.app.
- **Nav:** ABOUT US ▾, EXPERTISE ▾, SECTORS ▾, JOBS, CONTACT US, plus a dark/light toggle. AI and Trading appear twice, under both Expertise and Sectors.
- **Homepage order:** H1 "Talent for Future Technologies" + "Start your journey" → background YouTube video (rendered "This video is unavailable" in our capture) → tabbed AI / Blockchain / Trading pitch blocks → stats (418 companies, 1851 placements, 40 countries, 110K candidates) → about → testimonials (first names, a mix of client and candidate) → news → CTA.
- **Jobs:** the best specialist jobs page. A clean dark single column, a search box, category chips with counts (All 7 · Web3 3 · AI 1 · Trading 3), salary in bold, location / remote / date pills, and the line **"Client names stay confidential until we speak."** It is visually disconnected from the main site.
- **Credibility:** big volume numbers, logos absent from the hero, testimonials with first names only.
- **CTA / form:** "Start your journey" leads to a contact form (full name, LinkedIn URL, email, phone, topic radio for job / talent / working at Odiin / general, SMS consent, reCAPTCHA). It is shared by clients and candidates. No booking.
- **Tone:** generic agency copy. "At the forefront of the Blockchain revolution, we're passionate about empowering innovators to build a decentralized future."
- **Strength:** an honest, scannable anonymised jobs list.
- **Weakness:** vague positioning (Web3 + AI + Trading + Space + Tech), a broken hero video, duplicated menus, uppercase nav, and stock-feeling copy.

### ppl3 · https://www.ppl3.co/

![](screenshots/02-ppl3-desktop.jpg)
Full: ![](screenshots/02-ppl3-desktop-full.jpg) · Mobile: ![](screenshots/02-ppl3-mobile.jpg) · Jobs: ![](screenshots/02-ppl3-jobs-desktop.jpg) · Find talent: ![](screenshots/02-ppl3-findtalent-desktop.jpg)

- **Sitemap:** Find a Job (/job-listings) · Find Talent (/find-talent, the contact form) · Community (external degen.directory). About, team and founder all live on the homepage. The page loads behind a full-screen logo animation; our first capture at 2.5s showed only the logo.
- **Nav:** a fixed left sidebar with the logo, "people, in web3", and Find a Job / Find Talent / Community buttons.
- **Homepage order:** "Experts in web3 talent / Hiring built for the speed & chaos of web3" → "What are you waiting for?" jobs teaser → "Technical, creative, crypto-native" talent teaser → "built by hand" origin story ("From a shipping container in Manchester") → team cards numbered #000–#002 with X / LinkedIn / Telegram links → founder stats (8+, 4+, 200+) → "What sets us apart?" (Web2 & Web3, Active where it happens, Crypto-native & lightning fast).
- **Jobs:** a list of about 16 roles with title, location and onsite/remote. Filters: contract type and location checkboxes. Mostly no salary or client name.
- **Credibility:** the founder story and socials only. No client logos, case studies or named testimonials.
- **CTA / form:** a 5-field form (name, company, **Telegram username**, email, message). Phone and email are shown. No booking.
- **Tone:** crypto-native slang. "A network of trusted web3 killers." "We don't just sit on LinkedIn all day."
- **Strength:** personality and founder visibility; asking for Telegram fits the audience.
- **Weakness:** almost no client proof, a gimmicky pixel aesthetic and preloader, and copy too casual for a formal positioning.

### Eos · https://eostalent.co/

![](screenshots/02-eos-desktop.jpg)
Full: ![](screenshots/02-eos-desktop-full.jpg) · Mobile: ![](screenshots/02-eos-mobile.jpg)

- **Sitemap:** a one-page site. Home, About (#anchor), Jobs (goes to linkedin.com/company/eos-talent/jobs), Services (#anchor), Contact (`mailto:`), Privacy.
- **Nav:** a floating pill nav: Home, About Us, Jobs ↗, Services, Contact Us.
- **Homepage order:** H1 "High-Signal Talent for [Web3 | AI]" (typewriter animation) + "View Open Roles" → "No noise. No ego. Just results that compound." + founder photo and name → two sector cards (Web3 & Blockchain, AI) → "We're backed by the best" (Fourteen Group) → testimonial carousel → "Let's build what's next" CTA.
- **Jobs:** no board. "Jobs" opens LinkedIn, which showed logged-out visitors a sign-in wall in our capture, so no screenshot.
- **Credibility:** good-quality but **anonymous** testimonials ("Series A DeFi Protocol", "Lead Partner, Tier 1 Crypto VC") with concrete details ("98% 1st interview rate", "placed 5 founding CTOs and CEOs"), and a backer logo. No client logos or numbers.
- **CTA / form:** the email link only.
- **Tone:** terse and founder-voiced. "We work directly with founders to identify and secure talent that others miss."
- **Strength:** founder-led message and a VC-sourcing story very close to Agora's early-stage model (VC intros, then founders, then team builds).
- **Weakness:** thin site, a typewriter gimmick, purple-gradient "AI startup" styling, big empty dark bands, no jobs of its own, and the primary hero CTA is for candidates, not clients.

### RecruitBlock (example to avoid) · https://recruitblock.io/

![](screenshots/02-recruitblock-desktop.jpg)
Full: ![](screenshots/02-recruitblock-desktop-full.jpg) · Mobile: ![](screenshots/02-recruitblock-mobile.jpg) · Jobs: ![](screenshots/02-recruitblock-jobs-desktop.jpg) · Enquiry: ![](screenshots/02-recruitblock-register-desktop.jpg)

- **Sitemap:** Hire ▾ · Advisory ▾ · Locations ▾ · Jobs · About · Contact · "Discuss a search". The footer adds Employers, Executive search, **Pricing**, Compensation benchmarking, Market intelligence, Candidates and Insights.
- **Homepage order:** monospace eyebrow + H1 + pixel-mosaic logo → "Recent appointments" ticker → Recruitment / Executive Search split cards → client logos → "Four practices. One market." numbered list → "Recent appointments." 15-card grid → "The people behind your search." two founder cards → "What our clients say." → "Intelligence before the hire." → "Where the market is moving." insights → "Tell us who you need to appoint."
- **Jobs:** 20 roles, search plus practice chips with counts, a "Leadership only" toggle, anonymised one-line summaries, and the line "No charge to candidates, at any stage. **Check an approach claiming to be from RecruitBlock →**".
- **Form:** name and email required, then optional company, role, location, needs checkboxes, message and JD upload. It shows "FEES Recruitment from 15%".

**What makes it look AI-made or templated:**
1. **Copied "premium dev-tool" styling:** near-black background, one cyan accent, Inter-style grotesk, an UPPERCASE MONOSPACE eyebrow above every section ("RECRUITMENT & EXECUTIVE SEARCH · DIGITAL ASSETS, CRYPTO & WEB3 · LONDON & INTERNATIONAL"). It is the house style of countless generated landing pages, with nothing tied to recruiting or to the firm.
2. **Every heading has the same rhythm:** short declarative phrases ending in a full stop. "Four practices. One market." "Recent appointments." "The people behind your search." "Intelligence before the hire." "Where the market is moving." "Tell us who you need to appoint." Nine sections share one cadence.
3. **Decorative pixel-grid graphics** stand in for content: a giant mosaic logo in the hero and a pixel glyph next to every appointment card and job row. These are generic generative motifs.
4. **Numbered labels on everything** ("01 · RECRUITMENT", "02 · EXECUTIVE SEARCH", 01–04 practices, 01–15 appointments) even where order means nothing.
5. **Leftovers from build automation:** headings are doubled in the DOM ("Crypto & Web3 jobs. Crypto & Web3 jobs.", "Tell us who you need to appoint. Tell us who you need to appoint."), the trace of a split-text animation library. The H1 also stacks five practice names with middots, keyword-style.
6. **SEO scaffolding in the nav** ("Locations ▾" dropdown, dozens of footer service pages) on a two-person firm.
7. **Feature-complete but impersonal:** it has every section a model would list (ticker, logos, practices, appointments, team, testimonials, insights, CTA), each at the same weight, so nothing stands out as the firm's own story.

Worth keeping: the **scam-warning line** on the jobs page and the idea of a **"recent appointments" list** (role + company), which is strong, verifiable proof.

---

## Traditional agencies

### Kore1 · https://www.kore1.com/

![](screenshots/02-kore1-desktop.jpg)
Full: ![](screenshots/02-kore1-desktop-full.jpg) · Mobile: ![](screenshots/02-kore1-mobile.jpg) · Jobs: ![](screenshots/02-kore1-jobs-desktop.jpg) · Contact: ![](screenshots/02-kore1-contact-desktop.jpg)

- **Sitemap / nav:** Services ▾ (a mega-menu of 30+ staffing pages such as "Hiring-Freeze Contractors" and "PE 100-Day Plan Contractors"), Roles ▾, Industries ▾, Consulting ▾, Resources ▾, About ▾, Search Jobs, **Find Talent**.
- **Homepage order:** stock-photo hero "The Right Hire. The First Time." + Find Talent / Search Jobs → **stat band directly under the hero** (2005 founded · 17 days avg time-to-hire · 92% 12-month retention · Nationwide) → problem ("Hiring Shouldn't Feel Like Guesswork") → 3 service models → 4-step process → "A Bad Hire Is Expensive" (5 costs) → 7 specialties → 14 city locations → more.
- **Jobs:** separate site talent.kore1.com. 84 roles, type and location filters, salary, posted date. The apply form has 6 fields (name, email, phone, LinkedIn, location, resume).
- **Credibility:** time-to-hire and retention stats up front, years in business.
- **CTA / form:** Find Talent leads to a 6-field form + SMS consent, "We respond within 1 business day". An AI chatbot ("Chat with Korey") pops up.
- **Tone:** plain benefit copy. "Not 20 résumés. A small group of aligned, vetted candidates."
- **Strength:** proof in the first screen, and a process explained in 4 steps.
- **Weakness:** generalist (healthcare, trades), stock imagery, an SEO-bloated menu and a chatbot.

### Harvey Nash · https://www.harveynash.co.uk/

![](screenshots/02-harveynash-desktop.jpg)
Full: ![](screenshots/02-harveynash-desktop-full.jpg) · Mobile: ![](screenshots/02-harveynash-mobile.jpg) · Jobs: ![](screenshots/02-harveynash-jobs-desktop.jpg)

- **Nav:** Find Tech Jobs, Specialisms, Talent Solutions, News & Insights, Contact Us, plus an "Existing Contractors" utility link.
- **Homepage order:** H1 "Experts in Technology Recruitment & Solutions" + Find tech talent / Search tech jobs → "We build amazing technology teams" + stats (35+ years, 3,000+ people, £ millions saved, 500,000+…) → long client/candidate testimonial tabs → logo wall → "Get in touch" → news, events and podcasts.
- **Jobs:** 89 jobs with faceted filters and counts (employment type, salary bands, day rates, location, specialism, currency, industry).
- **CTA:** Contact us page and "Submit a vacancy".
- **Tone:** corporate. "We're Harvey Nash, and we build amazing technology and digital teams."
- **Strength:** scale and longevity signals.
- **Weakness:** generic, contract-heavy UK IT. Nothing feels specialist or senior.

### La Fosse · https://www.lafosse.com/

![](screenshots/02-lafosse-desktop.jpg)
Full: ![](screenshots/02-lafosse-desktop-full.jpg) · Mobile: ![](screenshots/02-lafosse-mobile.jpg) · Jobs: ![](screenshots/02-lafosse-jobs-desktop.jpg) · Brief form: ![](screenshots/02-lafosse-brief-desktop.jpg)

- **Nav:** a utility bar (Submit your CV, Submit a brief, Job Search, group brands Recruitment / Academy / Executive / Inovus, Contact, Login) plus a main nav (About, Services, Data & AI, Insights, Life at La Fosse, Community, **Talk to us**).
- **Homepage order:** carousel hero "Built for tech talent. Backed by experience." → services intro → "Trusted by our partners" logos → testimonials from named CTOs and CPOs (GfK, Trainline, Oaktree) → insights → footer.
- **Jobs:** "Job Board" with 7 filters (type, discipline, radius, industry, seniority, technologies, location), search, sort, save job, login.
- **CTA / form:** "Submit a brief" is about 12 fields, 7 required (name, email, phone, company, job title, specialism, perm/contract), plus a brief upload and reCAPTCHA.
- **Tone:** corporate-warm. "From strategic leaders to future game-changers, we connect you with the people who drive transformation."
- **Strength:** testimonials from senior, named buyers (CTO, CPO, CPO-level).
- **Weakness:** a carousel hero, a sprawling multi-brand nav and a heavy form.

### Harrington Starr · https://www.harringtonstarr.com/

![](screenshots/02-harringtonstarr-desktop.jpg)
Full: ![](screenshots/02-harringtonstarr-desktop-full.jpg) · Mobile: ![](screenshots/02-harringtonstarr-mobile.jpg) · Jobs: ![](screenshots/02-harringtonstarr-jobs-desktop.jpg)

- **Nav:** About Us ▾, Job Search, Clients ▾ (Permanent, Contract, Talent Equity List, Fintech Hotspots map, Case study), Candidates ▾, Sectors ▾ (incl. Quantitative Finance), Expertise ▾ (11 functions), Resources ▾, Contact ▾, CV upload and account icons.
- **Homepage order:** video carousel hero ("GLOBAL LEADERS IN FINANCIAL TECH RECRUITMENT" / "EXPLORE FINTECH JOBS" / awards) → salary report download → 12 "Functional Expertise" blocks → featured jobs → about → insights → magazine download → awards → "Quick CV Dropoff" form.
- **Jobs:** keyword, location and radius search, filters (type, salary, 13 sectors), 5 per page across 12 pages (60 roles).
- **Credibility:** salary report, own magazine ("The Financial Technologist"), awards.
- **CTA / form:** multiple lead forms (6–8 fields + marketing opt-in), CV upload with a URL option.
- **Tone:** grand. "At Harrington Starr, we are making success inevitable."
- **Strength:** content assets (salary survey, talent map) as lead magnets for fintech and quant buyers.
- **Weakness:** candidate-first hero on a client business, all-caps condensed display type, carousel, and dense near-identical paragraphs.

---

## Comparison table

| Site | Jobs format | Proof types | Primary CTA | Form / booking | Tone | Notable strength | Notable weakness |
|---|---|---|---|---|---|---|---|
| Bull Moose | Third-party (Consider) portfolio board, 106 named-company jobs, 6 filters + search | Logo grid, 4 stats, named testimonials linked to 7 case studies, full team | Get in touch | 6-field form (3 required), no booking | Confident operator, slightly self-congratulatory | Stage-based offer; testimonial → case study | Empty hero, scroll-reveal text, off-brand jobs |
| Plexus | Own card grid, keyword search, salary, anonymised | Logo marquee, count-up stats, ~12 named testimonials, case studies, ranking, FAQ, salary report | All Jobs / Find Talent | **Calendly call** + 8-field form | Superlative sales ("global leader") | Proof density + FAQ | Visual noise, mixed client/candidate hero |
| Odiin | Separate subsite, search + category chips, salary, explicitly confidential clients | Volume stats, first-name testimonials | Start your journey | ~6-field shared form, no booking | Generic "passionate innovation" | Clean anonymised jobs list | Vague positioning, broken hero video |
| ppl3 | Webflow list, type/location filters, no salary | Founder story, socials | Find a Job / Find Talent | 5 fields incl. Telegram | Crypto slang ("web3 killers") | Founder visibility, Telegram field | No client proof, gimmicky preloader |
| Eos | None (LinkedIn link, sign-in wall) | Anonymous but specific testimonials, backer logo | View Open Roles | mailto only | Terse founder voice | VC → founder → team model story | No jobs, typewriter, thin |
| RecruitBlock (avoid) | Own list, search + practice chips, anonymised, scam warning | Logos, 15 "recent appointments", 2 founders with credentials, testimonials | Discuss a search | 2 required + optional, JD upload, fees shown | Clipped declaratives | Appointments list, scam warning | Looks generated (see above) |
| Kore1 | Separate subsite, 84 roles, filters, salary | Stat band (17 days, 92% retention), years | Find Talent | 6 fields + chatbot | Plain benefits | Proof in first screen | Generalist, stock photos, SEO menu |
| Harvey Nash | 89 jobs, heavy faceted filters | Scale stats, logo wall, long testimonials | Find talent / Search jobs | Contact page | Corporate | Longevity signals | Generic UK IT contracting |
| La Fosse | Job board, 7 filters, save/login | Named CTO/CPO testimonials, logos | Talk to us / Submit a brief | ~12 fields, 7 required | Corporate-warm | Senior named testimonials | Carousel, sprawling nav, long form |
| Harrington Starr | Search + radius + filters, paginated | Salary report, magazine, awards | Start your job search | Several 6–8-field lead forms | Grand ("success inevitable") | Content lead magnets | Candidate-first hero, dense |

---

## Gaps Agora can own

Each gap is tied to a differentiator or requirement in the brief.

1. **Say what Agora does in the first screen, with proof.** No specialist does both. Bull Moose's hero says nothing about recruiting, and Plexus's says it loudly with no evidence beside it. Agora can use a plain H1 (technical recruiters for crypto, quant and fintech) with a stat line directly underneath (55 placements, 3-week average time to hire, 97% probation retention). Kore1 shows the stat band works, without the stock photo.
2. **Founder-led, shown not claimed.** Only Eos and ppl3 put a founder forward, and neither backs it with client proof. Agora can name who runs each search on the For-companies pages and the case studies ("the people who pitch run the search"), with real photos and bios.
3. **Two clear offers.** Bull Moose's Seed → C+ timeline is the closest, but it splits into four stages and three service types. Agora's brief has exactly two offers (early-stage advisory and first hires, scaling delivery). Two side-by-side cards or pages are simpler than anything in the set.
4. **The crypto × TradFi/quant crossover.** Competitors are either crypto-only (Plexus, ppl3, RecruitBlock) or TradFi/fintech-only (Harrington Starr). Odiin lists "Trading" but blurs it with AI and Space. Agora can name crossover hires explicitly in case studies and job tags.
5. **Booking a call first.** Only Plexus offers it, buried on the contact page. Agora can make "Book a call" the primary CTA site-wide, with a 3-field fallback form. That is lighter than every competitor form except RecruitBlock's.
6. **Search-only jobs that respect confidentiality.** Odiin and RecruitBlock show the pattern (anonymised summary, salary, location, one search box). No one offers **private unlisted job pages** for confidential searches or **signed-in application tracking**. Both are unique to Agora and support the "no profile spamming" message: candidates see where they stand.
7. **Named, linked proof instead of volume counters.** Competitors lean on database sizes and placement counts, or anonymous quotes. Agora has named clients (Axiom, Backpack, Helius, Maven11, Reya…), a flagship Atum case study and short Accountable and Thea.ai stories. Tie each testimonial to its case study (as Bull Moose does) and consider a short "recent placements" list (role · company · stage), a calmer version of RecruitBlock's appointments grid.
8. **Calm, formal, no motion gimmicks.** Count-ups, typewriters, scroll-reveal paragraphs, preloaders and autoplay video appear on at least five of the ten sites. A static, dense, well-spaced layout, with the existing logo strip as the only motion, will read as more serious than the whole specialist set.
9. **Candidate trust details.** RecruitBlock's "Check an approach claiming to be from us" line and ppl3's Telegram field are small touches that fit crypto candidates. They are worth borrowing in Agora's own form, alongside the optional Google sign-in and CV-or-LinkedIn/X apply.

## Sources

- Bull Moose: https://www.bullmoose.co/ · /partners · /contact · https://jobs.bullmoose.co/jobs · legacy case-study URLs seen in search: https://salmon-ruby-pzm3.squarespace.com/writing/case-study-conduit
- Plexus: https://plexusrs.com/ · https://plexusrs.com/jobs/ · https://plexusrs.com/contact-us/
- Odiin: https://odiin.tech/ · https://odiin.tech/contact/ · https://www.odiinhub.com/jobs · identification via https://himalayas.app/companies/odiin.md (odiin.io checked and rejected)
- ppl3: https://www.ppl3.co/ · /job-listings · /find-talent (ppl3.com checked: domain for sale)
- Eos: https://eostalent.co/ · Jobs link https://www.linkedin.com/company/eos-talent/jobs/ (sign-in wall)
- RecruitBlock: https://recruitblock.io/ · /jobs/ · /quick-register/
- Kore1: https://www.kore1.com/ · https://talent.kore1.com/careers · https://www.kore1.com/staffing-solutions-contact/
- Harvey Nash: https://www.harveynash.co.uk/ · https://www.harveynash.co.uk/jobs
- La Fosse: https://www.lafosse.com/ · /jobs/ · /submit-a-brief/
- Harrington Starr: https://www.harringtonstarr.com/ · /candidates/job-search/
- Robert Walters (blocked by bot protection, not analysed): https://www.robertwalters.co.uk/expertise/technology/software-recruitment.html
- Search queries run on 3 Dec 2026: "software recruiters", "software engineering recruitment agency", plus identification searches for each specialist.
