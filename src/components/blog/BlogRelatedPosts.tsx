import React from 'react';
import { BlogPostCard } from './BlogPostCard';
import type { BlogSearchIndexPost } from '@/lib/sanity/types';

export function BlogRelatedPosts({ posts }: { posts: BlogSearchIndexPost[] }) {
  if (!posts.length) return null;
  return (
    <section className="section-tight ruled" aria-labelledby="blog-related-heading">
      <h2 id="blog-related-heading" className="h-section" style={{ marginBottom: 28 }}>
        Related articles
      </h2>
      <div className="blog-grid">
        {posts.map((p) => (
          <BlogPostCard key={p.slug} post={p} />
        ))}
      </div>
    </section>
  );
}