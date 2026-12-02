// Analytics event contract. Every custom PostHog event the site sends is
// declared here with the exact properties it may carry. Anything not listed
// is dropped before capture, so free text (names, emails, CV contents, form
// fields) can never reach PostHog by accident. Values are restricted to
// IDs, enums, booleans and site paths.

const PATH = 'path';
const ID = 'id';
const BOOL = 'bool';
const enumOf = (...values) => ({ enum: values });

export const JOB_CATEGORIES = Object.freeze([
    'engineering', 'quant', 'trading', 'research', 'product', 'design',
    'bd', 'marketing', 'operations', 'legal', 'finance', 'people', 'other',
]);

export const LOCATION_TYPES = Object.freeze(['remote', 'hybrid', 'onsite', 'unknown']);

export const ANALYTICS_EVENTS = Object.freeze({
    candidate_signup_started: { source_page: PATH },
    candidate_signup_completed: {
        source_page: PATH,
        method: enumOf('google', 'email'),
        cv_uploaded: BOOL,
    },
    company_enquiry_started: { source_page: PATH },
    company_enquiry_submitted: { source_page: PATH },
    job_viewed: {
        job_id: ID,
        category: enumOf(...JOB_CATEGORIES),
        location_type: enumOf(...LOCATION_TYPES),
        view_type: enumOf('page', 'modal'),
    },
    job_apply_clicked: { job_id: ID, source_page: PATH },
    job_application_submitted: { job_id: ID, cv_uploaded: BOOL },
    cta_clicked: {
        cta_id: ID,
        location: enumOf('hero', 'nav', 'footer', 'inline'),
        source_page: PATH,
    },
    outbound_contact_clicked: {
        channel: enumOf('telegram', 'email', 'calendar', 'x', 'linkedin', 'medium'),
        source_page: PATH,
    },
});

// Slugs and short identifiers only: lowercase letters, digits, dash, underscore.
const ID_PATTERN = /^[a-z0-9][a-z0-9_-]{0,199}$/;
// A site path with no query string or fragment (those can carry PII).
const PATH_PATTERN = /^\/[A-Za-z0-9/_-]{0,200}$/;

function validValue(kind, value) {
    if (kind === BOOL) return typeof value === 'boolean';
    if (kind === ID) return typeof value === 'string' && ID_PATTERN.test(value);
    if (kind === PATH) return typeof value === 'string' && PATH_PATTERN.test(value);
    if (kind && Array.isArray(kind.enum)) return kind.enum.includes(value);
    return false;
}

// Returns the allowed subset of `properties` for `event`, or null when the
// event is not part of the contract (and so must not be sent).
export function sanitizeEventProperties(event, properties = {}) {
    const schema = ANALYTICS_EVENTS[event];
    if (!schema) return null;
    const clean = {};
    for (const [key, kind] of Object.entries(schema)) {
        const value = properties?.[key];
        if (value !== undefined && validValue(kind, value)) {
            clean[key] = value;
        }
    }
    return clean;
}

// Strips the query string and fragment from a path.
export function cleanPath(pathname) {
    if (typeof pathname !== 'string') return undefined;
    const path = pathname.split(/[?#]/)[0] || '/';
    return PATH_PATTERN.test(path) ? path : undefined;
}

// Jobs carry no category in the database yet, so this infers one from the
// title. It feeds analytics segmentation only. Order matters: the first
// matching rule wins.
const CATEGORY_RULES = [
    ['quant', /\b(quant|quantitative|alpha|strateg(y|ist) researcher)\b/i],
    ['trading', /\b(trader|trading|market maker|market making|execution|otc)\b/i],
    ['research', /\b(research(er)?|scientist|cryptograph(er|y)|economist)\b/i],
    ['engineering', /\b(engineer(ing)?|developer|dev|architect|cto|sre|devops|solidity|rust|golang|backend|frontend|full[- ]?stack|protocol|infrastructure|security|auditor|data)\b/i],
    ['product', /\b(product|pm)\b/i],
    ['design', /\b(design(er)?|ux|ui)\b/i],
    ['bd', /\b(business development|bd|bizdev|partnerships?|sales|account (executive|manager)|institutional|growth)\b/i],
    ['marketing', /\b(marketing|community|content|brand|social|comms|communications|devrel)\b/i],
    ['legal', /\b(legal|counsel|compliance|lawyer|regulatory)\b/i],
    ['finance', /\b(finance|accountant|controller|cfo|treasury|fp&a)\b/i],
    ['people', /\b(talent|recruit(er|ing)|people|hr)\b/i],
    ['operations', /\b(operations|ops|coo|chief of staff|project manager|program manager)\b/i],
];

export function inferJobCategory(title) {
    const text = String(title ?? '');
    for (const [category, pattern] of CATEGORY_RULES) {
        if (pattern.test(text)) return category;
    }
    return 'other';
}

export function locationTypeFor(workplaceMode) {
    return LOCATION_TYPES.includes(workplaceMode) ? workplaceMode : 'unknown';
}

// Works for both database jobs (workplaceMode) and the static fallback
// listing, which only has a display string.
export function jobLocationType(job) {
    if (job?.workplaceMode) return locationTypeFor(job.workplaceMode);
    const text = String(job?.location ?? '').toLowerCase();
    if (text.includes('hybrid')) return 'hybrid';
    if (text.includes('remote')) return 'remote';
    if (text.includes('in-person') || text.includes('onsite') || text.includes('on-site')) return 'onsite';
    return 'unknown';
}

// /staff shows candidate data, so analytics never runs there.
export const isStaffPath = (pathname) => typeof pathname === 'string'
    && (pathname === '/staff' || pathname.startsWith('/staff/'));
