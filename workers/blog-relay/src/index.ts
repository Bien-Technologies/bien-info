import { isValidSignature, SIGNATURE_HEADER_NAME } from '@sanity/webhook';

export interface Env {
  SANITY_WEBHOOK_SECRET: string;
  GITHUB_DISPATCH_TOKEN: string;
  GITHUB_REPO: string;
}

async function triggerGitHubDispatch(env: Env, eventType: string): Promise<Response> {
  const [owner, repo] = env.GITHUB_REPO.split('/');
  if (!owner || !repo) {
    return new Response('Misconfigured GITHUB_REPO', { status: 500 });
  }

  const res = await fetch(`https://api.github.com/repos/${owner}/${repo}/dispatches`, {
    method: 'POST',
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${env.GITHUB_DISPATCH_TOKEN}`,
      'Content-Type': 'application/json',
      'User-Agent': 'bien-blog-relay',
    },
    body: JSON.stringify({
      event_type: eventType,
      client_payload: { source: eventType, ts: Date.now() },
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    console.error('GitHub dispatch failed', res.status, text);
    return new Response('GitHub dispatch failed', { status: 502 });
  }

  return new Response('ok', { status: 200 });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (request.method === 'GET' && url.pathname === '/cron') {
      return triggerGitHubDispatch(env, 'scheduled_rebuild');
    }

    if (request.method === 'POST' && url.pathname === '/sanity') {
      const body = await request.text();
      const signature = request.headers.get(SIGNATURE_HEADER_NAME);

      if (!signature || !env.SANITY_WEBHOOK_SECRET) {
        return new Response('Unauthorized', { status: 401 });
      }

      const valid = await isValidSignature(body, signature, env.SANITY_WEBHOOK_SECRET);
      if (!valid) {
        return new Response('Invalid signature', { status: 401 });
      }

      return triggerGitHubDispatch(env, 'sanity_content_changed');
    }

    return new Response('Not found', { status: 404 });
  },

  async scheduled(_controller: ScheduledController, env: Env, _ctx: ExecutionContext): Promise<void> {
    await triggerGitHubDispatch(env, 'scheduled_rebuild');
  },
};