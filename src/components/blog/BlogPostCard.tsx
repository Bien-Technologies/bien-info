import Link from 'next/link';
import React from 'react';
import { ArrowRightIcon } from '@/components/Icons';
import type { BlogSearchIndexPost } from '@/lib/sanity/types';

export function BlogPostCard({ post }: { post: BlogSearchIndexPost }) {
  const date = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString('en-GB', { month: 'short', day: 'numeric', year: 'numeric' })
    : null;
  const category = post.categoryTitles?.[0];

  return (
    <article className="blog-card">
      <Link href={`/blog/${post.slug}/`} className="blog-card-media" tabIndex={-1} aria-hidden="true">
        {post.coverUrl ? (
          <img src={post.coverUrl} alt="" loading="lazy" decoding="async" />
        ) : (
          <div className="blog-card-media-placeholder" />
        )}
      </Link>
      <div className="blog-card-body">
        {category ? <span className="blog-card-category">{category}</span> : null}
        <h3 className="blog-card-title">
          <Link href={`/blog/${post.slug}/`}>{post.t}</Link>
        </h3>
        <p className="blog-card-excerpt">{post.e}</p>
        <p className="blog-card-meta">
          {post.authorName ? <span>{post.authorName}</span> : null}
          {date ? (
            <>
              <span aria-hidden="true"> · </span>
              <time dateTime={post.publishedAt}>{date}</time>
            </>
          ) : null}
          <span aria-hidden="true"> · </span>
          <span>{post.readingMinutes} min</span>
        </p>
        <Link href={`/blog/${post.slug}/`} className="inline-link arrow-right blog-card-cta">
          Read article
          <ArrowRightIcon size={14} />
        </Link>
      </div>
    </article>
  );
}