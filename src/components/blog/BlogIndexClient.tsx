'use client';

import React, { useEffect, useMemo, useState } from 'react';
import type { BlogSearchIndex, BlogSearchIndexPost } from '@/lib/sanity/types';
import { BlogPostCard } from './BlogPostCard';
import { BlogFeaturedCard } from './BlogFeaturedCard';

const PAGE_SIZE = 9;

function tokenize(q: string): string[] {
  return q.toLowerCase().trim().split(/\s+/).filter(Boolean);
}

export function BlogIndexClient({
  featuredSlug,
  initialIndex,
}: {
  featuredSlug: string | null;
  initialIndex: BlogSearchIndex;
}) {
  const [index, setIndex] = useState<BlogSearchIndex>(initialIndex);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string | null>(null);
  const [visible, setVisible] = useState(PAGE_SIZE);

  useEffect(() => {
    let cancelled = false;
    fetch('/blog-search-index.json', { cache: 'no-store' })
      .then((r) => r.json())
      .then((data: BlogSearchIndex) => {
        if (!cancelled && data?.posts?.length) setIndex(data);
      })
      .catch(() => {
        /* keep initialIndex */
      });
    return () => {
      cancelled = true;
    };
  }, [initialIndex]);

  const categories = useMemo(() => {
    const map = new Map<string, string>();
    for (const p of index.posts) {
      p.c?.forEach((slug, i) => {
        const title = p.categoryTitles?.[i] ?? slug;
        if (!map.has(slug)) map.set(slug, title);
      });
    }
    return [...map.entries()].sort((a, b) => a[1].localeCompare(b[1]));
  }, [index.posts]);

  const filtered = useMemo(() => {
    const tokens = tokenize(query);
    return index.posts.filter((p) => {
      if (!query && !category && featuredSlug && p.slug === featuredSlug) return false;
      if (category && !p.c?.includes(category)) return false;
      if (!tokens.length) return true;
      return tokens.every((t) => p.k.includes(t));
    });
  }, [index.posts, query, category, featuredSlug]);

  const featured = featuredSlug ? index.posts.find((p) => p.slug === featuredSlug) : null;

  useEffect(() => {
    setVisible(PAGE_SIZE);
  }, [query, category]);

  const slice = filtered.slice(0, visible);
  const canLoadMore = visible < filtered.length;

  return (
    <>
      {featured && !query && !category ? (
        <section className="section-tight" aria-labelledby="blog-featured-heading">
          <div className="wrap">
            <h2 id="blog-featured-heading" className="visually-hidden">
              Featured article
            </h2>
            <BlogFeaturedCard post={featured} />
          </div>
        </section>
      ) : null}

      <section className="section ruled" aria-labelledby="blog-latest-heading">
        <div className="wrap">
          <div className="blog-toolbar">
            <label className="visually-hidden" htmlFor="blog-search">
              Search articles
            </label>
            <input
              id="blog-search"
              type="search"
              className="blog-search"
              name="search"
              placeholder="Search titles and topics…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoComplete="off"
            />
            {categories.length > 0 ? (
              <div className="blog-chips" role="group" aria-label="Filter by category">
                {[['', 'All'], ...categories].map(([slug, title]) => (
                  <button
                    key={slug}
                    type="button"
                    className="blog-chip"
                    aria-pressed={(category ?? '') === slug}
                    onClick={() => setCategory(slug || null)}
                  >
                    {title}
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <h2 aria-live="polite" id="blog-latest-heading" className="h-section" style={{ marginBottom: 28 }}>
            {query || category ? 'Matching articles' : 'Latest articles'}
          </h2>

          <p className="visually-hidden" role="status">
            {filtered.length} {filtered.length === 1 ? 'article' : 'articles'}
          </p>
          {slice.length === 0 ? (
            <p className="muted">No articles match. Try a different word or category.</p>
          ) : (
            <div className="blog-grid">
              {slice.map((p) => (
                <BlogPostCard key={p.slug} post={p} />
              ))}
            </div>
          )}

          {canLoadMore ? (
            <div className="actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setVisible((v) => v + PAGE_SIZE)}
              >
                Load more articles
              </button>
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
