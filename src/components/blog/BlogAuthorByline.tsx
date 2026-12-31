import React from 'react';
import type { BlogAuthor } from '@/lib/sanity/types';
import { urlForImage } from '@/lib/sanity/images';

export function BlogAuthorByline({
  author,
  date,
  readingMinutes,
}: {
  author: BlogAuthor;
  date?: string;
  readingMinutes?: number;
}) {
  const photo = urlForImage(author.image, 192);
  const formatted = date
    ? new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
    : null;

  return (
    <div className="blog-byline">
      {photo ? (
        <img className="blog-byline-avatar" src={photo} alt="" width={40} height={40} loading="lazy" />
      ) : (
        <img className="blog-byline-avatar" src="/brand/bien-symbol-vivid.svg" alt="" />
      )}
      <div>
        <p className="blog-byline-name">{author.name}</p>
        {author.role ? <p className="blog-byline-role">{author.role}</p> : null}
        <p className="blog-byline-meta">
          {formatted ? <time dateTime={date}>{formatted}</time> : null}
          {formatted && readingMinutes ? <span aria-hidden="true"> · </span> : null}
          {readingMinutes ? <span>{readingMinutes} min read</span> : null}
        </p>
      </div>
    </div>
  );
}
