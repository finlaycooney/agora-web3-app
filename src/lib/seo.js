import countries from 'i18n-iso-countries';
import englishCountries from 'i18n-iso-countries/langs/en.json' with { type: 'json' };

countries.registerLocale(englishCountries);

// Canonical origin for metadata, sitemap and structured data. Override with
// NEXT_PUBLIC_SITE_URL on preview deployments if needed.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://agora4.xyz').replace(/\/+$/, '');
export const SITE_NAME = 'Agora4';
export const DEFAULT_TITLE = 'Agora4 | Crypto, Fintech & Trading Recruitment';
export const DEFAULT_DESCRIPTION = 'Agora4 is a specialist recruitment consultancy placing engineers, '
    + 'quant researchers and commercial leaders at crypto, fintech and trading firms.';
export const DEFAULT_OG_IMAGE = '/agora4logo.png';
export const SOCIAL_LINKS = Object.freeze([
    'https://x.com/Agora4xyz',
    'https://www.linkedin.com/company/agora4xyz/',
]);

export const absoluteUrl = (path = '/') => `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;

// Per-page metadata with canonical URL, Open Graph and Twitter card.
export function pageMetadata({ title, description = DEFAULT_DESCRIPTION, path = '/', image = DEFAULT_OG_IMAGE, type = 'website', robots } = {}) {
    const fullTitle = title ? `${title} | ${SITE_NAME}` : DEFAULT_TITLE;
    return {
        title: title ? { absolute: fullTitle } : { absolute: DEFAULT_TITLE },
        description,
        alternates: { canonical: path },
        openGraph: {
            type,
            url: path,
            siteName: SITE_NAME,
            title: fullTitle,
            description,
            images: [{ url: image }],
            locale: 'en_GB',
        },
        twitter: {
            card: 'summary_large_image',
            site: '@Agora4xyz',
            title: fullTitle,
            description,
            images: [image],
        },
        ...(robots ? { robots } : {}),
    };
}

export function organizationJsonLd() {
    return {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: SITE_NAME,
        legalName: 'Agora Group Limited',
        url: SITE_URL,
        logo: absoluteUrl('/agora4logo.png'),
        sameAs: [...SOCIAL_LINKS],
    };
}

// Serialises JSON-LD for a <script> tag. Escapes "<" so description HTML
// can never close the script element early.
export function jsonLdString(data) {
    return JSON.stringify(data).replace(/</g, '\\u003c');
}

// ---------------------------------------------------------------------------
// Job description document (TipTap JSON) -> HTML for JobPosting.description.

const escapeHtml = (value) => String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const SAFE_HREF = /^(https?:|mailto:)/i;

function inlineHtml(node) {
    if (node?.type === 'hardBreak') return '<br>';
    if (node?.type !== 'text') return '';
    let html = escapeHtml(node.text);
    for (const mark of node.marks ?? []) {
        if (mark.type === 'bold') html = `<strong>${html}</strong>`;
        else if (mark.type === 'italic') html = `<em>${html}</em>`;
        else if (mark.type === 'underline') html = `<u>${html}</u>`;
        else if (mark.type === 'strike') html = `<s>${html}</s>`;
        else if (mark.type === 'link' && typeof mark.attrs?.href === 'string' && SAFE_HREF.test(mark.attrs.href)) {
            html = `<a href="${escapeHtml(mark.attrs.href)}">${html}</a>`;
        }
    }
    return html;
}

const inlineGroup = (children) => (children ?? []).map(inlineHtml).join('');

function blockHtml(node) {
    switch (node?.type) {
        case 'paragraph':
            return `<p>${inlineGroup(node.content)}</p>`;
        case 'heading': {
            const level = node.attrs?.level === 3 ? 3 : 2;
            return `<h${level}>${inlineGroup(node.content)}</h${level}>`;
        }
        case 'bulletList':
            return `<ul>${(node.content ?? []).map(blockHtml).join('')}</ul>`;
        case 'orderedList':
            return `<ol>${(node.content ?? []).map(blockHtml).join('')}</ol>`;
        case 'listItem':
            return `<li>${(node.content ?? []).map((child) => (
                child.type === 'paragraph' ? inlineGroup(child.content) : blockHtml(child)
            )).join('')}</li>`;
        case 'blockquote':
            return `<blockquote>${(node.content ?? []).map(blockHtml).join('')}</blockquote>`;
        default:
            return '';
    }
}

export function jobDescriptionHtml(job) {
    const document = job?.descriptionDocument;
    if (document && Array.isArray(document.content)) {
        const html = document.content.map(blockHtml).join('');
        if (html.replace(/<[^>]+>/g, '').trim()) return html;
    }
    const text = String(job?.description ?? '').trim();
    if (!text) return '';
    return text.split(/\n{2,}/).map((para) => `<p>${escapeHtml(para).replace(/\n/g, '<br>')}</p>`).join('');
}

// Plain-text summary for meta descriptions.
export function jobSummary(job, max = 155) {
    const text = jobDescriptionHtml(job).replace(/<[^>]+>/g, ' ')
        .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
        .replace(/\s+/g, ' ').trim();
    if (text.length <= max) return text;
    return `${text.slice(0, max - 1).replace(/\s+\S*$/, '')}…`;
}

// ---------------------------------------------------------------------------
// Locations. Jobs store canonical labels: cities, countries and regions (see
// location-options.js). Google needs a country for every location.

const CITY_COUNTRIES = Object.freeze({
    amsterdam: 'NL', austin: 'US', bangalore: 'IN', barcelona: 'ES', bengaluru: 'IN',
    berlin: 'DE', birmingham: 'GB', boston: 'US', bristol: 'GB', brussels: 'BE',
    cambridge: 'GB', cardiff: 'GB', chicago: 'US', copenhagen: 'DK', delhi: 'IN',
    dubai: 'AE', dublin: 'IE', edinburgh: 'GB', glasgow: 'GB', 'hong kong': 'HK',
    leeds: 'GB', lisbon: 'PT', london: 'GB', 'los angeles': 'US', madrid: 'ES',
    manchester: 'GB', melbourne: 'AU', milan: 'IT', munich: 'DE', 'new york': 'US',
    'new york city': 'US', oxford: 'GB', paris: 'FR', prague: 'CZ', 'san francisco': 'US',
    seattle: 'US', singapore: 'SG', stockholm: 'SE', sydney: 'AU', 'tel aviv': 'IL',
    tokyo: 'JP', toronto: 'CA', vancouver: 'CA', vienna: 'AT', warsaw: 'PL', zurich: 'CH',
});

// Regions that correspond to a definite set of countries. Broad regions
// (Worldwide, EMEA, APAC, LATAM...) do not, and are left out.
const REGION_COUNTRIES = Object.freeze({
    'united kingdom': ['GB'],
    'united states': ['US'],
    'uk & ireland': ['GB', 'IE'],
    'us & canada': ['US', 'CA'],
    dach: ['DE', 'AT', 'CH'],
    benelux: ['BE', 'NL', 'LU'],
    nordics: ['DK', 'FI', 'IS', 'NO', 'SE'],
    anz: ['AU', 'NZ'],
});

export function countryCodeFor(label) {
    const key = String(label ?? '').trim().toLowerCase();
    if (!key) return null;
    if (CITY_COUNTRIES[key]) return CITY_COUNTRIES[key];
    if (REGION_COUNTRIES[key]?.length === 1) return REGION_COUNTRIES[key][0];
    return countries.getAlpha2Code(label.trim(), 'en') ?? null;
}

function countriesForRegion(label) {
    const key = String(label ?? '').trim().toLowerCase();
    if (REGION_COUNTRIES[key]) return REGION_COUNTRIES[key];
    const code = countryCodeFor(label);
    return code ? [code] : [];
}

const isCity = (label) => Boolean(CITY_COUNTRIES[String(label ?? '').trim().toLowerCase()]);

const EMPLOYMENT_TYPES = Object.freeze({
    full_time: 'FULL_TIME',
    part_time: 'PART_TIME',
    contract: 'CONTRACTOR',
    internship: 'INTERN',
});

const PAY_UNITS = Object.freeze({
    hour: 'HOUR', hourly: 'HOUR',
    day: 'DAY', daily: 'DAY',
    week: 'WEEK', weekly: 'WEEK',
    month: 'MONTH', monthly: 'MONTH',
    year: 'YEAR', yearly: 'YEAR', annual: 'YEAR', annually: 'YEAR',
});

function baseSalary(compensation) {
    const min = Number.parseFloat(compensation?.min);
    const max = Number.parseFloat(compensation?.max);
    const currency = typeof compensation?.currency === 'string' ? compensation.currency.toUpperCase() : null;
    const unit = PAY_UNITS[String(compensation?.payPeriod ?? '').toLowerCase()];
    if (!currency || !/^[A-Z]{3}$/.test(currency) || !unit) return null;
    const hasMin = Number.isFinite(min) && min > 0;
    const hasMax = Number.isFinite(max) && max > 0;
    if (!hasMin && !hasMax) return null;
    const value = { '@type': 'QuantitativeValue', unitText: unit };
    if (hasMin && hasMax && min !== max) {
        value.minValue = min;
        value.maxValue = max;
    } else {
        value.value = hasMin ? min : max;
    }
    return { '@type': 'MonetaryAmount', currency, value };
}

function postalPlace(label) {
    const code = countryCodeFor(label);
    if (!code) return null;
    const address = { '@type': 'PostalAddress', addressCountry: code };
    if (isCity(label)) address.addressLocality = label.trim();
    return { '@type': 'Place', address };
}

// Builds Google JobPosting structured data for a listed, open job, or
// returns { data: null, reason } when the job cannot be marked up validly.
//
// hiringOrganization: Google's guidelines say a staffing agency hiring on
// behalf of an anonymous employer must use the name "confidential". Stealth
// clients (the default for Agora) are published that way. A client that has
// chosen to be named on the site is named here too, consistent with the page.
export function jobPostingJsonLd(job, { url } = {}) {
    if (!job || job.applicationOpen === false) return { data: null, reason: 'closed' };
    const description = jobDescriptionHtml(job);
    if (!job.title || !description || !job.publishedAt) {
        return { data: null, reason: 'incomplete' };
    }

    const data = {
        '@context': 'https://schema.org/',
        '@type': 'JobPosting',
        title: job.title,
        description,
        datePosted: new Date(job.publishedAt).toISOString(),
        hiringOrganization: job.company && !job.companyIsStealth
            ? { '@type': 'Organization', name: job.company }
            : { '@type': 'Organization', name: 'confidential' },
        identifier: { '@type': 'PropertyValue', name: SITE_NAME, value: job.id },
        directApply: true,
    };
    if (url) data.url = url;

    const employmentType = EMPLOYMENT_TYPES[job.employmentType];
    if (employmentType) data.employmentType = employmentType;

    const salary = baseSalary(job.compensation);
    if (salary) data.baseSalary = salary;

    const locations = job.locations ?? [];
    const regions = job.remoteRegions ?? [];

    if (job.workplaceMode === 'remote') {
        const codes = [...new Set([...regions, ...locations].flatMap(countriesForRegion))];
        if (codes.length === 0) {
            // A fully remote job must name at least one eligible country.
            return { data: null, reason: 'remote-without-country' };
        }
        data.jobLocationType = 'TELECOMMUTE';
        data.applicantLocationRequirements = codes.map((code) => ({ '@type': 'Country', name: code }));
    } else {
        const places = locations.map(postalPlace).filter(Boolean);
        if (places.length === 0) return { data: null, reason: 'location-without-country' };
        data.jobLocation = places.length === 1 ? places[0] : places;
    }

    return { data, reason: null };
}
