// 1. REMOVED "use client" - Root Layout should be a Server Component

import './globals.css';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Outfit } from 'next/font/google';

// 2. Import Components
import HeaderWrapper from '@/components/common/HeaderWrapper'; // Created a wrapper for scroll logic
import FooterVisibility from '@/components/common/FooterVisibility';
import { Providers } from "./providers";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { LazyMotion, domAnimation } from "framer-motion";
import AnalyticsRouteGuard from '@/components/analytics/AnalyticsRouteGuard';
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, SITE_NAME, SITE_URL, pageMetadata } from '@/lib/seo';

const outfit = Outfit({ subsets: ['latin'] });

// 3. Metadata for SEO (Only works in Server Components)
// Site-wide defaults. Pages override title, description and canonical via
// pageMetadata() from src/lib/seo.js.
export const metadata = {
  ...pageMetadata({ path: '/' }),
  metadataBase: new URL(SITE_URL),
  title: { default: DEFAULT_TITLE, template: `%s | ${SITE_NAME}` },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className={`${outfit.className} text-foreground bg-background antialiased`}>
        <div className="bg-noise" />

        {/* The Handshake: Providers wrap everything that needs Session/UI state */}
        <Providers>
          <LazyMotion features={domAnimation}>
            {/* HeaderWrapper handles the useScrollHandler logic internally now */}
            <HeaderWrapper />

            <main>
              {children}
            </main>

            <FooterVisibility />
          </LazyMotion>
        </Providers>
        <AnalyticsRouteGuard />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}