// PostHog bootstrap. Next.js runs this file in the browser before the app
// hydrates (https://nextjs.org/docs/app/api-reference/file-conventions/instrumentation-client).
//
// Privacy posture:
// - Cookieless: persistence is in memory, so nothing is written to cookies or
//   localStorage, and a visitor is anonymous unless explicitly identified
//   (the public site never identifies anyone).
// - Events go through /ingest on our own domain (see next.config.mjs).
// - Session recordings mask every input.
// - Nothing is captured on /staff, which shows candidate data.
import posthog from 'posthog-js';
import { isStaffPath } from '@/lib/analytics-events';

const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;

const pathOf = (url) => {
    try {
        return new URL(url).pathname;
    } catch {
        return null;
    }
};

if (key && typeof window !== 'undefined') {
    posthog.init(key, {
        api_host: '/ingest',
        ui_host: process.env.NEXT_PUBLIC_POSTHOG_UI_HOST || 'https://eu.posthog.com',
        persistence: 'memory',
        person_profiles: 'identified_only',
        autocapture: true,
        capture_pageview: 'history_change',
        capture_pageleave: true,
        enable_heatmaps: true,
        disable_session_recording: isStaffPath(window.location.pathname),
        session_recording: {
            maskAllInputs: true,
            maskTextSelector: '[data-ph-mask]',
        },
        before_send: (event) => {
            const url = event?.properties?.$current_url;
            if (url && isStaffPath(pathOf(url))) return null;
            if (!url && isStaffPath(window.location.pathname)) return null;
            return event;
        },
    });
}
