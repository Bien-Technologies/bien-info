import type { BlogPost } from './types';
import articles from '../../data/insights.json';
import { portableTextToPlainText } from './plainText';

// Only amend the exact wording reviewed in the published articles. Future CMS edits win.
export function reviewed(post: BlogPost): BlogPost {
  const article = articles.find((a) => a.slug === post.slug);
  if (!article) return post;
  const edits: Record<string, string | undefined> = article.edits;
  const category = article.category;
  const replace = (s: string) => (Object.hasOwn(edits, s) ? edits[s] ?? s : s);
  return {
    ...post,
    title: replace(post.title),
    excerpt: replace(post.excerpt),
    seoTitle: post.seoTitle && replace(post.seoTitle),
    seoDescription: post.seoDescription && replace(post.seoDescription),
    categories: [{ title: category, slug: category.toLowerCase().replaceAll(' ', '-') }],
    body: post.body.flatMap((block) => {
      const original = portableTextToPlainText([block]).trim();
      const text = replace(original);
      if (text === original) return [block];
      if (!text) return [];
      return [{ ...block, children: [{ _type: 'span', _key: 'revision', text, marks: [] }], markDefs: [] }];
    }),
  };
}

// The public text snapshot supports offline design review only. Configured builds always use Sanity.
export function previewArticles(): BlogPost[] {
  return articles.map((a) =>
    reviewed({
      _id: a.slug,
      slug: a.slug,
      title: a.title,
      excerpt: a.excerpt,
      publishedAt: a.date,
      featured: a.slug === 'roleplay-practice-that-feels-real',
      categories: [],
      author: { name: 'Bien Technologies Team', role: 'Product and learning' },
      cover: {},
      body: a.paragraphs.map(([style, text], i) => ({
        _type: 'block',
        style,
        _key: String(i),
        markDefs: [],
        children: [{ _type: 'span', _key: 'text', text, marks: [] }],
      })),
    }),
  );
}
