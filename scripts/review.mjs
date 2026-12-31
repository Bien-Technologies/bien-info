import { execSync } from 'node:child_process';
if (process.env.CI) throw Error('Review exports are local only');
execSync('npm run blog:index && next build && npm run verify:export && node scripts/check-release.mjs --preview', {
  stdio: 'inherit', env: {...process.env, NEXT_PUBLIC_REVIEW_GAPS: 'true'}
});
