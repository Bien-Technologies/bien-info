# Bien Technologies — Blog CMS runbook

Static marketing site (`bien-info`) + **Sanity** content + **Cloudflare Worker** webhook relay + **GitHub Actions** → GitHub Pages.

## Phase 0 — Scheduled Drafts (required before scheduling)

1. Open [Sanity manage](https://www.sanity.io/manage) → select the Bien website project.
2. Confirm the subscription plan includes **Scheduled Drafts** (not the deprecated Scheduled Publishing plugin).
3. Record here when verified:

| Field | Value |
|-------|--------|
| Plan name | _TBD — fill after check_ |
| Scheduled Drafts available? | _Yes / No_ |
| Date verified | _YYYY-MM-DD_ |

If **No**, stop schedule-specific work and choose an alternative from plan v4 §4 (upgrade plan, manual publish, or approved `goLiveAt` fallback) before enabling editor scheduling.

## 1. Sanity project setup

1. Create project at [sanity.io](https://www.sanity.io/) (e.g. “Bien Technologies Website”).
2. Create dataset **`production`**.
3. Note **Project ID** → `NEXT_PUBLIC_SANITY_PROJECT_ID`.
4. **CORS origins** (API → CORS): `http://localhost:3333`, `https://*.sanity.studio`, your deployed Studio hostname.
5. **API token** (read-only for CI): Settings → API → Tokens → Add token with **Viewer** (or read published). Store as `SANITY_API_READ_TOKEN` in GitHub Secrets and local `.env.local` (never `NEXT_PUBLIC_`).

## 2. Studio (local & deploy)

```bash
cd sanity
npm install
npm run dev          # http://localhost:3333
npm run deploy       # sanity deploy → *.sanity.studio
```

Editors use Sanity login (not site credentials). Studio is **not** shipped in `out/`.

### Editorial workflow

- **Draft** → edit freely; not on the public site.
- **Publish** / **Unpublish** / **History → restore** — native Sanity.
- **Schedule** — Scheduled Drafts on the publish dialog (when plan allows).
- **Featured** — only one published post may be `featured` (Studio validation).
- First launch: create starter drafts from [`docs/BLOG_STARTER_DRAFTS.md`](BLOG_STARTER_DRAFTS.md); **do not publish** until stakeholder approval.

## 3. Environment variables

| Variable | Where | Purpose |
|----------|--------|---------|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | CI, local, Studio | Public project id |
| `NEXT_PUBLIC_SANITY_DATASET` | CI, local, Studio | Usually `production` |
| `SANITY_API_READ_TOKEN` | GitHub Secrets, `.env.local` | Build-time published fetch |
| `BLOG_SEARCH_BODY` | CI optional | `true` to include compressed body in search index |
| `SANITY_WEBHOOK_SECRET` | **Cloudflare Worker secrets only** | Verify Sanity webhook HMAC |
| `GITHUB_DISPATCH_TOKEN` | **Cloudflare Worker secrets only** | Fine-grained PAT, **Contents: write**, single repo |
| `GITHUB_REPO` | Worker secrets | `owner/repo` |

GitHub Actions does **not** store the webhook secret or dispatch PAT.

## 4. Cloudflare Worker (`workers/blog-relay`)

### Deploy

```bash
cd workers/blog-relay
npm install
npx wrangler secret put SANITY_WEBHOOK_SECRET
npx wrangler secret put GITHUB_DISPATCH_TOKEN
npx wrangler secret put GITHUB_REPO
npx wrangler deploy
```

### Routes

| Method | Path | Behavior |
|--------|------|----------|
| `POST` | `/sanity` | Verify Sanity signature → `repository_dispatch` `sanity_content_changed` |
| `GET` | `/cron` | Cron trigger → `repository_dispatch` `scheduled_rebuild` |

Invalid Sanity signature → **401**, no GitHub call.

### Cron (backup rebuild)

In `wrangler.toml`, cron e.g. `*/15 * * * *` hits `/cron` so missed webhooks still rebuild within ~15 minutes.

## 5. Sanity webhook

1. Sanity → API → Webhooks → Create.
2. URL: `https://<your-worker>.workers.dev/sanity`
3. Dataset: `production`
4. Trigger on: Create / Update / Delete
5. Filter: `_type == "post"` (optional: include `author`, `category`)
6. Include drafts: **No** for publish-only, or **Yes** if you need draft edits to trigger preview builds (production uses published perspective only)
7. Secret: same as Worker `SANITY_WEBHOOK_SECRET`
8. **Scheduled Drafts:** when a scheduled draft publishes, Sanity fires the webhook → Worker → fresh Actions build.

Test with “Send test request” and confirm GitHub Actions runs.

## 6. GitHub Actions

Workflow: [`.github/workflows/pages.yml`](../.github/workflows/pages.yml)

Triggers: `push` to default branch, `repository_dispatch` (`sanity_content_changed`, `scheduled_rebuild`), `workflow_dispatch`.

- Build: `npm run build` (runs `blog:index` then `next build`)
- Deploy: GitHub Pages artifact **only if build succeeds**
- Failed build leaves the previous site live

## 7. Public URLs

- Listing: `https://bientechnologies.com/blog/`
- Article: `https://bientechnologies.com/blog/{slug}/`

## 8. Static export note

When zero posts are published, the build still emits a placeholder path `/blog/__no_posts__/` (404) because Next.js `output: export` requires at least one `generateStaticParams` entry for dynamic routes. It disappears once real slugs exist in `blog-search-index.json`.

## 9. Troubleshooting

| Issue | Check |
|-------|--------|
| Empty blog after publish | CI secrets; `useCdn: false`; webhook → Actions log |
| Webhook 401 | Secret mismatch Worker ↔ Sanity |
| Dispatch fails | PAT **Contents: write**, repo scope, `GITHUB_REPO` |
| Stale content | CDN disabled at build; trigger manual `workflow_dispatch` |
| Scheduled post not live | Scheduled Drafts plan; webhook after publish; cron backup |