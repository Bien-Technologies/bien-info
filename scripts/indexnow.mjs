// Tells IndexNow (Bing and others) about every page in the live sitemap. Run after a deploy: npm run indexnow
const site = 'https://www.bientechnologies.com';
const key = 'cf87f58eb80a456b57d1eb6bd136e225';
const sitemap = await (await fetch(site + '/sitemap.xml')).text();
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
const live = await (await fetch(site + '/' + key + '.txt')).text();
if (live.trim() !== key) throw new Error('The key file is not live yet: deploy first.');
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(site).host, key, urlList }),
});
console.log('IndexNow: ' + res.status + ' for ' + urlList.length + ' URLs');
if (!res.ok) process.exit(1);
