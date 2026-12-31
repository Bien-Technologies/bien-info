// Compare the Next.js export with its sitemap after static redirect aliases are generated.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join, sep } from 'node:path';

const root = process.argv[2] || 'out';
const read = (file) => readFileSync(join(root, file), 'utf8');
const robots = read('robots.txt');
const normalise = (s) => s.replaceAll('\r\n', '\n').trim();
const reference = (file) => readFileSync(new URL('../seo/' + file, import.meta.url), 'utf8');
assert.equal(normalise(robots), normalise(reference('robots.txt')), 'Unexpected robots.txt policy');
const sitemap = robots.match(/^Sitemap:\s*(\S+)/im)?.[1];
assert(sitemap, 'robots.txt must reference sitemap.xml');
const { origin } = new URL(sitemap);
assert.equal(sitemap, origin + '/sitemap.xml');
assert(origin.startsWith('https://'), 'Expected HTTPS sitemap');

const xml = read('sitemap.xml');
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => loc);
// Keep permanent routes under review without freezing the set of Sanity posts.
const permanent = (url) => !new URL(url).pathname.startsWith('/blog/') || url.endsWith('/blog/');
const baseline = [...reference('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => loc);
assert.deepEqual(new Set(urls.filter(permanent)), new Set(baseline.filter(permanent)),
  'Permanent routes changed. Review the exported sitemap and update seo/sitemap.xml.');
assert(urls.length && urls.length === xml.match(/<url>/g)?.length, 'Missing sitemap URLs');
assert.equal(new Set(urls).size, urls.length, 'Duplicate sitemap URL');

const expected = new Set();
for (const file of readdirSync(root, { recursive: true })) {
  const path = file.split(sep).join('/');
  if (!/(^|\/)index\.html$/.test(path)) continue;
  const html = read(file);
  if (/<meta\b(?=[^>]*name="robots")(?=[^>]*content="[^"]*noindex)[^>]*>/i.test(html)) continue;
  const canonical = html.match(/<link\b(?=[^>]*rel="canonical")[^>]*href="([^"]+)"/i)?.[1];
  const url = origin + '/' + path.slice(0, -'index.html'.length);
  assert.equal(canonical, url, 'Canonical mismatch in ' + path);
  expected.add(url);
}
assert.deepEqual(new Set(urls), expected, 'Sitemap does not match the indexable export');
console.log('Sitemap verified against ' + expected.size + ' canonical pages at ' + origin);
