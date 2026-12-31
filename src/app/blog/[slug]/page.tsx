import { SearchTrail } from '@/components/SearchTrail';

const exercises: Record<string, [string, string]> = {
  'collections-call-first-thirty-seconds': ['/roleplays/bfsi/#collections-call', 'Practise a collections call'],
  'feedback-conversation-managers-postpone': ['/roleplays/manager-feedback/', 'Try the disputed review exercise'],
  'new-hire-first-difficult-customer': ['/roleplays/customer-support/', 'Practise a repeat complaint'],
  'roleplay-practice-that-feels-real': ['/guides/ai-sales-roleplay/#scorecard', 'Use the sales roleplay scorecard'],
  'customers-found-the-outage-first': ['/guides/website-uptime-monitoring/', 'Test a website uptime monitor'],
  'status-page-customers-can-trust': ['/guides/incident-response-drill/#status', 'Practise a customer update'],
  'on-call-alerts-people-actually-answer': ['/guides/website-uptime-monitoring/#calculator', 'Calculate alert delay'],
  'ssl-certificate-expired-on-a-sunday': ['/guides/incident-response-drill/#alerting', 'Test the backup alert route'],
};
import type { Metadata } from 'next';
import React from 'react';
import { articleCover } from '@/data/articleCover';
import Link from 'next/link';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { notFound } from 'next/navigation';
import { BlogAuthorByline } from '@/components/blog/BlogAuthorByline';
import { BlogPostProse } from '@/components/blog/BlogPostProse';
import { BlogRelatedPosts } from '@/components/blog/BlogRelatedPosts';
import { BlogShareLinks } from '@/components/blog/BlogShareLinks';
import { urlForImage } from '@/lib/sanity/images';
import { estimateReadingMinutes, portableTextToPlainText } from '@/lib/sanity/plainText';
import { getPublishedPostBySlug, getPublishedPosts, relatedPosts } from '@/lib/sanity/posts';
import { buildSearchIndex } from '@/lib/sanity/searchIndex';
import { SITE } from '@/data/site';

export const dynamic = 'force-static';
export const dynamicParams = false;

const PLACEHOLDER_SLUG = '__no_posts__';

/** Articles whose related product is Bien Vitalis; the rest point to Bien Elevate. */
const VITALIS_ARTICLES = new Set([
  'ssl-certificate-expired-on-a-sunday',
  'on-call-alerts-people-actually-answer',
  'status-page-customers-can-trust',
  'customers-found-the-outage-first',
]);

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

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (slug === PLACEHOLDER_SLUG) return { title: 'Article' };
  const post = await getPublishedPostBySlug(slug);
  if (!post) return { title: 'Article' };

  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.excerpt;
  const cover = urlForImage(post.cover) ?? post.cover?.asset?.url;
  const shareImage = cover || new URL(articleCover(post.slug).replace(/\.svg$/, '.png'), SITE.domain).href;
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
      images: [{ url: shareImage, alt: post.cover?.alt || post.title }],
      siteName: SITE.name,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [shareImage],
    },
  };
}

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === PLACEHOLDER_SLUG) notFound();
  const post = await getPublishedPostBySlug(slug);
  if (!post) notFound();

  const plain = portableTextToPlainText(post.body);
  const readingMinutes = estimateReadingMinutes(plain);
  const cover = urlForImage(post.cover) ?? post.cover?.asset?.url;
  const shareImage = cover || new URL(articleCover(post.slug).replace(/\.svg$/, '.png'), SITE.domain).href;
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
    image: shareImage,
    author: post.author?.name && post.author.name !== 'Bien Technologies Team'
      ? { '@type': 'Person', name: post.author.name }
      : { '@type': 'Organization', name: SITE.name, url: SITE.domain },
    publisher: {
      '@type': 'Organization',
      name: SITE.name,
      url: SITE.domain,
    },
    mainEntityOfPage: canonical,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />

      <SearchTrail parent={['Blog', '/blog/']} title={post.title} path={'/blog/' + post.slug + '/'} />
      <article>
        <header className="page-hero">
          <div className="wrap wrap-narrow">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/blog/">Blog</Link>
              {category ? (
                <>
                  <span aria-hidden="true">/</span>
                  <span>{category.title}</span>
                </>
              ) : null}
            </nav>
            <h1 className="h-page">{post.title}</h1>
            <p className="lede">{post.excerpt}</p>
            <BlogAuthorByline author={post.author} date={post.publishedAt} readingMinutes={readingMinutes} />
          </div>
        </header>

        <div className="wrap wrap-narrow">
          <img
            className="blog-cover"
            src={cover || articleCover(post.slug)}
            alt={post.cover?.alt || ''}
            width={1200}
            height={675}
            loading="eager"
            decoding="async"
          />
          <BlogPostProse value={post.body} />
          {exercises[post.slug] && <p><Link className="link" href={exercises[post.slug][0]}>
            {exercises[post.slug][1]} →
          </Link></p>}
          <BlogShareLinks title={post.title} url={canonical} />
          <div className="link-row" style={{ marginBottom: 56 }}>
            <Link href="/blog/" className="link">
              All articles
            </Link>
            {post.slug === 'questions-before-buying-workplace-ai' ? (
              <Link className="link" href="/responsible-ai/">
                Review security and responsible AI
              </Link>
            ) : VITALIS_ARTICLES.has(post.slug) ? (
              <Link href="/vitalis/" className="link">
                Explore Bien Vitalis
              </Link>
            ) : (
              <Link href="/solutions/" className="link">
                Explore Bien Elevate use cases
              </Link>
            )}
          </div>
        </div>

        <div className="wrap">
          <BlogRelatedPosts posts={indexRelated} />
        </div>
      </article>
    </>
  );
}
