import { loadPublicJobs } from '@/lib/public-jobs.server';
import { absoluteUrl } from '@/lib/seo';
import { jobPath } from '@/lib/job-paths';

// Generated per request so closed jobs drop out as soon as they close.
export const dynamic = 'force-dynamic';

export default async function sitemap() {
    const { jobs } = await loadPublicJobs();
    const openJobs = (jobs ?? []).filter((job) => job.applicationOpen !== false);
    const latestJob = openJobs
        .map((job) => (job.publishedAt ? new Date(job.publishedAt) : null))
        .filter((date) => date && !Number.isNaN(date.getTime()))
        .sort((a, b) => b - a)[0];

    return [
        { url: absoluteUrl('/'), changeFrequency: 'weekly', priority: 1 },
        {
            url: absoluteUrl('/jobs'),
            changeFrequency: 'daily',
            priority: 0.9,
            ...(latestJob ? { lastModified: latestJob } : {}),
        },
        { url: absoluteUrl('/for-employers'), changeFrequency: 'monthly', priority: 0.7 },
        { url: absoluteUrl('/privacy'), changeFrequency: 'yearly', priority: 0.2 },
        ...openJobs.map((job) => ({
            url: absoluteUrl(jobPath(job)),
            changeFrequency: 'weekly',
            priority: 0.8,
            ...(job.publishedAt ? { lastModified: new Date(job.publishedAt) } : {}),
        })),
    ];
}
