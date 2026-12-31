import type { PortableTextBlock } from '@portabletext/types';

export interface SanityImage {
  asset?: { url?: string };
  alt?: string;
}

export interface BlogAuthor {
  name: string;
  role?: string;
  image?: SanityImage;
}

export interface BlogCategory {
  title: string;
  slug: string;
}

export interface BlogPost {
  _id: string;
  _updatedAt?: string;
  title: string;
  slug: string;
  excerpt: string;
  publishedAt?: string;
  featured?: boolean;
  noIndex?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  body: PortableTextBlock[];
  cover: SanityImage;
  author: BlogAuthor;
  categories: BlogCategory[];
}

export interface BlogSearchIndexPost {
  slug: string;
  t: string;
  e: string;
  c: string[];
  k: string;
  b?: string;
  publishedAt?: string;
  readingMinutes: number;
  featured?: boolean;
  coverUrl?: string;
  authorName?: string;
  categoryTitles?: string[];
}

export interface BlogSearchIndex {
  v: 1;
  generatedAt: string;
  posts: BlogSearchIndexPost[];
}
