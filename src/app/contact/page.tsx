import type { Metadata } from 'next';
import React, { Suspense } from 'react';
import { ContactClient } from '@/components/ContactClient';

export const metadata: Metadata = {
  title: 'Contact Bien Technologies',
  description:
    'Contact Bien Technologies in Noida, Delhi-NCR directly by email or phone for Bien Skilluna, Bien Vitalis, Responsible AI architecture reviews or BienElevate hand-off.',
  alternates: { canonical: 'https://bientechnologies.com/contact/' },
};

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <section className="sub-hero">
          <div className="container-x">
            <h1 className="display sub-hero-title">Contact Bien Technologies</h1>
          </div>
        </section>
      }
    >
      <ContactClient />
    </Suspense>
  );
}

