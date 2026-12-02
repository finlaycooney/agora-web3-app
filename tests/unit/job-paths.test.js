import { test } from 'node:test';
import assert from 'node:assert/strict';
import { findJobBySegment, jobPath, jobPathSegment, slugify } from '../../src/lib/job-paths.js';

const job = {
    id: 'job-1a2b3c4d-5e6f-4a1b-8c2d-0123456789ab',
    title: 'Senior Rust Engineer (L2 / Trading)',
    workplaceMode: 'remote',
    locations: [],
    remoteRegions: ['Europe'],
};

test('slugify produces clean lowercase slugs', () => {
    assert.equal(slugify('Head of BD & Partnerships'), 'head-of-bd-and-partnerships');
    assert.equal(slugify('Développeur Zürich'), 'developpeur-zurich');
});

test('database jobs get a title + location path with a stable id suffix', () => {
    assert.equal(jobPathSegment(job), 'senior-rust-engineer-l2-trading-remote-europe-1a2b3c4d5e6f');
    assert.equal(jobPath(job), '/jobs/senior-rust-engineer-l2-trading-remote-europe-1a2b3c4d5e6f');
});

test('onsite jobs use the first location', () => {
    assert.equal(
        jobPathSegment({ ...job, title: 'Quant Researcher', workplaceMode: 'onsite', locations: ['London'], remoteRegions: [] }),
        'quant-researcher-london-1a2b3c4d5e6f',
    );
});

test('legacy ids are used as-is', () => {
    assert.equal(jobPathSegment({ id: 'marketing-lead-web3', title: 'Marketing Lead' }), 'marketing-lead-web3');
});

test('lookup accepts canonical, renamed and raw-database segments', () => {
    const jobs = [job, { id: 'marketing-lead-web3', title: 'Marketing Lead' }];
    assert.equal(findJobBySegment(jobs, jobPathSegment(job)), job);
    assert.equal(findJobBySegment(jobs, 'old-title-1a2b3c4d5e6f'), job);
    assert.equal(findJobBySegment(jobs, job.id), job);
    assert.equal(findJobBySegment(jobs, 'marketing-lead-web3').title, 'Marketing Lead');
    assert.equal(findJobBySegment(jobs, 'nothing-here-ffffffffffff'), null);
    assert.equal(findJobBySegment(jobs, ''), null);
});
