import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.argv[2] || 'out';
const read = file => readFileSync(join(root, file), 'utf8');
const pages = new Map();
const titles = new Set();
const descriptions = new Set();
for (const [, url] of read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const path = new URL(url).pathname;
  const html = read(decodeURIComponent(path) + 'index.html');
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert(title && !titles.has(title), 'Missing or duplicate page title on ' + path);
  assert(description && !descriptions.has(description), 'Missing or duplicate description on ' + path);
  titles.add(title);
  descriptions.add(description);
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, 'Expected one main heading on ' + path);
  assert(html.includes('property="og:url" content="' + url + '"'), 'Incorrect sharing URL on ' + path);
  assert.equal(html.match(/name="theme"/g)?.length, 3, 'Expected System, Light and Dark on ' + path);
  const structured = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
    .map(match => JSON.parse(match[1]));
  if (/^\/(guides|roleplays|solutions|blog)\/[^/]+\/$/.test(path)) {
    assert(structured.some(data => data['@type'] === 'BreadcrumbList' &&
      data.itemListElement.at(-1).item === url), 'Missing breadcrumb for ' + path);
  }
  const links = [...html.matchAll(/<a\b[^>]*?\shref="([^"]+)"/g)]
    .map(match => new URL(match[1].replaceAll('&amp;', '&'), url))
    .filter(link => link.origin === new URL(url).origin);
  const visibleRoutes = [...html.replace(/<header\b[^>]*class="mast".*?<\/header>/s, '')
    .matchAll(/<a\b[^>]*?\shref="(\/[^"]*)"/g)].map(m => new URL(m[1], url).pathname);
  pages.set(path, { html, links, visibleRoutes });
}
// Check the paths that also work when the mobile navigation is collapsed.
const home = pages.get('/').visibleRoutes;
const withinTwo = new Set([...home, ...home.flatMap(route => pages.get(route)?.visibleRoutes ?? [])]);
for (const [route, {html}] of pages) {
  if (/^\/(roleplays|guides|solutions)\/[^/]+\/$/.test(route)) {
    assert(withinTwo.has(route), 'More than two clicks from home: ' + route);
  }
  if (/^\/(roleplays|solutions)\/[^/]+\/$/.test(route) && route !== '/solutions/features/') {
    assert(html.includes('aria-label="Breadcrumb"'), 'Missing visible breadcrumb on ' + route);
    assert(html.includes('"name":"Use cases","item":"https://www.bientechnologies.com/use-cases/"'), 'Missing Use cases parent on ' + route);
  }
}
const featuresPath = '/solutions/features/';
assert(pages.has(featuresPath), 'Missing Elevate features in sitemap');
assert(pages.get('/').links.some(link => link.pathname === featuresPath), 'Features missing from homepage navigation');
const groups = [...pages.get(featuresPath).html.matchAll(/<details\b([^>]*)>\s*<summary>([^<]+)<\/summary>/g)];
assert.deepEqual(groups.map(group => group[2]), [
  'Practise', 'Feedback and progress', 'Coaching', 'Your content',
  'Accessibility and languages', 'Administration and connections',
], 'Expected all six Elevate feature groups in HTML');
assert.deepEqual(groups.map(group => /\bopen\b/.test(group[1])), [true, false, false, false, false, false]);

const elevate = pages.get('/solutions/').html;
for (const id of ['managers', 'your-content', 'practice-on-the-go', 'mobile-practice-title', 'agents', 'ai-agents', 'pricing', 'pricing-heading']) {
  assert(elevate.includes('id="' + id + '"'), 'Missing Elevate link target #' + id);
}
const pricing = pages.get('/pricing/').html;
for (const path of ['/pricing/', '/solutions/', '/vitalis/', '/beta-pilot/']) {
  const {html} = pages.get(path);
  assert.equal(html.match(/name="billingCountry"/g)?.length, 2, 'Expected billing countries on ' + path);
  assert(html.includes('Contact us for INR prices.'), 'Missing no-script pricing guidance on ' + path);
  if (path !== '/vitalis/') assert(html.includes('Coach Plus'), 'Missing Coach Plus on ' + path);
}
assert.equal(pricing.match(/<article class="plan">/g)?.length, 9);
for (const [,href] of pricing.matchAll(/<article class="plan">.*?<a [^>]*href="([^"]+)"/gs)) {
  const params = new URLSearchParams(href.split('?').at(-1).replaceAll('&amp;', '&'));
  for (const key of ['plan', 'product', 'billingCountry']) assert(params.get(key), 'Missing ' + key + ' on ' + href);
}
for (const html of [pricing, elevate]) {
  assert.doesNotMatch(html, /seat calculator|seat-calculator|<input[^>]+type="(?:number|range)"/i);
}

const incoming = new Set();
const discovered = new Set(['/']);
let exercises = 0;
for (const path of discovered) {
  for (const link of pages.get(path).links) {
    const target = pages.get(link.pathname);
    if (!target) {
      // Sanity posts can be intentionally excluded from the sitemap.
      assert(/^(?:\/blog\/[^/]+\/)$/.test(link.pathname) &&
        read(decodeURIComponent(link.pathname) + 'index.html').includes('noindex'),
        'Unresolved internal link on ' + path + ' → ' + link.pathname);
      continue;
    }
    if (link.pathname !== path) incoming.add(link.pathname);
    if (link.hash) {
      assert(target.html.includes('id="' + decodeURIComponent(link.hash.slice(1)) + '"'),
        'Broken section link on ' + path + ' → ' + link.href);
    }
    if (path.startsWith('/solutions/') && link.pathname.startsWith('/roleplays/')) exercises++;
    discovered.add(link.pathname);
  }
}
assert.deepEqual(incoming, new Set(pages.keys()), 'Every sitemap page needs a link from another page');
assert.deepEqual(discovered, new Set(pages.keys()), 'Pages unreachable through HTML links from the homepage');
console.log('Verified titles, descriptions, sharing URLs, structured data and internal links on ' +
  discovered.size + ' pages, including ' + exercises + ' scenario links.');
