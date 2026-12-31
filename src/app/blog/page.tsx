import type { Metadata } from 'next';
import React from 'react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { BlogIndexClient } from '@/components/blog/BlogIndexClient';
import { getPublishedPosts, pickFeaturedPost } from '@/lib/sanity/posts';
import { buildSearchIndex } from '@/lib/sanity/searchIndex';
import type { BlogSearchIndex } from '@/lib/sanity/types';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  title: 'Insights',
  description:
    'Guides for learning, IT and procurement leaders on conversation training, service reliability and enterprise AI evaluation.',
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
      <section className="page-hero" aria-labelledby="blog-hub-heading">
        <div className="wrap">
          <span className="kicker">Bien Technologies</span>
          <h1 id="blog-hub-heading" className="h-page">
            Insights
          </h1>
          <p className="lede">
            How to design a roleplay, plan an incident response and assess an enterprise AI product.
          </p>
        </div>
      </section>

      <BlogIndexClient featuredSlug={featured?.slug ?? null} initialIndex={index} />
    </>
  );
}
