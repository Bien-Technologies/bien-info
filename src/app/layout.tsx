import type { Metadata } from 'next';
import React from 'react';
import { SITE } from '@/data/site';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: {
    default: 'Bien Technologies | Enterprise AI software for people and operations',
    template: '%s | Bien Technologies',
  },
  description:
    'Enterprise AI software: Bien Elevate for conversation practice and coaching, Bien Vitalis for service monitoring and incident management.',
  // Titles and descriptions for sharing come from each page's own metadata
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    locale: 'en_GB',
    images: [{ url: '/og/bien-og-1200x630.png', width: 1200, height: 630, alt: 'Bien Technologies: Enterprise AI software for people and operations' }],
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
      description:
        'AI conversation practice and coaching for enterprise teams.',
      publisher: { '@id': `${SITE.domain}/#organization` },
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Bien Vitalis',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Web',
      url: `${SITE.domain}/vitalis/`,
      description:
        'Digital service monitoring, on-call alerting, incident management and status communications.',
      publisher: { '@id': `${SITE.domain}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..700&family=Geist:wght@400;500;600;700&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
