# 10 · Open questions for Fin

Phase 2 synthesis, 3 Dec 2026. Decisions only Fin can make, deduplicated from 01 to 05 and Phase 2. Each has one line of context, the options and a recommendation. Numbers (Q1, Q2…) are referenced from 06, 07, 09 and the wireframes.

## Most important (answer before the build starts)

Q1 to Q8 change page structure or launch content. Q9 onwards can be answered during the build.

---

**Q1. Efferd licence: Free or Pro?**
Context: free blocks cover about 70% of sections; Pro is a one-time $149 (one person) or $399 (team of up to 10), commercial use allowed, no refunds (03 §Pricing and licence).
Options: (a) Free only; (b) Pro, one seat, $149; (c) Team, $399, if two or more people will pull Pro blocks.
**Recommendation: (a) start Free.** The recommended wireframes use free blocks everywhere except Team 9 (P) on About, which has a free alternative (Team 3). Buy one Pro seat only if the developer wants a specific Pro block (e.g. CTA 14 with calendar buttons).

**Q2. Logo strip: details of the calm version.**
Context: Fin wants to keep the scrolling strip (00-brief). Research flags marquees as motion with no information (03 §Avoid 9), so we keep it but make it calm: slow (about 40s per loop), pauses on hover and keyboard focus, stops for `prefers-reduced-motion`, static grid on mobile, greyscale, real alt text, placed directly under the hero.
Options to confirm: (a) caption "Teams we've hired for" vs "Clients include" vs no caption; (b) logos link to case studies where one exists, or not; (c) greyscale always, or colour on hover (current site).
**Recommendation:** caption "Teams we've hired for"; link Atum, Accountable and Thea to their case studies; greyscale always.

**Q3. Which logos go in the strip?**
Context: the current strip shows 5 logos not on the confirmed client list (Bagel, Jupiter, Monkey Tilt, Perena, Orca) and omits 5 confirmed clients (Trojan, Accountable, Spire Labs, Atum, Thea) (01 §Page: Home, content gaps).
Options: (a) confirmed 10 only; (b) confirmed 10 plus any of the 5 Fin confirms as clients; (c) keep the current strip as is.
**Recommendation: (a) now, (b) once confirmed.** Showing a logo implies a client relationship; each needs to be true and ideally approved by the client.

**Q4. Show salary ranges on jobs?**
Context: 91% of US candidates say a salary range affects whether they apply (04 §1); the current site often says "Competitive" (01 §Page: Jobs).
Options: (a) always a range; (b) a range by default, "Competitive, shared on first call" when a client refuses; (c) never.
**Recommendation: (b).** It also feeds Google for Jobs `baseSalary`.

**Q5. Use the word "contingency" on the site?**
Context: Fin said never show prices; it's unclear whether the fee model counts (05 §1, Before converting).
Options: (a) say "contingency: no fee unless we place someone"; (b) say "no upfront fees" without the word; (c) say nothing, cover it on the call.
**Recommendation: (a) in the company FAQ only**, not in heroes. It answers the founder's first cost question without showing a price, and it's a real difference from retained search.

**Q6. VCs: a section or a page?**
Context: VCs are audience 3; the early-stage page tells the same VC-intro story from the founder's side (05 §3, §Where audiences conflict).
Options: (a) a "Working with VCs and portfolios" section on the early-stage page; (b) a separate /vcs page; (c) both.
**Recommendation: (a).** Revisit if Fin starts sending VCs a link on purpose; then a page with its own URL is worth it.

**Q7. Candidate sign-up without a specific role?**
Context: the brief says "candidate sign-up and apply"; the no-results state and candidate page need an exit when no role fits (04 §1; 05 §2).
Options: (a) yes, "Send us your profile" (/apply) with the same form; (b) no, applications only to live roles.
**Recommendation: (a).** It matches "open to all, screened behind the scenes" and turns zero results into a lead.

**Q8. The Thea testimonial also appears on Plexus's site.**
Context: Plexus shows Thea.ai as a client in a homepage testimonial (02 §Key findings), so prospects may see both.
Options: (a) use Thea as planned, with a specific story (head of engineering and head of marketing); (b) lead with Atum, Accountable and Reya testimonials and keep Thea as a short case study only; (c) drop Thea.
**Recommendation: (b).** Specifics make the Thea case credible; giving the testimonial slot to a client not shared with a competitor avoids a side-by-side comparison.

---

## During the build

**Q9. Maven11: client, VC partner or both?** Context: it is the one VC-type name on the list (05 §Key findings). Options: show as client; as VC partner on the early-stage page; both. **Recommendation:** whatever is literally true, with Maven11's approval before naming it as a partner.

**Q10. Which logos are early-stage vs later-stage/trading?** Context: logo order should differ by page (05 §Where audiences conflict). Options: tag each logo in the CMS; one order everywhere. **Recommendation:** tag each logo; it's a one-time 5-minute task.

