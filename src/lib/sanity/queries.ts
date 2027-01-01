export const POSTS_LIST_QUERY = `*[_type == "post"] | order(publishedAt desc) {
  _id,
  _updatedAt,
  title,
  "slug": slug.current,
  excerpt,
  publishedAt,
  featured,
  noIndex,
  seoTitle,
  seoDescription,
  body,
  cover { asset->{url}, alt },
  author->{name, role, image { asset->{url}, alt }},
  categories[]->{title, "slug": slug.current}
}`;

export const POST_BY_SLUG_QUERY = `*[_type == "post" && slug.current == $slug][0] {
  _id,
  _updatedAt,
  title,
  "slug": slug.current,
  excerpt,
  publishedAt,
  featured,
  noIndex,
  seoTitle,
  seoDescription,
  body,
  cover { asset->{url}, alt },
  author->{name, role, image { asset->{url}, alt }},
  categories[]->{title, "slug": slug.current}
}`;
