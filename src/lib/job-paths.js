// Public job URLs. Database slugs are opaque (`job-<uuid>`), so the public
// path is built from the title and location plus a short, stable id suffix:
//   /jobs/senior-rust-engineer-remote-europe-1a2b3c4d5e6f
// Lookups use only the suffix, so a title edit changes the path without
// breaking old links (the page redirects to the current canonical path).

const DB_SLUG = /^job-([0-9a-f]{8})-?([0-9a-f]{4})-?[0-9a-f]{4}-?[0-9a-f]{4}-?[0-9a-f]{12}$/i;
const SUFFIX_LENGTH = 12;

export function slugify(value, max = 60) {
    return String(value ?? '')
        .normalize('NFKD')
        .replace(/[̀-ͯ]/g, '')
        .toLowerCase()
        .replace(/&/g, ' and ')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, max)
        .replace(/-+$/g, '');
}

function idSuffix(id) {
    const match = DB_SLUG.exec(String(id ?? ''));
    if (!match) return null;
    return String(id).replace(/^job-/i, '').replace(/-/g, '').slice(0, SUFFIX_LENGTH).toLowerCase();
}

function locationPart(job) {
    const place = (job?.locations ?? [])[0] ?? (job?.remoteRegions ?? [])[0] ?? null;
    const parts = [];
    if (job?.workplaceMode === 'remote') parts.push('remote');
    if (place && slugify(place) !== 'remote') parts.push(place);
    return slugify(parts.join(' '), 30);
}

export function jobPathSegment(job) {
    const suffix = idSuffix(job?.id);
    if (!suffix) return String(job?.id ?? '');
    const words = [slugify(job.title), locationPart(job)].filter(Boolean).join('-');
    return words ? `${words}-${suffix}` : suffix;
}

export const jobPath = (job) => `/jobs/${jobPathSegment(job)}`;

// Finds the job a URL segment refers to. Accepts the canonical segment, any
// older title variant with the same suffix, or the raw database slug.
export function findJobBySegment(jobs, segment) {
    const value = String(segment ?? '').toLowerCase();
    if (!value) return null;
    const list = Array.isArray(jobs) ? jobs : [];
    const exact = list.find((job) => String(job.id).toLowerCase() === value);
    if (exact) return exact;
    const suffix = value.slice(-SUFFIX_LENGTH);
    if (!/^[0-9a-f]{12}$/.test(suffix)) return null;
    const matches = list.filter((job) => idSuffix(job.id) === suffix);
    return matches.length === 1 ? matches[0] : null;
}
