# 08 · Structural directions

Phase 2 synthesis, 3 Dec 2026. Three ways to order the homepage and weight the site. All three share the same sitemap and nav (06), the same job, apply and tracking pages (07 §2 to §9), and the same rules (no motion except the logo strip, tight spacing, confirmed facts only). They differ in what the homepage leads with and which pages carry the most weight.

References: **01** to **05** = the Phase 1 research files; "§" names the heading.

## Recommendation

**Direction A, proof-led.** The homepage states what Agora does in one sentence, then shows named clients, the four confirmed numbers and the two offers before anything else. Founders (audience 1) mostly arrive warm to *check* Agora, not to discover it (05 §1 Likely entry points), so the fastest route to "credible, well-informed, strong track record" is to put verifiable proof in the first screen. Senior engineers (audience 2) are served by a "See open roles" button in the hero, a persistent Jobs nav item and a jobs band lower on the page, and most of them land on job pages anyway (05 §Key findings). Direction A borrows one element from B (an Insights band and "how Agora works" section) so "well-informed" is covered without making the homepage an editorial page.

Wireframes in `wireframes/` show Direction A.

## Direction A · Proof-led (recommended)

**Homepage order**
1. Hero: plain H1 (technical recruiters for crypto, quant and fintech) + one line + Book a call / See open roles
2. Client logo strip, labelled "Teams we've hired for"
3. Numbers row: 55 placements · 3 weeks average time to hire · 97% probation retention · 6 heads of engineering this year
4. Two offers: Early-stage / Scaling teams
5. How Agora works: founder-led, crypto × quant crossover, shortlist quality, no profile spamming
6. Case studies: Atum (flagship) + Accountable + Thea.ai
7. Testimonial (hideable until approved)
8. Who runs your search (founders; hideable until photos exist)
9. Open roles preview (5 rows + count)
10. Insights (3 latest)
11. Closing CTA: Book a call / send a note

At 1440x900, sections 1 to 3 fit in the first screen; at 390px the H1, CTAs and logos do.

**Favours:** founders/CTOs (1) and heads of talent (5); VCs (3) are well served through the early-stage page.

**Trade-offs**
- + Answers "what, for whom, proof" within seconds, the brief's core test (00-brief; 03 §Borrow 1 to 3). No competitor does both the plain statement and the proof in the fold (02 §Gaps 1).
- + Uses only proof that exists today (logos, numbers, named case studies). Sections that need content still in production (testimonials, team) can be hidden without breaking the page.
- + Calm and dense rather than spacious, which matches Fin's dislike of blank space (01 §Key findings).
- − Numbers rows can read as boasting. Mitigation: plain labels, no tickers, no superlatives (03 §Avoid 3, 7).
- − Fin thinks the case studies are "not impressive" (agora-positioning, Round 3). Mitigation: short format with a fact box, so they read as evidence, not showpieces (04 §7).
- − Candidates get a secondary CTA, not the hero. Acceptable because candidate traffic mostly enters on job pages (05 §Key findings).

## Direction B · Expertise-led

**Homepage order**
1. Hero: H1 on the crypto × TradFi/quant crossover + latest market insight as a featured card
2. Markets: Crypto · Quant · Fintech practice columns with typical roles
3. Latest insights / market data (3 to 5 items)
4. Logo strip
5. Two offers
6. Founders and how a search runs
7. Case studies
8. Numbers
9. Closing CTA

**Favours:** VCs (3) and senior engineers/quants (2), who share and read market data; also supports search traffic over time.

**Trade-offs**
- + Strong on "well-informed" and the crossover differentiator (02 §Gaps 4); resembles how Variant and a16z lead with writing (03 §Part B, Writing as proof).
- + Insights content is the one proof Fin says he has "plenty" of (00-brief, Proof).
- − Depends on a steady publishing rhythm. A stale featured insight in the hero damages credibility faster than a missing one.
- − Delays the direct proof (logos, numbers) to the second screen, so the founder's 10-second check is weaker (05 §1 First 10 seconds).
- − Editorial homepages fit firms everyone already knows; a recruiter still has to explain itself (03 §Avoid 10, same reasoning).

## Direction C · Jobs-led

**Homepage order**
1. Hero: H1 + job search box + "Hiring? Book a call" secondary
2. Live roles list (8 to 10 rows)
3. Logo strip
4. Numbers
5. Two offers
6. Case studies
7. How we work with candidates
8. Closing CTA (split: companies / candidates)

**Favours:** senior engineers (2) and juniors (4).

**Trade-offs**
- + Shows real activity immediately (live roles are proof of current demand); gives candidates zero-click access.
- + Simple to keep fresh: jobs come from the backend.
- − Contradicts the brief: the site is "client-first", and founders are audience 1 (00-brief). A search box in the hero signals job board, not search partner. Plexus does this and its hero splits the message (02 §Plexus, Weakness); Harrington Starr's candidate-first hero has the same problem (02 §Harrington Starr).
- − Anonymised roles in the hero ("Seed-stage L2 protocol") show less proof to a founder than named client logos do.
- − With 20 to 30 roles, a quiet week makes the homepage look thin.

## Side by side

| | A · Proof-led | B · Expertise-led | C · Jobs-led |
|---|---|---|---|
| Fold content (1440) | H1, CTAs, logos, numbers | H1, featured insight | H1, search, first roles |
| Founders (1) | Strong | Medium | Weak |
| Senior eng/quants (2) | Medium (button + band + job pages) | Medium | Strong |
| VCs (3) | Medium (early-stage page) | Strong | Weak |
| Heads of talent (5) | Strong (numbers in fold) | Medium | Weak |
| "Obvious what we do" | Strong | Medium | Medium (reads as job board) |
| Content risk | Low (proof exists) | High (needs regular publishing) | Low |
| Matches client-first brief | Yes | Partly | No |

## Why A, tied to Fin's priorities

1. **Audience order.** Founders first, senior engineers second (00-brief). A gives founders the fold and gives candidates a hero button, a nav item and job pages built as landing pages. C reverses the order; B serves neither first.
2. **Client-first credibility.** Fin's three words are "credible, well-informed, strong track record". A puts the track record (logos, numbers, cases) in the first two screens and covers "well-informed" with an Insights band and the crossover point. B covers "well-informed" best but pushes the track record down.
3. **Conversion.** Every A section for companies ends at "Book a call", with the 3-field form one click away; best in class against competitors (02 §Gaps 5).
4. **Low dependency on new content.** A launches with confirmed facts only. B needs an insights cadence; testimonials and team photos are hideable in all three.

## Sources

00-brief.md; agora-positioning (team memory, rounds 1 to 3); 01 §Key findings; 02 §Plexus, §Harrington Starr, §Gaps Agora can own; 03 §Part B, §Patterns to borrow, §Patterns to avoid; 04 §7; 05 §Key findings, §1 Founders, §Page × audience matrix.
