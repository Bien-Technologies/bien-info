import type { MetadataRoute } from 'next';
import { SITE } from '@/data/site';
import { INDUSTRY_SOLUTIONS } from '@/data/solutions';
import { getPublishedPosts } from '@/lib/sanity/posts';

export const dynamic = 'force-static';

const CORE_ROUTES = [
  '/',
  '/skilluna/',
  '/solutions/',
  '/vitalis/',
  '/responsible-ai/',
  '/platform/',
  '/company/',
  '/contact/',
  '/privacy/',
  '/accessibility/',
  '/blog/',
] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date('2026-11-28T00:00:00.000Z');
  let blogPosts: Awaited<ReturnType<typeof getPublishedPosts>> = [];
  try {
    blogPosts = await getPublishedPosts();
  } catch {
    blogPosts = [];
  }

  const coreEntries: MetadataRoute.Sitemap = CORE_ROUTES.map((route) => ({
    url: `${SITE.domain}${route}`,
    lastModified: now,
    changeFrequency: route === '/' || route === '/solutions/' ? 'weekly' : 'monthly',
    priority:
      route === '/'
        ? 1
        : route === '/skilluna/' || route === '/solutions/'
          ? 0.95
          : route === '/vitalis/' || route === '/responsible-ai/'
            ? 0.85
            : 0.7,
  }));

  const industryEntries: MetadataRoute.Sitemap = INDUSTRY_SOLUTIONS.map((ind) => ({
    url: `${SITE.domain}/solutions/${ind.slug}/`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const blogEntries: MetadataRoute.Sitemap = blogPosts
    .filter((p) => !p.noIndex)
    .map((p) => ({
      url: `${SITE.domain}/blog/${p.slug}/`,
      lastModified: p.publishedAt ? new Date(p.publishedAt) : now,
      changeFrequency: 'weekly' as const,
      priority: 0.75,
    }));

  return [...coreEntries, ...industryEntries, ...blogEntries];
}
