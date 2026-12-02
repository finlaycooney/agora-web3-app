import bundleAnalyzer from '@next/bundle-analyzer';

const withBundleAnalyzer = bundleAnalyzer({
    enabled: process.env.ANALYZE === 'true',
});

// PostHog ingestion host, e.g. https://eu.i.posthog.com or https://us.i.posthog.com.
// Requests to /ingest on our own domain are proxied there so ad blockers do
// not drop analytics.
const posthogHost = (process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://eu.i.posthog.com')
    .replace(/\/+$/, '');
const posthogAssetsHost = posthogHost.replace('.i.posthog.com', '-assets.i.posthog.com');

/** @type {import('next').NextConfig} */
const nextConfig = {
    // Required by the PostHog proxy: its API paths end in a trailing slash.
    skipTrailingSlashRedirect: true,
    async rewrites() {
        return [
            { source: '/ingest/static/:path*', destination: `${posthogAssetsHost}/static/:path*` },
            { source: '/ingest/array/:path*', destination: `${posthogAssetsHost}/array/:path*` },
            { source: '/ingest/:path*', destination: `${posthogHost}/:path*` },
        ];
    },
};

export default withBundleAnalyzer(nextConfig);
