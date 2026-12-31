import Link from 'next/link';
import React from 'react';
import { articleCover } from '@/data/articleCover';
import type { BlogSearchIndexPost } from '@/lib/sanity/types';

export function BlogFeaturedCard({ post }: { post: BlogSearchIndexPost }) {
  const date = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString('en-GB', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      })
    : null;
  const category = post.categoryTitles?.[0];

  return (
    <article className="blog-featured">
      <div className="blog-featured-media">
        <img
          src={post.coverUrl || articleCover(post.slug)}
          width={640}
          height={360}
          alt=""
          loading="eager"
          decoding="async"
        />
      </div>
      <div className="blog-featured-body">
        {category ? <span className="blog-category">Featured · {category}</span> : null}
        <h2 className="h-section">
          <Link href={`/blog/${post.slug}/`}>{post.t}</Link>
        </h2>
        <p className="blog-featured-excerpt">{post.e}</p>
        <p className="blog-meta">
          {post.authorName ? <span>{post.authorName}</span> : null}
          {date ? (
            <>
              <span aria-hidden="true"> · </span>
              <time dateTime={post.publishedAt}>{date}</time>
            </>
          ) : null}
          <span> · {post.readingMinutes} min read</span>
        </p>
        <span className="story-link" aria-hidden="true">
          Read article →
        </span>
      </div>
    </article>
  );
}
