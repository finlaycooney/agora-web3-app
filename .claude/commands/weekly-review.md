---
description: Weekly growth review. Runs the analyst, writes a Slack-ready summary under 200 words, and has the builder open a draft PR for the single highest-confidence fix.
---

Run the weekly agora4.xyz review. Follow every ground rule in `CLAUDE.md`. Nothing is merged or deployed; Fin decides.

1. **Analyse.** Use the `analyst` agent to analyse the last 7 days (with 28-day context) of PostHog and, if available, Search Console data. It writes `docs/audit/<today>-analysis.md`. Wait for it to finish and read the report.

2. **Summarise for Slack.** Write a summary of **under 200 words** in plain text that pastes cleanly into Slack:
   - One line each for the four primary metrics: this week's count, the change versus last week, and a "low sample" flag where the analyst flagged one.
   - The top 2–3 findings, one sentence each.
   - The fix chosen for this week (step 3), or "no build this week" and why.
   - A link or path to the full report.
   Don't post it anywhere yourself. Print it at the end so Fin can paste it, unless Fin has explicitly asked for it to be posted to a named channel.

3. **Build one fix.** Take the hypothesis the analyst marked `RECOMMENDED FOR BUILD`. If there isn't one, take the top open item from the latest ranked fix list in `docs/audit/` that needs no brand, copy, schema or production-data approval. Use the `builder` agent to implement **only that one** change and open it as a **draft PR**, with before/after notes and the metric to watch.
   - If the data was too thin for a confident hypothesis, prefer a fix-list item over a data-driven guess, and say so in the summary.
   - If nothing qualifies, skip the build and say why.

4. **Finish** by printing the Slack summary, the analysis report path and the draft PR link.
