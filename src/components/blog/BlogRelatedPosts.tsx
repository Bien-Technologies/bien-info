import React from 'react';
import Link from 'next/link';
import type { BlogSearchIndexPost } from '@/lib/sanity/types';

export function BlogRelatedPosts({ posts }: { posts: BlogSearchIndexPost[] }) {
  if (!posts.length) return null;
  return (
    <section className="section-tight ruled" aria-labelledby="blog-related-heading">
      <h2 id="blog-related-heading" className="h-section" style={{ marginBottom: 28 }}>
        Related articles
      </h2>
      <ul className="related-reading">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}/`}>
              <span>{post.t}</span>
              <span className="blog-meta">{post.readingMinutes} min read <span aria-hidden="true">→</span></span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}