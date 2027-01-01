import { trialSummary, vitalisFree } from '@/data/trials';
import { caseGroups } from '@/data/useCases';
import type { Metadata } from 'next';
import React from 'react';
import { SITE } from '@/data/site';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import './globals.css';
import './theme.css';
import './use-cases.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: {
    default: 'Bien Technologies | AI products for enterprise work',
    template: '%s | Bien Technologies',
  },
  description:
    'Explore Bien Elevate for AI roleplay and coaching, and Bien Vitalis for uptime monitoring, on-call alerts and incident management.',
  keywords: ['AI roleplay', 'AI sales coaching', 'conversation practice software', 'uptime monitoring', 'on-call alerting',
    'incident management', 'status page', 'Bien Elevate', 'Bien Vitalis'],
  // Titles and descriptions for sharing come from each page's own metadata
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    locale: 'en_GB',
    images: [
      {
        url: '/og/bien-og-1200x630.png',
        width: 1200,
        height: 630,
        alt: 'Bien Technologies: AI products for enterprise work',
      },
    ],
  },
  twitter: { card: 'summary_large_image', images: ['/og/bien-og-1200x630.png'] },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE.domain}/#organization`,
      name: SITE.name,
      url: `${SITE.domain}/`,
      logo: `${SITE.domain}/brand/bien-logo-vivid.svg`,
      email: SITE.email,
      telephone: SITE.phoneDisplay,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Unit B-516, Level-5, Tower B, iThum IT Park, A-40, Sector 62',
        addressLocality: 'Noida',
        addressRegion: 'Uttar Pradesh',
        postalCode: '201301',
        addressCountry: 'IN',
      },
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Bien Elevate',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: 'https://bienelevate.com/',
      description: 'AI conversation practice and coaching for enterprise teams. ' + trialSummary,
      publisher: { '@id': `${SITE.domain}/#organization` },
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Bien Vitalis',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Web',
      url: `https://www.bienvitalis.com/`,
      description: 'Uptime monitoring, on-call alerts, incident management and public status updates. ' + vitalisFree,
      publisher: { '@id': `${SITE.domain}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <meta name="theme-color" media="(prefers-color-scheme: light)" content="#ffffff" />
        <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#0b1220" />
        <script dangerouslySetInnerHTML={{ __html: `
          (function () {
            var zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
            var country = zone === 'Asia/Kolkata' || zone === 'Asia/Calcutta' ? 'India' : 'Outside India';
            try {
              localStorage.removeItem('bien.currency');
              var saved = localStorage.getItem('bien.billingCountry');
              if (saved === 'India' || saved === 'Outside India') country = saved;
            } catch {}
            document.documentElement.dataset.billingCountry = country;
            var choice = 'system';
            try { choice = localStorage.getItem('bien-theme') || 'system'; } catch {}
            if (choice === 'light' || choice === 'dark') {
              document.documentElement.dataset.theme = choice;
              document.querySelectorAll('meta[name=theme-color]').forEach(function (tag) {
                tag.content = choice === 'dark' ? '#0b1220' : '#ffffff';
              });
            }
          })()
        ` }} />
        <link
          rel="preload"
          href="/fonts/source-sans-3-latin-wght-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      </head>
      <body id="top">
        <a className="skip" href="#main-content">
          Skip to main content
        </a>
        <SiteHeader groups={caseGroups} />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
