import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const preview = process.argv.includes('--preview');
if (preview && process.env.CI) throw Error('Review exports cannot be deployed by CI');
for (const file of readdirSync('out', {recursive:true})) {
  if (!file.endsWith('.html')) continue;
  const html = readFileSync(join('out',file),'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
  const text = html.replace(/<[^>]*>/g, ' ').replace(/\s+/g,' ');
  if (!preview && (/preview-gap|shot-gap/.test(html) || /awaiting confirmation|to be confirmed|awaiting approval|\[(?:response time|demo length|TBD)\]/i.test(text))) {
    throw Error('Unapproved preview content in ' + file);
  }
}
console.log('Checked ' + (preview ? 'review' : 'release') + ' export');
