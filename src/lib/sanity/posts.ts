import { reviewed, previewArticles } from './editorial';
import { createBuildSanityClient } from './client';
import { requireSanityInCi, isSanityConfigured } from './config';
import { POSTS_LIST_QUERY, POST_BY_SLUG_QUERY } from './queries';
import type { BlogPost } from './types';

/** Published in Sanity but withdrawn from this site. Remove the entry once it is unpublished there. */
const WITHDRAWN_SLUGS = new Set(['completion-is-not-capability']);

async function fetchPosts(): Promise<BlogPost[]> {
  requireSanityInCi();
  if (!isSanityConfigured()) return previewArticles();

  const client = createBuildSanityClient();
  if (!client) return [];

  try {
    const posts = await client.fetch<BlogPost[]>(POSTS_LIST_QUERY);
    if (!Array.isArray(posts)) {
      throw new Error('Sanity returned unexpected posts shape.');
    }
    const published = posts.filter((p) => p?.slug && !WITHDRAWN_SLUGS.has(p.slug));
    if (!published.length)
      throw new Error('No published articles. Check the selected dataset before exporting.');
    return published.map(reviewed);
  } catch (err) {
    if (isSanityConfigured()) {
      const message = err instanceof Error ? err.message : String(err);
      throw new Error(`Failed to fetch blog posts from Sanity: ${message}`);
    }
    return [];
  }
}

export async function getPublishedPosts(): Promise<BlogPost[]> {
  return fetchPosts();
}

export async function getPublishedPostBySlug(slug: string): Promise<BlogPost | null> {
  requireSanityInCi();
  if (WITHDRAWN_SLUGS.has(slug)) return null;
  if (!isSanityConfigured()) return previewArticles().find((p) => p.slug === slug) ?? null;

  const client = createBuildSanityClient();
  if (!client) return null;

  try {
    const post = await client.fetch<BlogPost | null>(POST_BY_SLUG_QUERY, { slug });
    return post ? reviewed(post) : null;
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    throw new Error(`Failed to fetch post "${slug}" from Sanity: ${message}`);
  }
}

export function pickFeaturedPost(posts: BlogPost[]): BlogPost | null {
  if (!posts.length) return null;
  const featured = posts.find((p) => p.featured);
  if (featured) return featured;
  const sorted = [...posts].sort((a, b) => {
    const ta = a.publishedAt ? Date.parse(a.publishedAt) : 0;
    const tb = b.publishedAt ? Date.parse(b.publishedAt) : 0;
    return tb - ta;
  });
  return sorted[0] ?? null;
}

export function relatedPosts(posts: BlogPost[], current: BlogPost, limit = 3): BlogPost[] {
  const slugs = new Set(current.categories?.map((c) => c.slug) ?? []);
  return posts
    .filter((p) => p.slug !== current.slug)
    .map((p) => {
      const overlap = (p.categories ?? []).filter((c) => slugs.has(c.slug)).length;
      return { p, overlap };
    })
    .filter((x) => x.overlap > 0)
    .sort((a, b) => b.overlap - a.overlap)
    .slice(0, limit)
    .map((x) => x.p);
}
