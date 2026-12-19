import {
  compressPlainBody,
  estimateReadingMinutes,
  normalizeSearchText,
  portableTextToPlainText,
} from './plainText';
import type { BlogPost, BlogSearchIndex, BlogSearchIndexPost } from './types';

export function buildSearchIndex(posts: BlogPost[], includeBody: boolean): BlogSearchIndex {
  const indexPosts: BlogSearchIndexPost[] = posts.map((post) => {
    const categoryTitles = (post.categories ?? []).map((c) => c.title);
    const categorySlugs = (post.categories ?? []).map((c) => c.slug);
    const plain = portableTextToPlainText(post.body);
    const baseKey = normalizeSearchText([post.title, post.excerpt, ...categoryTitles]);
    const bodyCompressed = includeBody ? compressPlainBody(plain) : undefined;
    const k = bodyCompressed
      ? normalizeSearchText([post.title, post.excerpt, ...categoryTitles, bodyCompressed])
      : baseKey;

    return {
      slug: post.slug,
      t: post.title,
      e: post.excerpt,
      c: categorySlugs,
      k,
      b: bodyCompressed,
      publishedAt: post.publishedAt,
      readingMinutes: estimateReadingMinutes(plain),
      featured: post.featured,
      coverUrl: post.cover?.asset?.url,
      authorName: post.author?.name,
      categoryTitles,
    };
  });

  return {
    v: 1,
    generatedAt: new Date().toISOString(),
    posts: indexPosts,
  };
}