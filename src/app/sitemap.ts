import type { MetadataRoute } from 'next';
import { SITE } from '@/data/site';
import { INDUSTRY_SOLUTIONS } from '@/data/solutions';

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
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date('2026-11-28T00:00:00.000Z');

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

  return [...coreEntries, ...industryEntries];
}
