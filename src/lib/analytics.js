'use client';

import posthog from 'posthog-js';
import { cleanPath, sanitizeEventProperties } from '@/lib/analytics-events';

export function currentPath() {
    if (typeof window === 'undefined') return undefined;
    return cleanPath(window.location.pathname);
}

// The only way site code should send a custom event. Unknown events and
// properties outside the contract in analytics-events.js are dropped.
export function track(event, properties = {}) {
    if (typeof window === 'undefined') return;
    const clean = sanitizeEventProperties(event, properties);
    if (clean === null) {
        if (process.env.NODE_ENV !== 'production') {
            console.warn(`[analytics] dropped unknown event "${event}"`);
        }
        return;
    }
    // posthog.__loaded is false when no key is configured (local dev, tests).
    if (!posthog.__loaded) return;
    posthog.capture(event, clean);
}
