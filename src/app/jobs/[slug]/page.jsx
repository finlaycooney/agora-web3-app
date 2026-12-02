import { cache } from 'react';
import { notFound, permanentRedirect, redirect } from 'next/navigation';
import { loadPublicJobs } from '@/lib/public-jobs.server';
import { findJobBySegment, jobPath, jobPathSegment } from '@/lib/job-paths';
import { absoluteUrl, jobPostingJsonLd, jobSummary, jsonLdString, pageMetadata } from '@/lib/seo';
import JobPostingView from './job-posting-view';

// Always rendered per request so a closed job stops being advertised at once.
export const dynamic = 'force-dynamic';

const loadJob = cache(async (segment) => {
    const { jobs, unavailable } = await loadPublicJobs();
    if (unavailable) {
        // Never answer 404 because the database is down: that would tell
        // Google live jobs are gone. A 500 makes crawlers retry later.
        throw new Error('Job listings are temporarily unavailable.');
    }
    return findJobBySegment(jobs, segment);
});

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const job = await loadJob(slug);
    if (!job || job.applicationOpen === false) {
        return { title: 'Job not available', robots: { index: false, follow: true } };
    }
    const location = job.location && job.location !== 'Flexible' ? `, ${job.location}` : '';
    return pageMetadata({
        title: `${job.title}${location}`,
        description: jobSummary(job) || `Apply for ${job.title} with Agora4.`,
        path: jobPath(job),
    });
}

export default async function JobPage({ params }) {
    const { slug } = await params;
    const job = await loadJob(slug);

    // Unpublished or unlisted: 404 (Google treats 404 and 410 the same for
    // expired jobs; App Router pages cannot emit 410).
    if (!job) notFound();
    // Listed but no longer accepting applications: send people to the board.
    if (job.applicationOpen === false) redirect('/jobs');
    // Old title variant or raw database slug: move to the canonical URL.
    if (slug !== jobPathSegment(job)) permanentRedirect(jobPath(job));

    const { data: structuredData } = jobPostingJsonLd(job, { url: absoluteUrl(jobPath(job)) });

    return (
        <>
            {structuredData ? (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: jsonLdString(structuredData) }}
                />
            ) : null}
            <JobPostingView job={job} />
        </>
    );
}
