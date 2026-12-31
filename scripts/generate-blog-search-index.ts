import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { loadEnvConfig } from '@next/env';
import { getPublishedPosts } from '../src/lib/sanity/posts';
import { buildSearchIndex } from '../src/lib/sanity/searchIndex';

const OUT = join(process.cwd(), 'public', 'blog-search-index.json');

async function main() {
  // tsx does not read .env files; load them the same way Next.js does.
  loadEnvConfig(process.cwd());

  const includeBody = process.env.BLOG_SEARCH_BODY !== 'false';
  const posts = await getPublishedPosts();
  const index = buildSearchIndex(posts, includeBody);
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, `${JSON.stringify(index)}\n`, 'utf8');
  console.log(`Wrote ${OUT} (${index.posts.length} posts)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});