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
  title: 'Insights & Ideas',
  description:
    'Articles on workplace communication, AI roleplay, learning, and responsible AI from Bien Technologies.',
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
      <section className="sub-hero" aria-labelledby="blog-hub-heading">
        <div className="container-x sub-hero-grid">
          <div>
            <span className="line-eyebrow">Blog</span>
            <h1 id="blog-hub-heading" className="display sub-hero-title">
              Insights <span className="iris">&amp; Ideas</span>
            </h1>
            <p className="sub-hero-lede">
              Practical thinking on workplace conversations, learning, and responsible AI—aligned with
              Skilluna, Elevate, and how teams actually work.
            </p>
          </div>
        </div>
      </section>

      <BlogIndexClient featuredSlug={featured?.slug ?? null} initialIndex={index} />
    </>
  );
}