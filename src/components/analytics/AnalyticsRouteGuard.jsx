'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import posthog from 'posthog-js';
import { isStaffPath } from '@/lib/analytics-events';

// Client-side navigation does not re-run instrumentation-client, so this
// pauses session recording while a visitor is inside /staff and resumes it
// when they leave. Events on /staff are already dropped by before_send.
// True when recording is off because of /staff (either this guard stopped
// it, or the visit started on /staff and init left it disabled). Recording is
// only resumed in that case, so project-level recording settings still apply.
let pausedForStaff = typeof window !== 'undefined' && isStaffPath(window.location.pathname);

export default function AnalyticsRouteGuard() {
    const pathname = usePathname();
    useEffect(() => {
        if (!posthog.__loaded) return;
        if (isStaffPath(pathname)) {
            if (posthog.sessionRecordingStarted()) {
                posthog.stopSessionRecording();
                pausedForStaff = true;
            }
        } else if (pausedForStaff) {
            pausedForStaff = false;
            posthog.startSessionRecording();
        }
    }, [pathname]);
    return null;
}
