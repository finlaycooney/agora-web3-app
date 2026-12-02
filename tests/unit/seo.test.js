import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
    countryCodeFor,
    jobDescriptionHtml,
    jobPostingJsonLd,
    jsonLdString,
    organizationJsonLd,
} from '../../src/lib/seo.js';

const baseJob = {
    id: 'job-1a2b3c4d-5e6f-4a1b-8c2d-0123456789ab',
    title: 'Senior Rust Engineer',
    company: 'Stealth company',
    companyIsStealth: true,
    employmentType: 'full_time',
    workplaceMode: 'remote',
    locations: [],
    remoteRegions: ['UK & Ireland'],
    compensation: { min: '150000.00', max: '200000.00', currency: 'gbp', payPeriod: 'year' },
    descriptionDocument: {
        type: 'doc',
        content: [
            { type: 'paragraph', content: [{ type: 'text', text: 'Fully remote <role>.' }] },
            { type: 'bulletList', content: [
                { type: 'listItem', content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Rust', marks: [{ type: 'bold' }] }] }] },
            ] },
        ],
    },
    description: 'Fully remote role.',
    publishedAt: '2026-11-20T10:00:00.000Z',
    applicationOpen: true,
};

test('description HTML is built from the document and escaped', () => {
    assert.equal(
        jobDescriptionHtml(baseJob),
        '<p>Fully remote &lt;role&gt;.</p><ul><li><strong>Rust</strong></li></ul>',
    );
    assert.equal(jobDescriptionHtml({ description: 'One\n\nTwo' }), '<p>One</p><p>Two</p>');
});

test('remote job: TELECOMMUTE, countries, salary, confidential employer', () => {
    const { data, reason } = jobPostingJsonLd(baseJob, { url: 'https://agora4.xyz/jobs/x' });
    assert.equal(reason, null);
    assert.equal(data['@type'], 'JobPosting');
    assert.equal(data.title, 'Senior Rust Engineer');
    assert.equal(data.datePosted, '2026-11-20T10:00:00.000Z');
    assert.equal(data.employmentType, 'FULL_TIME');
    assert.deepEqual(data.hiringOrganization, { '@type': 'Organization', name: 'confidential' });
    assert.equal(data.jobLocationType, 'TELECOMMUTE');
    assert.deepEqual(data.applicantLocationRequirements, [
        { '@type': 'Country', name: 'GB' },
        { '@type': 'Country', name: 'IE' },
    ]);
    assert.equal(data.jobLocation, undefined);
    assert.deepEqual(data.baseSalary, {
        '@type': 'MonetaryAmount',
        currency: 'GBP',
        value: { '@type': 'QuantitativeValue', unitText: 'YEAR', minValue: 150000, maxValue: 200000 },
    });
    assert.equal(data.validThrough, undefined, 'no closing date is stored, so none is claimed');
    assert.equal(data.url, 'https://agora4.xyz/jobs/x');
});

test('named clients are named; onsite jobs get a PostalAddress', () => {
    const { data } = jobPostingJsonLd({
        ...baseJob,
        company: 'Real Client',
        companyIsStealth: false,
        workplaceMode: 'onsite',
        locations: ['London'],
        remoteRegions: [],
    });
    assert.deepEqual(data.hiringOrganization, { '@type': 'Organization', name: 'Real Client' });
    assert.deepEqual(data.jobLocation, {
        '@type': 'Place',
        address: { '@type': 'PostalAddress', addressCountry: 'GB', addressLocality: 'London' },
    });
    assert.equal(data.jobLocationType, undefined);
});

test('jobs that cannot be marked up validly get no structured data', () => {
    assert.equal(jobPostingJsonLd({ ...baseJob, applicationOpen: false }).reason, 'closed');
    assert.equal(jobPostingJsonLd({ ...baseJob, remoteRegions: ['Worldwide'] }).reason, 'remote-without-country');
    assert.equal(jobPostingJsonLd({ ...baseJob, publishedAt: null }).reason, 'incomplete');
    assert.equal(
        jobPostingJsonLd({ ...baseJob, workplaceMode: 'hybrid', locations: ['Atlantis'] }).reason,
        'location-without-country',
    );
});

test('salary is omitted when incomplete', () => {
    const { data } = jobPostingJsonLd({ ...baseJob, compensation: { min: null, max: null, currency: 'USD', payPeriod: 'year' } });
    assert.equal(data.baseSalary, undefined);
});

test('country lookup handles cities, countries and regions', () => {
    assert.equal(countryCodeFor('London'), 'GB');
    assert.equal(countryCodeFor('Germany'), 'DE');
    assert.equal(countryCodeFor('United States'), 'US');
    assert.equal(countryCodeFor('Worldwide'), null);
});

test('JSON-LD serialisation cannot break out of the script tag', () => {
    assert.ok(!jsonLdString({ d: '</script><script>alert(1)</script>' }).includes('<'));
});

test('Organization data has name, url, logo and sameAs', () => {
    const org = organizationJsonLd();
    assert.equal(org['@type'], 'Organization');
    assert.equal(org.url, 'https://agora4.xyz');
    assert.match(org.logo, /^https:\/\/agora4\.xyz\//);
    assert.deepEqual(org.sameAs, ['https://x.com/Agora4xyz', 'https://www.linkedin.com/company/agora4xyz/']);
});
