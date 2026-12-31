// GitHub Pages does not process _redirects. Export a browser fallback for exact aliases.
// Wildcards and HTTP status codes still require the host-level rules.
import { readFileSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const rules = readFileSync('public/_redirects', 'utf8').split(/\r?\n/);
for (const rule of rules) {
  const [source, target] = rule.trim().split(/\s+/);
  if (!/^\/[a-z-]+$/.test(source) || source === '/platform') continue;
  const dir = join('out', source.slice(1));
  const file = join(dir, 'index.html');
  if (existsSync(file)) continue;
  mkdirSync(dir, { recursive: true });
  const href = target.replaceAll('&', '&amp;');
  writeFileSync(
    file,
    `<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>Continue to BIEN</title>
<script>
const destination=new URL(${JSON.stringify(target)},location.href);
if(destination.origin===location.origin){
  for(const [key,value] of new URLSearchParams(location.search)){
    if(!destination.searchParams.has(key)) destination.searchParams.set(key,value);
  }
  destination.hash=location.hash;
}
location.replace(destination.href);
</script>
<noscript><meta http-equiv="refresh" content="0;url=${href}"></noscript>
<a href="${href}">Continue to BIEN</a></html>`,
  );
}
