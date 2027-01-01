import type { Metadata } from 'next';
import React from 'react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { BlogIndexClient } from '@/components/blog/BlogIndexClient';
import { getPublishedPosts, pickFeaturedPost } from '@/lib/sanity/posts';
import { buildSearchIndex } from '@/lib/sanity/searchIndex';
import type { BlogSearchIndex } from '@/lib/sanity/types';
import { SITE, OG } from '@/data/site';

export const metadata: Metadata = {
  title: { absolute: 'AI roleplay and uptime monitoring insights | Bien' },
  description:
    'Guides for learning, IT and procurement leaders on conversation training, service reliability and enterprise AI evaluation.',
  openGraph: { ...OG, type: 'website', siteName: 'Bien Technologies', url: '/blog/', images: ['/og/bien-og-1200x630.png'] },
  alternates: { canonical: `${SITE.domain}/blog/` },
};

function loadIndexFromDisk(): BlogSearchIndex {
  try {
    const raw = readFileSync(join(process.cwd(), 'public', 'blog-search-index.json'), 'utf8');
    return JSON.parse(raw) as BlogSearchIndex;
  } catch {
    return { v: 1, generatedAt: '', posts: [] };
  }
}

export default async function BlogPage() {
  const posts = await getPublishedPosts();
  const featured = pickFeaturedPost(posts);
  const includeBody = process.env.BLOG_SEARCH_BODY !== 'false';
  const index = posts.length ? buildSearchIndex(posts, includeBody) : loadIndexFromDisk();

  return (
    <>
      <section className="page-hero insight-heading" aria-labelledby="blog-hub-heading">
        <div className="wrap">
          <span className="kicker">Bien Technologies</span>
          <h1 id="blog-hub-heading" className="h-page">
            Blog
          </h1>
          <p className="lede">
            Practical guides to coaching teams, keeping services reliable and evaluating enterprise AI.
          </p>
        </div>
      </section>

      <section className="link-row guide-links" aria-label="Practical guides and tools">
        <b>Practical guides and tools</b>
        <a href="/guides/ai-sales-roleplay/">Sales roleplay scorecard →</a>
        <a href="/guides/website-uptime-monitoring/">Uptime alert delay calculator →</a>
        <a href="/guides/incident-response-drill/">Incident response drill →</a>
      </section>
      <BlogIndexClient featuredSlug={featured?.slug ?? null} initialIndex={index} />
    </>
  );
}
