import { existsSync } from 'node:fs';
import { industries, teamCases } from '@/data/workshops';
import type { MetadataRoute } from 'next';
import { SITE } from '@/data/site';
import { comparisons } from '@/data/compare';
import { SOLUTIONS } from '@/data/solutions';
import { getPublishedPosts } from '@/lib/sanity/posts';

export const dynamic = 'force-static';

const CORE_ROUTES = [
  '/',
  '/solutions/',
  '/solutions/features/',
  '/use-cases/',
  '/use-cases/it-operations/',
  '/vitalis/',
  '/responsible-ai/',
  '/company/',
  '/beta-pilot/',
  '/pricing/',
  '/contact/',
  '/privacy/',
  '/accessibility/',
  '/guides/ai-sales-roleplay/',
  '/guides/website-uptime-monitoring/',
  '/guides/incident-response-drill/',
  ...[...teamCases.map(t => t.slug), ...Object.keys(industries)].map(slug => '/roleplays/' + slug + '/'),
  '/blog/',
  '/compare/',
  '/compare/ai-roleplay-tools/',
  '/compare/uptime-monitoring-tools/',
  ...comparisons.map(c => '/compare/' + c.slug + '/'),
] as const;

const productImages: Record<string, string[]> = {
  '/solutions/': [
    'web-voice-practice', 'phone-text-practice', 'web-my-team', 'phone-my-team',
    'web-feedback', 'phone-feedback', 'web-scenario-brief', 'car-coaching-summary', 'watch-my-practice',
  ],
  '/solutions/features/': ['phone-recording-transcript', 'phone-progress'],
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const blogPosts = await getPublishedPosts();
  const coreEntries: MetadataRoute.Sitemap = CORE_ROUTES.map((route) => ({
    url: `${SITE.domain}${route}`,
    ...(productImages[route] ? {
      images: productImages[route].map(name => SITE.domain + '/elevate/screens/' + name + '.webp'),
    } : route === '/beta-pilot/' && existsSync('public/elevate/manifest.json')
      ? { images: [SITE.domain + '/elevate/feedback-1920.webp'] }
      : {}),
    changeFrequency: route === '/' || route === '/solutions/' ? 'weekly' : 'monthly',
    priority:
      route === '/'
        ? 1
        : route === '/solutions/'
          ? 0.95
          : route === '/vitalis/' || route === '/responsible-ai/'
            ? 0.85
            : 0.7,
  }));

  const industryEntries: MetadataRoute.Sitemap = SOLUTIONS.map((ind) => ({
    url: `${SITE.domain}/solutions/${ind.slug}/`,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const blogEntries: MetadataRoute.Sitemap = blogPosts
    .filter((p) => !p.noIndex)
    .map((p) => {
      const modified = p._updatedAt ?? p.publishedAt;
      return {
        url: `${SITE.domain}/blog/${p.slug}/`,
        lastModified: modified ? new Date(modified) : undefined,
        changeFrequency: 'weekly' as const,
        priority: 0.75,
      };
    });

  return [...coreEntries, ...industryEntries, ...blogEntries];
}
