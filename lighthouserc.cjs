// Lighthouse CI (mobile). Runs on pull requests via
// .github/workflows/lighthouse.yml against a local production build backed by
// the synthetic job fixture in tests/fixtures/public-jobs-ci.sql.
//
// Budgets sit a few points below the scores recorded in
// docs/audit/2026-12-baseline.md. Performance floors are deliberately loose
// on the home and jobs pages: their WebGL backgrounds run on software
// rendering on CI runners (no GPU), which inflates Total Blocking Time far
// beyond what real phones see. Tighten them once the WebGL fix lands.
const BASE = 'http://127.0.0.1:3000';
const JOB = '/jobs/senior-rust-engineer-remote-uk-and-ireland-1a2b3c4d5e6f';

const categories = ({ performance, accessibility, bestPractices = 0.9, seo = 0.95 }) => ({
    'categories:performance': ['error', { minScore: performance, aggregationMethod: 'median-run' }],
    'categories:accessibility': ['error', { minScore: accessibility, aggregationMethod: 'median-run' }],
    'categories:best-practices': ['error', { minScore: bestPractices, aggregationMethod: 'median-run' }],
    'categories:seo': ['error', { minScore: seo, aggregationMethod: 'median-run' }],
    'cumulative-layout-shift': ['error', { maxNumericValue: 0.1, aggregationMethod: 'median-run' }],
});

module.exports = {
    ci: {
        collect: {
            url: [`${BASE}/`, `${BASE}/jobs`, `${BASE}${JOB}`, `${BASE}/for-employers`],
            numberOfRuns: 3,
            startServerCommand: 'npm run start -- -H 127.0.0.1 -p 3000',
            startServerReadyPattern: 'Ready',
            settings: {
                chromeFlags: '--no-sandbox --headless=new',
                onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
            },
        },
        assert: {
            assertMatrix: [
                { matchingUrlPattern: '127\\.0\\.0\\.1:3000/$', assertions: categories({ performance: 0.4, accessibility: 0.9 }) },
                { matchingUrlPattern: '/jobs$', assertions: categories({ performance: 0.35, accessibility: 0.95 }) },
                { matchingUrlPattern: '/jobs/[^/]+$', assertions: categories({ performance: 0.65, accessibility: 0.95 }) },
                { matchingUrlPattern: '/for-employers$', assertions: categories({ performance: 0.7, accessibility: 0.95 }) },
            ],
        },
        upload: {
            target: 'filesystem',
            outputDir: '.lighthouseci',
        },
    },
};
