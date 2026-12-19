import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { notFound } from 'next/navigation';
import { BlogAuthorByline } from '@/components/blog/BlogAuthorByline';
import { BlogPostProse } from '@/components/blog/BlogPostProse';
import { BlogRelatedPosts } from '@/components/blog/BlogRelatedPosts';
import { BlogShareLinks } from '@/components/blog/BlogShareLinks';
import { ArrowRightIcon } from '@/components/Icons';
import { urlForImage } from '@/lib/sanity/images';
import { estimateReadingMinutes, portableTextToPlainText } from '@/lib/sanity/plainText';
import {
  getPublishedPostBySlug,
  getPublishedPosts,
  relatedPosts,
} from '@/lib/sanity/posts';
import { buildSearchIndex } from '@/lib/sanity/searchIndex';
import { SITE } from '@/data/site';

export const dynamic = 'force-static';
export const dynamicParams = false;

const PLACEHOLDER_SLUG = '__no_posts__';

export function generateStaticParams() {
  try {
    const raw = readFileSync(join(process.cwd(), 'public', 'blog-search-index.json'), 'utf8');
    const data = JSON.parse(raw) as { posts?: { slug: string }[] };
    const slugs = (data.posts ?? []).map((p) => ({ slug: p.slug }));
    if (slugs.length > 0) return slugs;
    // Next static export requires ≥1 prerendered path for dynamic segments
    return [{ slug: PLACEHOLDER_SLUG }];
  } catch {
    return [{ slug: PLACEHOLDER_SLUG }];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (slug === PLACEHOLDER_SLUG) return { title: 'Article' };
  const post = await getPublishedPostBySlug(slug);
  if (!post) return { title: 'Article' };

  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.excerpt;
  const cover = urlForImage(post.cover) ?? post.cover?.asset?.url;
  const canonical = `${SITE.domain}/blog/${post.slug}/`;

  return {
    title,
    description,
    alternates: { canonical },
    robots: post.noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      title,
      description,
      url: canonical,
      type: 'article',
      publishedTime: post.publishedAt,
      images: cover ? [{ url: cover, alt: post.cover?.alt || post.title }] : undefined,
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === PLACEHOLDER_SLUG) notFound();
  const post = await getPublishedPostBySlug(slug);
  if (!post) notFound();

  const plain = portableTextToPlainText(post.body);
  const readingMinutes = estimateReadingMinutes(plain);
  const cover = urlForImage(post.cover) ?? post.cover?.asset?.url;
  const allPosts = await getPublishedPosts();
  const related = relatedPosts(allPosts, post);
  const indexRelated = buildSearchIndex(related, false).posts;
  const canonical = `${SITE.domain}/blog/${post.slug}/`;
  const category = post.categories?.[0];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    image: cover,
    author: {
      '@type': 'Person',
      name: post.author?.name,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE.name,
      url: SITE.domain,
    },
    mainEntityOfPage: canonical,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="blog-article">
        <header className="sub-hero blog-article-header">
          <div className="container-x">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/blog/">Blog</Link>
              <span aria-hidden="true">/</span>
              <span>{post.title}</span>
            </nav>
            {category ? <span className="blog-card-category">{category.title}</span> : null}
            <h1 className="display sub-hero-title blog-article-title">{post.title}</h1>
            <p className="sub-hero-lede blog-article-intro">{post.excerpt}</p>
            <BlogAuthorByline
              author={post.author}
              date={post.publishedAt}
              readingMinutes={readingMinutes}
            />
          </div>
        </header>

        {cover ? (
          <div className="blog-article-cover-wrap">
            <div className="container-x">
              <img
                className="blog-article-cover"
                src={cover}
                alt={post.cover?.alt || post.title}
                width={1200}
                height={675}
                loading="eager"
                decoding="async"
              />
            </div>
          </div>
        ) : null}

        <div className="container-x blog-article-content">
          <BlogPostProse value={post.body} />
          <BlogShareLinks title={post.title} url={canonical} />
          <Link href="/blog/" className="inline-link arrow-right blog-back">
            Back to Insights &amp; Ideas
            <ArrowRightIcon size={14} />
          </Link>
        </div>

        <div className="container-x">
          <BlogRelatedPosts posts={indexRelated} />
        </div>
      </article>
    </>
  );
}