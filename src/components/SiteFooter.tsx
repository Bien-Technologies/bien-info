import React from 'react';
import Link from 'next/link';
import { SITE, elevateUrl } from '@/data/site';
import { INDUSTRY_SOLUTIONS } from '@/data/solutions';
import { ArrowUpRightIcon } from './Icons';

export function SiteFooter() {
  return (
    <footer className="site-footer on-dark">
      <div className="container-x footer-inner">
        <div className="footer-grid footer-grid-5">
          <div>
            <Link href="/" aria-label="Bien Technologies home">
              <img
                className="footer-logo"
                src="/brand/bien-logo-dark.svg"
                alt="Bien Technologies"
                width={180}
                height={38}
              />
            </Link>
            <p className="footer-desc">
              {SITE.tagline} Workforce learning, AI conversation practice, and operations software—engineered in Delhi-NCR, India.
            </p>
            <address className="footer-address">
              {SITE.addressLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>
          </div>

          <div>
            <p className="footer-col-title">Products</p>
            <ul className="footer-links">
              <li>
                <Link href="/skilluna/">Bien Skilluna</Link>
              </li>
              <li>
                <a
                  href={elevateUrl('home', 'footer')}
                  rel="noopener"
                  aria-label="bienelevate.com, opens Bien Elevate"
                >
                  bienelevate.com
                  <ArrowUpRightIcon size={12} />
                </a>
              </li>
              <li>
                <Link href="/vitalis/">Bien Vitalis</Link>
              </li>
              <li>
                <Link href="/platform/">Shared platform</Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="footer-col-title">Solutions</p>
            <ul className="footer-links">
              <li>
                <Link href="/solutions/">All industries</Link>
              </li>
              {INDUSTRY_SOLUTIONS.map((ind) => (
                <li key={ind.slug}>
                  <Link href={`/solutions/${ind.slug}/`}>{ind.shortName}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="footer-col-title">Trust &amp; company</p>
            <ul className="footer-links">
              <li>
                <Link href="/responsible-ai/">Responsible AI</Link>
              </li>
              <li>
                <Link href="/blog/">Blog</Link>
              </li>
              <li>
                <Link href="/company/">About Bien Technologies</Link>
              </li>
              <li>
                <Link href="/contact/">Contact</Link>
              </li>
              <li>
                <Link href="/privacy/">Privacy policy</Link>
              </li>
              <li>
                <Link href="/accessibility/">Accessibility</Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="footer-col-title">Talk to us</p>
            <ul className="footer-links">
              <li>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </li>
              <li>
                <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
              </li>
              <li>{SITE.city}</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 {SITE.name}. All rights reserved.</p>
          <p>{SITE.ethos}</p>
        </div>
      </div>
    </footer>
  );
}
