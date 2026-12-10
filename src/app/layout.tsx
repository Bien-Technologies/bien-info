import type { Metadata } from 'next';
import React from 'react';
import { SITE } from '@/data/site';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { ScrollReveal } from '@/components/ScrollReveal';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: {
    default: 'Bien Technologies: Workforce Learning, AI Voice Roleplay & Practical AI',
    template: '%s | Bien Technologies',
  },
  description:
    'Bien Technologies builds Bien Skilluna for verified workforce skills and BienElevate for out-loud AI voice roleplay across BFSI, insurance, automobile, education, aviation and enterprise teams.',
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    locale: 'en_GB',
    url: `${SITE.domain}/`,
    title: 'Bien Technologies: Workforce Learning, AI Voice Roleplay & Practical AI',
    description:
      'Build the skill. Rehearse the moment. Makers of Bien Skilluna, BienElevate and Bien Vitalis.',
    images: [
      {
        url: '/og/bien-og-1200x630.png',
        width: 1200,
        height: 630,
        alt: 'Bien Technologies: Practical AI, thoughtfully built. Useful first. Impressive second.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bien Technologies: Workforce Learning, AI Voice Roleplay & Practical AI',
    description:
      'Build the skill. Rehearse the moment. Makers of Bien Skilluna, BienElevate and Bien Vitalis.',
    images: ['/og/bien-og-1200x630.png'],
  },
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
      name: 'Bien Skilluna',
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Web',
      url: `${SITE.domain}/skilluna/`,
      description:
        'A learning and capability platform combining courses, recommendations, skill-gap views, development plans, assessments, verifiable certificates, career paths, community and manager views.',
      publisher: { '@id': `${SITE.domain}/#organization` },
    },
    {
      '@type': 'SoftwareApplication',
      name: 'BienElevate',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: 'https://bienelevate.com/',
      description:
        'An AI roleplay coach you talk to out loud. Practise the conversations your work depends on with a voice partner that pushes back, then get specific coaching in seconds.',
      publisher: { '@id': `${SITE.domain}/#organization` },
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Bien Vitalis',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Web',
      url: `${SITE.domain}/vitalis/`,
      description:
        'Website, portal, SSL/TLS, domain and uptime monitoring from multiple locations, with alerting, on-call, incidents, maintenance, status pages and SLOs in one place.',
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
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..700&family=Geist+Mono:wght@400;500&family=Geist:wght@400;500;600;700&display=swap"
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
        <ScrollReveal />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
