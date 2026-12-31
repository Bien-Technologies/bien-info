import { PortableText, type PortableTextComponents } from '@portabletext/react';
import type { PortableTextBlock } from '@portabletext/types';
import React from 'react';
import { urlForImage } from '@/lib/sanity/images';

const components: PortableTextComponents = {
  block: {
    h2: ({ children }) => <h2 className="blog-prose-h2">{children}</h2>,
    h3: ({ children }) => <h3 className="blog-prose-h3">{children}</h3>,
    h4: ({ children }) => <h4 className="blog-prose-h4">{children}</h4>,
    blockquote: ({ children }) => <blockquote className="blog-prose-quote">{children}</blockquote>,
    normal: ({ children }) => <p className="blog-prose-p">{children}</p>,
  },
  list: {
    bullet: ({ children }) => <ul className="blog-prose-ul">{children}</ul>,
    number: ({ children }) => <ol className="blog-prose-ol">{children}</ol>,
  },
  listItem: {
    bullet: ({ children }) => <li>{children}</li>,
    number: ({ children }) => <li>{children}</li>,
  },
  marks: {
    link: ({ value, children }) => {
      const href = value?.href as string | undefined;
      if (!href) return <>{children}</>;
      const external = href.startsWith('http');
      return (
        <a
          href={href}
          className="inline-link"
          {...(external ? { rel: 'noopener noreferrer', target: '_blank' } : {})}
        >
          {children}
        </a>
      );
    },
  },
  types: {
    image: ({ value }) => {
      const src = urlForImage(value) ?? value?.asset?.url;
      const alt = value?.alt || '';
      if (!src) return null;
      return (
        <figure className="blog-prose-figure">
          <img src={src} alt={alt} loading="lazy" decoding="async" className="blog-prose-img" />
          {alt ? <figcaption className="blog-prose-caption">{alt}</figcaption> : null}
        </figure>
      );
    },
  },
};

export function BlogPostProse({ value }: { value: PortableTextBlock[] }) {
  return (
    <div className="blog-prose">
      <PortableText value={value} components={components} />
    </div>
  );
}