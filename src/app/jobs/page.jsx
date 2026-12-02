import JobsBoard from './jobs-board';
import { loadPublicJobs } from '@/lib/public-jobs.server';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
    title: 'Crypto, Fintech & Trading Jobs',
    description: 'Open roles in crypto, fintech and high-frequency trading: engineering, '
        + 'quant research, trading and business development. Apply directly to Agora4.',
    path: '/jobs',
});

export const dynamic = 'force-dynamic';

export default async function JobsPage() {
    const result = await loadPublicJobs();
    return <JobsBoard jobs={result.jobs} unavailable={result.unavailable} />;
}
