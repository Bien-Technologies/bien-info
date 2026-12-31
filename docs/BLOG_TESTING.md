# Blog system — testing checklist (Phase 4)

Run after Sanity project is connected and Worker is deployed.

| # | Test | Pass criteria |
|---|------|----------------|
| 1 | `npm run build` locally | Succeeds; `public/blog-search-index.json` updated |
| 2 | `/blog/` | Listing, search, categories, load more |
| 3 | Published article | `/blog/{slug}/` renders; refresh works on GH Pages |
| 4 | Draft | Not in index, sitemap, or static paths |
| 5 | Unpublish | Slug 404 after rebuild |
| 6 | Webhook | Valid Sanity signature → Actions run; invalid → 401 |
| 7 | Failed build | Prior Pages deployment unchanged |
| 8 | Scheduled Drafts | Per plan gate in `BLOG_CMS.md` |
| 9 | Regression | Home, products, nav (except Blog link) unchanged |

**Local verification (no Sanity):** `npm run build` completes with empty blog; `/blog/` shows empty states.

**CI:** Set `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `SANITY_API_READ_TOKEN` in GitHub Secrets.