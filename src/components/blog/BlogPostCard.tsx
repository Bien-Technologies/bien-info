import Link from 'next/link';
import React from 'react';
import { articleCover } from '@/data/articleCover';
import type { BlogSearchIndexPost } from '@/lib/sanity/types';

export function BlogPostCard({ post }: { post: BlogSearchIndexPost }) {
  const date = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString('en-GB', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : null;
  const category = post.categoryTitles?.[0];

  return (
    <article className="blog-card">
      <div className="blog-card-media">
        <img
          src={post.coverUrl || articleCover(post.slug)}
          width={640}
          height={360}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="blog-card-body">
        {category ? <span className="blog-category">{category}</span> : null}
        <h3 className="h-item">
          <Link href={`/blog/${post.slug}/`}>{post.t}</Link>
        </h3>
        <p className="blog-card-excerpt">{post.e}</p>
        <p className="blog-meta">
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
      </div>
    </article>
  );
}
