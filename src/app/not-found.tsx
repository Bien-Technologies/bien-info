import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="page-hero" style={{ minHeight: '60vh' }}>
      <div className="wrap">
        <span className="kicker">Error 404</span>
        <h1 className="h-page">We could not find that page.</h1>
        <p className="lede">Check the address or return to the homepage to find both products.</p>
        <div className="actions">
          <Link className="btn btn-primary" href="/">
            Return to the home page
          </Link>
          <Link className="btn btn-secondary" href="/vitalis/">
            Explore Bien Vitalis
          </Link>
          <Link className="btn btn-secondary" href="/contact/">
            Contact our team
          </Link>
        </div>
      </div>
    </section>
  );
}
