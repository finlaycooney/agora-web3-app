import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
    ANALYTICS_EVENTS,
    cleanPath,
    inferJobCategory,
    isStaffPath,
    jobLocationType,
    sanitizeEventProperties,
} from '../../src/lib/analytics-events.js';

test('the contract declares exactly the spec event names', () => {
    assert.deepEqual(Object.keys(ANALYTICS_EVENTS).sort(), [
        'candidate_signup_completed',
        'candidate_signup_started',
        'company_enquiry_started',
        'company_enquiry_submitted',
        'cta_clicked',
        'job_application_submitted',
        'job_apply_clicked',
        'job_viewed',
        'outbound_contact_clicked',
    ]);
});

test('unknown events are rejected', () => {
    assert.equal(sanitizeEventProperties('email_entered', { email: 'a@b.co' }), null);
});

test('properties outside the contract are dropped, so PII cannot leak', () => {
    const clean = sanitizeEventProperties('job_application_submitted', {
        job_id: 'job-1a2b',
        cv_uploaded: true,
        email: 'someone@example.com',
        fullName: 'Someone',
    });
    assert.deepEqual(clean, { job_id: 'job-1a2b', cv_uploaded: true });
});

test('values must match their declared type', () => {
    assert.deepEqual(
        sanitizeEventProperties('job_application_submitted', { job_id: 'Not An Id!', cv_uploaded: 'yes' }),
        {},
    );
    assert.deepEqual(
        sanitizeEventProperties('cta_clicked', { cta_id: 'view_jobs', location: 'sidebar' }),
        { cta_id: 'view_jobs' },
    );
    assert.deepEqual(
        sanitizeEventProperties('outbound_contact_clicked', { channel: 'telegram', source_page: '/' }),
        { channel: 'telegram', source_page: '/' },
    );
});

test('an email address is never a valid id or path', () => {
    assert.deepEqual(
        sanitizeEventProperties('job_apply_clicked', { job_id: 'a@b.co', source_page: '/jobs?email=a@b.co' }),
        {},
    );
});

test('cleanPath strips query strings and fragments', () => {
    assert.equal(cleanPath('/jobs?ref=x#top'), '/jobs');
    assert.equal(cleanPath(''), '/');
    assert.equal(cleanPath(null), undefined);
});

test('inferJobCategory maps common titles', () => {
    assert.equal(inferJobCategory('Senior Rust Engineer'), 'engineering');
    assert.equal(inferJobCategory('Quant Researcher'), 'quant');
    assert.equal(inferJobCategory('Head of Business Development'), 'bd');
    assert.equal(inferJobCategory('Marketing Lead'), 'marketing');
    assert.equal(inferJobCategory('Crypto Trader'), 'trading');
    assert.equal(inferJobCategory('Chief Happiness Officer'), 'other');
});

test('jobLocationType reads workplaceMode or the display string', () => {
    assert.equal(jobLocationType({ workplaceMode: 'hybrid' }), 'hybrid');
    assert.equal(jobLocationType({ location: 'Remote' }), 'remote');
    assert.equal(jobLocationType({ location: 'New York City (In-person)' }), 'onsite');
    assert.equal(jobLocationType({}), 'unknown');
});

test('isStaffPath covers /staff and its children only', () => {
    assert.equal(isStaffPath('/staff'), true);
    assert.equal(isStaffPath('/staff/candidates/1'), true);
    assert.equal(isStaffPath('/staffing'), false);
    assert.equal(isStaffPath('/jobs'), false);
});
