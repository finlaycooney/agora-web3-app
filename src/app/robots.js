import { absoluteUrl } from '@/lib/seo';

export default function robots() {
    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
                disallow: ['/staff', '/api/', '/ingest/'],
            },
        ],
        sitemap: absoluteUrl('/sitemap.xml'),
    };
}
