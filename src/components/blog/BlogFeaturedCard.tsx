import Link from 'next/link';
import React from 'react';
import { ArrowRightIcon } from '@/components/Icons';
import type { BlogSearchIndexPost } from '@/lib/sanity/types';

export function BlogFeaturedCard({ post }: { post: BlogSearchIndexPost }) {
  const date = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString('en-GB', { month: 'long', day: 'numeric', year: 'numeric' })
    : null;
  const category = post.categoryTitles?.[0];

  return (
    <article className="blog-featured">
      <Link href={`/blog/${post.slug}/`} className="blog-featured-media" tabIndex={-1} aria-hidden="true">
        {post.coverUrl ? (
          <img src={post.coverUrl} alt="" loading="eager" decoding="async" />
        ) : (
          <div className="blog-card-media-placeholder" />
        )}
      </Link>
      <div className="blog-featured-body">
        <span className="blog-featured-badge">Featured</span>
        {category ? <span className="blog-card-category">{category}</span> : null}
        <h2 className="blog-featured-title">
          <Link href={`/blog/${post.slug}/`}>{post.t}</Link>
        </h2>
        <p className="blog-featured-excerpt">{post.e}</p>
        <p className="blog-card-meta">
          {post.authorName ? <span>{post.authorName}</span> : null}
          {date ? (
            <>
              <span aria-hidden="true"> · </span>
              <time dateTime={post.publishedAt}>{date}</time>
            </>
          ) : null}
        </p>
        <Link href={`/blog/${post.slug}/`} className="inline-link arrow-right blog-card-cta">
          Read article
          <ArrowRightIcon size={14} />
        </Link>
      </div>
    </article>
  );
}