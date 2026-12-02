'use client';

import Link from 'next/link';
import { track, currentPath } from '@/lib/analytics';

// next/link that records a `cta_clicked` event. Lets server components add
// click tracking without becoming client components. Renders exactly the
// same markup as <Link>.
export default function TrackedLink({ ctaId, ctaLocation, onClick, ...props }) {
    return (
        <Link
            {...props}
            onClick={(event) => {
                track('cta_clicked', { cta_id: ctaId, location: ctaLocation, source_page: currentPath() });
                onClick?.(event);
            }}
        />
    );
}
