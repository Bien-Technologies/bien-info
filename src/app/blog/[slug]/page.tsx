import { SearchTrail } from '@/components/SearchTrail';

const fieldNotes: Record<string, [string, string, string, string]> = {
  'collections-call-first-thirty-seconds': ['Review the opening question', 'Give two colleagues the same fictional statement. Ask one to query the fee amount and the other to query why it was applied. Note the exact question that helped the adviser distinguish the two. Repeat the exercise without the statement and check whether the adviser asks for the missing information.', '/solutions/bfsi/', 'Banking and collections training'],
  'feedback-conversation-managers-postpone': ['Separate the record from the interpretation', 'Draw a line down the middle of a page. Write the agreed deadline and the actual handover date on one side. Put assumptions about the delay on the other. Ask the employee which fact is missing before you discuss how to handle the next deadline.', '/solutions/enterprise-teams/', 'Enterprise team coaching scenarios'],
  'new-hire-first-difficult-customer': ['Practise the handover', 'Ask a colleague to take over the case using the new hire’s notes alone. Can they identify what the customer tried, which part still fails and who promised the next update? If they need to ask the customer to repeat the story, revise the notes and run the handover again.', '/roleplays/onboarding/', 'New hire approval exercise'],
  'roleplay-practice-that-feels-real': ['Change one fact between attempts', 'Keep the same claim and change the document record alone. In one version, the missing document was never sent. In the other, the claimant has a receipt for it. Ask a reviewer to identify the moment the adviser changes the next step in response to that evidence.', '/solutions/insurance/', 'Insurance claims training'],
  'customers-found-the-outage-first': ['Trace one customer task', 'Write down the last successful step before the failure and the next step the user could not complete. Match each step to a check. If the homepage responds but the next action fails, test the response content for that action in a controlled environment before changing alert thresholds.', '/use-cases/it-operations/', 'IT and operations'],
  'status-page-customers-can-trust': ['Check the message before publishing', 'Ask a colleague outside the response team to read the update. Can they identify the affected task, a verified workaround if one exists and the time of the next update? Remove speculation about the cause and distinguish the next briefing from an estimate of recovery.', '/use-cases/it-operations/', 'IT and operations'],
  'on-call-alerts-people-actually-answer': ['Audit the shift boundary', 'Run one test alert before the handover and another just after it. Record the intended responder, who actually received each message and who acknowledged it. If the destination changes late, investigate the schedule before shortening the escalation interval.', '/use-cases/it-operations/', 'IT and operations'],
  'ssl-certificate-expired-on-a-sunday': ['Check the deployment, not just the renewal', 'List each public hostname and the owner of its certificate. After renewal, check the certificate served to a visitor at every hostname. Record its expiry date alongside the expected date. A difference gives the team a specific endpoint to investigate.', '/use-cases/it-operations/', 'IT and operations'],
  'questions-before-buying-workplace-ai': ['Ask for a reviewable example', 'Choose a fictional case and ask who can see the input, what the provider processes and where the decision is recorded. Repeat the discussion with a different reviewer role. Record any answers that depend on deployment settings for follow-up before the pilot.', '/solutions/enterprise-teams/', 'Enterprise team coaching'],
};

const descriptions: Record<string,string> = {
  'collections-call-first-thirty-seconds': 'Help banking teams practise a disputed fee conversation. Compare replies, check the facts and explain when a customer can expect an update.',
  'feedback-conversation-managers-postpone': 'Help managers discuss a missed deadline. Compare two ways to open the conversation, explore what happened and agree on a follow-up date.',
  'new-hire-first-difficult-customer': 'A practice plan for new support colleagues. Rehearse a repeat complaint, check what the customer tried and agree who will follow up.',
  'roleplay-practice-that-feels-real': 'Learn how to build AI practice around a real decision. Use an insurance claim to compare responses and decide what the team should practise.',
  'customers-found-the-outage-first': 'Help operations teams find monitoring gaps. Trace a missed failure from the customer report to a check, alert rule or handover.',
  'on-call-alerts-people-actually-answer': 'Help on-call teams test alert routing, check shift handovers and decide when an unanswered alert should reach the next responder.',
  'status-page-customers-can-trust': 'Help incident teams write a clear customer update. Describe the affected service, explain what still works and set the next update time.',
  'ssl-certificate-expired-on-a-sunday': 'Help operations teams track certificate expiry, assign renewal responsibilities and check the alert route before a certificate expires.',
  'questions-before-buying-workplace-ai': 'Questions for teams evaluating workplace AI. Check who can see the data, how people review decisions and what to ask before a pilot.',
};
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
import { SITE, OG } from '@/data/site';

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
  const summary = post.seoDescription || post.excerpt;
  const description = descriptions[slug] ?? summary;
  const cover = urlForImage(post.cover) ?? post.cover?.asset?.url;
  const shareImage = cover || new URL(articleCover(post.slug).replace(/\.svg$/, '.png'), SITE.domain).href;
  const canonical = `${SITE.domain}/blog/${post.slug}/`;

  return {
    title: {absolute: (slug === 'ssl-certificate-expired-on-a-sunday' ? 'Verify TLS renewal across public endpoints'
      : slug === 'on-call-alerts-people-actually-answer' ? 'Route on-call alerts to the right person' : title) + ' | Bien'},
    description,
    alternates: { canonical },
    robots: post.noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      ...OG,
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

  const note = Object.hasOwn(fieldNotes, post.slug) ? fieldNotes[post.slug] : undefined;
  const plain = portableTextToPlainText(post.body) + (note ? ' ' + note[1] : '');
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
    dateModified: post._updatedAt ?? post.publishedAt,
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
          {note && <div className="blog-prose">
            <h2>{note[0]}</h2>
            <p>{note[1]}</p>
            <p><Link className="link" href={note[2]}>{note[3]} →</Link></p>
          </div>}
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
            <Link href="/pricing/" className="link">Start free</Link>
          </div>
        </div>

        <div className="wrap">
          <BlogRelatedPosts posts={indexRelated} />
        </div>
      </article>
    </>
  );
}
