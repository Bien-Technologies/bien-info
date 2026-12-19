'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { elevateUrl } from '@/data/site';
import { INDUSTRY_SOLUTIONS } from '@/data/solutions';
import { ArrowRightIcon, ArrowUpRightIcon, PlayCircleIcon } from './Icons';
import { ProductBrandLogo } from './ProductBrandLogo';

type OpenMenu = 'products' | 'solutions' | null;

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openMega, setOpenMega] = useState<OpenMenu>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setMenuOpen(false);
    setOpenMega(null);
  }, [pathname]);

  useEffect(() => {
    function syncScroll() {
      const y = window.scrollY || 0;
      setScrolled(y > 14);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0;
      setScrollPct(pct);
    }
    syncScroll();
    window.addEventListener('scroll', syncScroll, { passive: true });
    window.addEventListener('resize', syncScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', syncScroll);
      window.removeEventListener('resize', syncScroll);
    };
  }, []);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        if (openMega) setOpenMega(null);
        if (menuOpen) {
          setMenuOpen(false);
          toggleRef.current?.focus();
        }
      }
    }
    function handleClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMega(null);
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuOpen, openMega]);

  const elevateNavHref = elevateUrl('home', 'nav');

  function isActive(href: string) {
    const cleanPath = pathname.endsWith('/') ? pathname : `${pathname}/`;
    return cleanPath === href;
  }

  function isPrefix(prefix: string) {
    const cleanPath = pathname.endsWith('/') ? pathname : `${pathname}/`;
    return cleanPath.startsWith(prefix);
  }

  return (
    <header
      className={`site-header${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' menu-open' : ''}`}
    >
      <div className="container-x nav-inner">
        <Link className="brand-link" href="/" aria-label="Bien Technologies home">
          <img
            src="/brand/bien-logo-vivid.svg"
            alt="Bien Technologies"
            width={160}
            height={34}
          />
        </Link>

        <nav className="nav-links" aria-label="Main" ref={navRef}>
          {/* Categorised Products Showcase Mega-Menu */}
          <div className="nav-dropdown-wrap">
            <button
              type="button"
              className={`nav-link${isActive('/skilluna/') || isActive('/vitalis/') ? ' is-current' : ''}`}
              aria-expanded={openMega === 'products'}
              aria-controls="products-mega"
              onClick={() => setOpenMega((v) => (v === 'products' ? null : 'products'))}
            >
              <span>Products</span>
              <svg
                width="12"
                height="12"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                style={{
                  transform: openMega === 'products' ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.25s',
                }}
              >
                <path
                  d="m4 6 4 4 4-4"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {openMega === 'products' && (
              <div id="products-mega" className="nav-mega nav-mega-wide">
                <div className="mega-cols">
                  <div className="mega-col">
                    <p className="mega-cat-label">Workforce learning &amp; readiness · Flagship</p>

                    <Link
                      className="mega-item is-featured is-amber"
                      href="/skilluna/"
                      onClick={() => setOpenMega(null)}
                    >
                      <span className="mega-icon-well" aria-hidden="true">
                        <ProductBrandLogo product="skilluna" variant="symbol" height={26} decorative />
                      </span>
                      <div>
                        <p className="mega-title">Bien Skilluna</p>
                        <p className="mega-sub">
                          Courses, skill gaps, development plans, careers, and verifiable certificates.
                        </p>
                      </div>
                      <span className="mega-tag is-amber">Flagship</span>
                    </Link>

                    <a
                      className="mega-item is-featured is-cobalt"
                      href={elevateNavHref}
                      rel="noopener"
                      aria-label="Explore Bien Elevate, on bienelevate.com"
                      onClick={() => setOpenMega(null)}
                    >
                      <span className="mega-icon-well" aria-hidden="true">
                        <ProductBrandLogo product="elevate" variant="symbol" height={26} decorative />
                      </span>
                      <div>
                        <p className="mega-title">
                          Bien Elevate
                          <ArrowUpRightIcon size={13} />
                        </p>
                        <p className="mega-sub">
                          Workplace roleplay—text, voice, or video—for sales, service, claims, and interviews.
                        </p>
                      </div>
                      <span className="mega-tag is-cobalt">Flagship</span>
                    </a>

                    <div className="mega-footnote">
                      <span>Better together:</span> verified skills in Skilluna, conversation practice in Elevate.
                    </div>
                  </div>

                  <div className="mega-col mega-col-side">
                    <p className="mega-cat-label">Operations &amp; reliability</p>

                    <Link
                      className="mega-item"
                      href="/vitalis/"
                      onClick={() => setOpenMega(null)}
                    >
                      <span className="mega-icon-well" aria-hidden="true">
                        <ProductBrandLogo product="vitalis" variant="symbol" height={21} decorative />
                      </span>
                      <div>
                        <p className="mega-title">Bien Vitalis</p>
                        <p className="mega-sub">
                          Multi-location website, portal, domain and SSL uptime monitoring with on-call and status pages.
                        </p>
                      </div>
                    </Link>

                    <div className="mega-quick-links">
                      <p className="mega-cat-label">More to explore</p>
                      <Link href="/#showcase-cinema" onClick={() => setOpenMega(null)}>
                        Watch product showcase
                        <ArrowRightIcon size={13} />
                      </Link>
                      <Link href="/responsible-ai/" onClick={() => setOpenMega(null)}>
                        Responsible AI principles
                        <ArrowRightIcon size={13} />
                      </Link>
                      <Link href="/platform/" onClick={() => setOpenMega(null)}>
                        IT &amp; shared platform specs
                        <ArrowRightIcon size={13} />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Solutions by Industry & Use Case Mega-Menu */}
          <div className="nav-dropdown-wrap">
            <button
              type="button"
              className={`nav-link${isPrefix('/solutions/') ? ' is-current' : ''}`}
              aria-expanded={openMega === 'solutions'}
              aria-controls="solutions-mega"
              onClick={() => setOpenMega((v) => (v === 'solutions' ? null : 'solutions'))}
            >
              <span>Solutions</span>
              <svg
                width="12"
                height="12"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                style={{
                  transform: openMega === 'solutions' ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.25s',
                }}
              >
                <path
                  d="m4 6 4 4 4-4"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {openMega === 'solutions' && (
              <div id="solutions-mega" className="nav-mega nav-mega-wide">
                <div className="mega-cols">
                  <div className="mega-col">
                    <p className="mega-cat-label">By industry</p>
                    <div className="mega-industry-grid">
                      {INDUSTRY_SOLUTIONS.map((ind) => (
                        <Link
                          key={ind.slug}
                          className="mega-industry-item"
                          href={`/solutions/${ind.slug}/`}
                          onClick={() => setOpenMega(null)}
                        >
                          <p className="mega-title">{ind.shortName}</p>
                          <p className="mega-sub">{ind.navSub}</p>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="mega-col mega-col-side">
                    <p className="mega-cat-label">Start exploring</p>
                    <div className="mega-side-card">
                      <p className="mega-side-title">See how Bien fits your frontline</p>
                      <p className="mega-sub">
                        Sector guides that pair Skilluna learning with Elevate roleplay.
                      </p>
                      <Link
                        className="inline-link arrow-right"
                        href="/solutions/"
                        onClick={() => setOpenMega(null)}
                      >
                        View all industry solutions
                        <ArrowRightIcon size={13} />
                      </Link>
                    </div>

                    <div className="mega-quick-links">
                      <a
                        href={elevateUrl('enterprise', 'nav-solutions-enterprise')}
                        rel="noopener"
                        aria-label="Elevate for organisations, on bienelevate.com"
                        onClick={() => setOpenMega(null)}
                      >
                        Bien Elevate for organisations
                        <ArrowUpRightIcon size={12} />
                      </a>
                      <a
                        href={elevateUrl('try', 'nav-solutions-try')}
                        rel="noopener"
                        aria-label="Start free, on bienelevate.com"
                        onClick={() => setOpenMega(null)}
                      >
                        Start free on Bien Elevate
                        <ArrowUpRightIcon size={12} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            className={`nav-link${isActive('/responsible-ai/') ? ' is-current' : ''}`}
            href="/responsible-ai/"
            aria-current={isActive('/responsible-ai/') ? 'page' : undefined}
          >
            Responsible AI
          </Link>

          <Link
            className={`nav-link${isActive('/blog/') || isPrefix('/blog/') ? ' is-current' : ''}`}
            href="/blog/"
            aria-current={isActive('/blog/') ? 'page' : undefined}
          >
            Blog
          </Link>

          <Link
            className={`nav-link${isActive('/company/') ? ' is-current' : ''}`}
            href="/company/"
            aria-current={isActive('/company/') ? 'page' : undefined}
          >
            Company
          </Link>
        </nav>

        <div className="nav-actions">
          <div className="nav-desktop-btns">
            <Link className="btn-pill-ghost" href="/contact/">
              Contact
            </Link>
            <Link className="btn-pill-ink" href="/#showcase-cinema">
              <PlayCircleIcon size={14} />
              <span>Watch showcase</span>
            </Link>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="menu-bars" aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      <div className="mobile-drawer" id="mobile-drawer" hidden={!menuOpen}>
        <p className="mobile-group-label">Flagship products</p>
        <ul>
          <li>
            <Link href="/skilluna/" onClick={() => setMenuOpen(false)}>
              Bien Skilluna
            </Link>
          </li>
          <li>
            <a
              href={elevateNavHref}
              rel="noopener"
              aria-label="Explore Bien Elevate, on bienelevate.com"
              onClick={() => setMenuOpen(false)}
            >
              <span>Bien Elevate</span>
              <ArrowUpRightIcon size={14} />
            </a>
          </li>
        </ul>

        <p className="mobile-group-label">Operations &amp; reliability</p>
        <ul>
          <li>
            <Link href="/vitalis/" onClick={() => setMenuOpen(false)}>
              Bien Vitalis
            </Link>
          </li>
        </ul>

        <p className="mobile-group-label">Industry solutions</p>
        <ul>
          <li>
            <Link href="/solutions/" onClick={() => setMenuOpen(false)}>
              All industry solutions
            </Link>
          </li>
          {INDUSTRY_SOLUTIONS.map((ind) => (
            <li key={ind.slug}>
              <Link href={`/solutions/${ind.slug}/`} onClick={() => setMenuOpen(false)}>
                {ind.shortName}
              </Link>
            </li>
          ))}
        </ul>

        <p className="mobile-group-label">Company &amp; trust</p>
        <ul>
          <li>
            <Link href="/responsible-ai/" onClick={() => setMenuOpen(false)}>
              Responsible AI
            </Link>
          </li>
          <li>
            <Link href="/blog/" onClick={() => setMenuOpen(false)}>
              Blog
            </Link>
          </li>
          <li>
            <Link href="/company/" onClick={() => setMenuOpen(false)}>
              About Bien Technologies
            </Link>
          </li>
          <li>
            <Link href="/contact/" onClick={() => setMenuOpen(false)}>
              Contact
            </Link>
          </li>
        </ul>
      </div>

      <div className="scroll-rail" aria-hidden="true">
        <div className="scroll-bar" style={{ width: `${scrollPct.toFixed(1)}%` }} />
      </div>
    </header>
  );
}
