'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Briefcase, Building2, Clock, DollarSign, MapPin } from 'lucide-react';
import { JobDocumentView } from '@/components/staff-preview/job-document';
import SignalSubmissionModal from '@/components/common/SignalSubmissionModal';
import { track, currentPath } from '@/lib/analytics';
import { inferJobCategory, jobLocationType } from '@/lib/analytics-events';

// Same document styling as the job detail modal on /jobs.
const PUBLIC_DOCUMENT_CLASSES =
    'text-gray-300 [&_p]:text-gray-300 [&_li]:text-gray-300 [&_ul]:text-gray-300 '
    + '[&_ol]:text-gray-300 [&_blockquote]:text-gray-300 [&_h2]:text-white '
    + '[&_h3]:text-white [&_a]:text-cyan-300 [&_blockquote]:border-white/20';

async function fetchJobStillOpen(jobId) {
    const response = await fetch('/api/public/jobs', { cache: 'no-store' });
    if (!response.ok) throw new Error(`public listing returned ${response.status}`);
    const payload = await response.json();
    const fresh = (payload?.jobs ?? []).find((entry) => entry.id === jobId);
    return Boolean(fresh) && fresh.applicationOpen !== false;
}

export default function JobPostingView({ job }) {
    const [applyOpen, setApplyOpen] = useState(false);
    const [availability, setAvailability] = useState('open');

    useEffect(() => {
        track('job_viewed', {
            job_id: job.id,
            category: inferJobCategory(job.title),
            location_type: jobLocationType(job),
            view_type: 'page',
        });
    }, [job]);

    const publishedAt = job.publishedAt ? new Date(job.publishedAt) : null;
    const publishedAtValid = publishedAt !== null && !Number.isNaN(publishedAt.getTime());
    const responsibilities = Array.isArray(job.responsibilities) ? job.responsibilities : [];

    const openApply = () => {
        track('job_apply_clicked', { job_id: job.id, source_page: currentPath() });
        setApplyOpen(true);
    };

    return (
        <div className="min-h-screen text-white px-4 md:px-8 pt-28 pb-16 font-outfit relative bg-[#00244b]">
            <div className="fixed inset-0 bg-[radial-gradient(800px_circle_at_top_center,_#67bed915,_transparent)] pointer-events-none -z-10" />

            <div className="max-w-4xl mx-auto">
                <Link
                    href="/jobs"
                    className="inline-flex items-center gap-2 font-mono text-xs text-cyan-300 hover:text-cyan-200 mb-6"
                >
                    <ArrowLeft size={14} /> [ ALL_POSITIONS ]
                </Link>

                <article className="bg-[#020b1a] border border-white/10 rounded-3xl overflow-hidden flex flex-col md:flex-row">
                    <aside className="md:w-1/3 bg-white/[0.02] md:border-r border-white/5 p-8 relative">
                        <div className="inline-flex items-center space-x-2 text-cyan-400 mb-4 bg-cyan-900/20 px-3 py-1 rounded-full border border-cyan-500/20">
                            <Briefcase size={14} aria-hidden="true" />
                            <span className="text-[10px] font-mono uppercase tracking-wider">{job.type}</span>
                        </div>

                        <h1 className="text-3xl font-bold text-white mb-6 leading-tight">{job.title}</h1>

                        <dl className="space-y-4 mb-8 text-gray-400 text-sm font-mono">
                            {job.company ? (
                                <div className="flex items-center space-x-3">
                                    <dt><Building2 size={16} className="text-gray-500" aria-label="Company" /></dt>
                                    <dd>{job.company}</dd>
                                </div>
                            ) : null}
                            <div className="flex items-center space-x-3">
                                <dt><MapPin size={16} className="text-gray-500" aria-label="Location" /></dt>
                                <dd>{job.location}</dd>
                            </div>
                            <div className="flex items-center space-x-3">
                                <dt><DollarSign size={16} className="text-gray-500" aria-label="Salary" /></dt>
                                <dd>{job.salary}</dd>
                            </div>
                            {publishedAtValid ? (
                                <div className="flex items-center space-x-3">
                                    <dt><Clock size={16} className="text-gray-500" aria-label="Posted" /></dt>
                                    <dd>
                                        <time dateTime={publishedAt.toISOString()}>
                                            Posted on {publishedAt.toLocaleDateString('en-GB', {
                                                month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC',
                                            })}
                                        </time>
                                    </dd>
                                </div>
                            ) : null}
                        </dl>

                        {(job.tags ?? []).length > 0 ? (
                            <ul className="flex flex-wrap gap-2" aria-label="Skills">
                                {job.tags.map((tag) => (
                                    <li key={tag} className="text-[10px] font-mono text-cyan-200/60 bg-white/5 border border-white/10 px-2 py-1 rounded-md uppercase tracking-tighter">
                                        #{tag}
                                    </li>
                                ))}
                            </ul>
                        ) : null}
                    </aside>

                    <div className="md:w-2/3 p-8 md:p-10 flex flex-col">
                        <div className="prose prose-invert max-w-none mb-10 flex-grow">
                            <h2 className="text-xl font-semibold mb-4 text-white">Role Overview</h2>
                            {job.descriptionDocument ? (
                                <JobDocumentView document={job.descriptionDocument} className={PUBLIC_DOCUMENT_CLASSES} />
                            ) : (
                                <p className="text-gray-300 leading-relaxed mb-6 font-light whitespace-pre-line">
                                    {job.description}
                                </p>
                            )}
                            {responsibilities.length > 0 ? (
                                <>
                                    <h2 className="text-xl font-semibold mb-4 text-white">Key Responsibilities</h2>
                                    <ul className="list-disc list-outside ml-4 space-y-2 text-gray-300 font-light marker:text-cyan-500">
                                        {responsibilities.map((item) => <li key={item}>{item}</li>)}
                                    </ul>
                                </>
                            ) : null}
                        </div>

                        <div className="pt-6 border-t border-white/10 mt-auto flex flex-col items-end gap-3">
                            <button
                                type="button"
                                onClick={openApply}
                                className="font-mono text-sm text-[#020b1a] bg-cyan-400 hover:bg-cyan-300 px-8 py-3 rounded-xl transition-all duration-300 font-bold flex items-center gap-2 shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:shadow-[0_0_30px_rgba(34,211,238,0.5)]"
                            >
                                <span>APPLY NOW</span>
                                <ArrowRight size={18} aria-hidden="true" />
                            </button>
                            {availability === 'unavailable' ? (
                                <p className="font-mono text-xs text-amber-200">
                                    This position is no longer accepting applications.
                                </p>
                            ) : null}
                        </div>
                    </div>
                </article>
            </div>

            <SignalSubmissionModal
                isOpen={applyOpen}
                onClose={() => setApplyOpen(false)}
                job={job}
                availability={availability}
                onCheckAvailability={() => fetchJobStillOpen(job.id)}
                onJobUnavailable={() => setAvailability('unavailable')}
            />
        </div>
    );
}
