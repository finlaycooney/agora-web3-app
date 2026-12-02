# Analytics: note for the privacy policy

**Status:** draft for Fin and legal review. This note doesn't change any legal copy on the site. Use it to update the privacy policy and the candidate privacy notice (`candidate-privacy-notice-draft.md`).

## What the site now does

- **Tool:** PostHog (EU cloud, `eu.i.posthog.com`), loaded through our own domain at `agora4.xyz/ingest`.
- **No cookies or local storage for analytics.** PostHog runs with in-memory persistence, so nothing is stored on the visitor's device. A visitor gets a new anonymous ID on every full page load, and nobody is identified.
- **What is collected:** pages viewed and left, clicks (autocapture), heatmap data, anonymised session recordings with **every form input masked**, and named events (job viewed, apply clicked, application submitted, enquiry started and submitted, CTA and contact clicks) carrying only IDs, booleans and page paths.
- **What is never sent to PostHog:** names, email addresses, CV contents, professional URLs, free-text answers or enquiry messages. The code enforces this with an allowlist (`src/lib/analytics-events.js`) that drops any other property.
- **Staff workspace:** analytics and recordings are disabled on `/staff`.
- **IP addresses:** turn on "Discard client IP data" in the PostHog project settings so IPs aren't stored. That's a setting, not code.
- **Vercel Web Analytics and Speed Insights** were already on the site and are cookieless.
- **Company enquiry form:** submissions are emailed to Agora via Resend (a processor) and aren't stored in the site database or sent to analytics.

## Suggested privacy policy wording (for legal review)

> We use PostHog, hosted in the EU, to understand how visitors use our website, for example which pages are visited and where people leave a form. PostHog runs without cookies and without storing anything on your device, and we do not use it to identify you. Session recordings mask everything typed into forms. We never send your name, email address, CV or messages to PostHog. Our lawful basis is our legitimate interest in improving the website.
>
> When you send us an enquiry, we receive it by email through our email provider, Resend, and use it only to reply to you.

Legal should confirm whether session recordings need a consent prompt under PECR/ePrivacy in the UK and EU, even without cookies. If they do, set `disable_session_recording: true` in `src/instrumentation-client.js` until consent is given.