**Q11. What can anonymised jobs reveal?** Context: the company line and facts replace a logo (04 §1, §2). Options: stage + market only; plus funding band and team size; plus investors. **Recommendation:** stage, market, funding band and team size, plus "client name shared after a first call".

**Q12. What response time can Agora promise candidates, and show "Not progressing"?** Context: tracking only builds trust if it's honest (04 §4). Options: state "within N working days"; no time promise; show or hide closed statuses. **Recommendation:** promise only a time the team can keep, and show "Not progressing" with one kind sentence.

**Q13. Private links: one per job or one per recipient, and default expiry?** Context: per-recipient links can be revoked individually and show who opened them (04 §5). Options: per job; per recipient; expiry 14 / 30 / none. **Recommendation:** per recipient, 30-day default, staff can extend or revoke.

**Q14. Which email domain goes in the authenticity line?** Context: trading firms and RecruitBlock publish "we only contact you from…" lines (03 §Borrow 8; 02 §RecruitBlock). Options: @agora4.xyz; another domain; skip the line. **Recommendation:** use the domain all recruiters actually send from.

**Q15. Booking tool, call length and who takes calls; CTA wording?** Context: booking is the primary conversion (00-brief; 04 §6). Options: Calendly or Cal.com; 30 or 20 minutes; round robin vs named founder; "Book a call" vs "Talk to a founder". **Recommendation:** whichever tool the team already uses, 30 minutes, named founders; "Book a call" on buttons and "Talk to a founder" as the contact page H1.

**Q16. Locations: offices or network?** Context: the brief says "network: US and EU (London, NYC, Chicago), plus APAC". Options: "Offices in…"; "Hiring across…"; omit. **Recommendation:** "Hiring across London, New York, Chicago and APAC" unless there are physical offices.

**Q17. Keep Telegram as a contact route?** Context: today the only company contact is a personal Telegram link (01 §Company journey). Options: drop; keep as a secondary route with a company handle; keep personal. **Recommendation:** secondary route with a company handle, below booking and email.

**Q18. Publish a "recent placements" list (role · company type)?** Context: a calmer version of RecruitBlock's appointments grid is strong, verifiable proof (02 §Gaps 7). Options: yes on Home or About; no. **Recommendation:** P2; only with client permission per line.

**Q19. Case studies Fin thinks are "not impressive".** Context: round 3 interview. Options: full long form for all three; long Atum + short Accountable and Thea; numbers only. **Recommendation:** long Atum + two short ones with a fact box; concrete facts carry more weight than polish (04 §7).

**Q20. How much page copy should Fin edit himself?** Context: Fin edits without a developer (00-brief). Options: only collections (case studies, insights, team, logos, numbers, FAQ); also heroes and section copy. **Recommendation:** collections plus a "site settings" record for numbers; section copy editable too if the CMS makes it cheap.

**Q21. "For candidates" or "Insights" in the top nav?** Context: the nav is capped at 5 items + CTA (06). Options: keep Insights in the bar and reach For candidates from Jobs and the footer; swap them. **Recommendation:** keep Insights ("well-informed" is a brand goal); candidates use Jobs.

**Q22. Where does client work come from?** Context: referral and VC intros vs search vs outbound decides how much the homepage explains vs confirms (05 Open questions 1). **Recommendation:** Fin estimates the split; if search is significant, add plain-language market pages later (P2).

**Q23. Email job alerts?** Context: a no-results exit and a reason to come back (04 §1). Options: build at launch; later; never. **Recommendation:** later (P1); launch with "Send us your profile".

**Q24. Split jobs into "Experienced" and "Early career" entry links?** Context: trading firms do this (03 §Part B, Careers pages); juniors are audience 4. Options: split; one list. **Recommendation:** one list with level in the title; 20 to 30 roles don't need a split.

**Q25. Insights: migrate Medium, and offer email updates?** Context: three Medium posts exist (01 §Page: Home). Options: migrate and redirect; keep on Medium; add subscription or gated reports. **Recommendation:** migrate the three posts; add an ungated email signup once there is a publishing rhythm.

**Q26. Name the recruiter on each job page?** Context: supports founder-led (04 §2). Options: name and photo; team name only. **Recommendation:** name and photo, set per job in the staff UI.

## Sources

00-brief.md; agora-positioning (team memory); 01 §Page: Home, §Page: Jobs, §Company journey, §Page inventory; 02 §Key findings, §RecruitBlock, §Gaps Agora can own; 03 §Pricing and licence, §Part B, §Patterns to borrow, §Patterns to avoid; 04 §1, §2, §4, §5, §6, §7; 05 §Key findings, §1 to §3, §Where audiences conflict, §Open questions for Fin.
