# Bien Technologies website

The marketing website for Bien Technologies and its products: **Bien Skilluna** (workforce learning and verified skills), **BienElevate** (AI voice roleplay) and **Bien Vitalis** (uptime monitoring).

Built with [Next.js 15](https://nextjs.org/) (App Router), React 19 and TypeScript, and exported as a fully static site.

## Requirements

- Node.js 18.18 or newer (20+ recommended)
- npm

## Getting started

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build the static site into `out/` |
| `npm run typecheck` | Check TypeScript types |

## Project structure

```
src/
  app/           Pages (one folder per route) and globals.css
  components/    React components
  data/
    site.ts      Company details and home page content
    solutions.ts Industry solution content
public/
  art/           Page artwork
  brand/         Logos
  og/            Social share images
  _redirects     Redirect rules for Netlify / Cloudflare Pages
nginx-redirects.conf   The same redirects for Nginx
```

## Pages

| Route | Page |
|---|---|
| `/` | Home |
| `/skilluna/` | Bien Skilluna |
| `/vitalis/` | Bien Vitalis |
| `/platform/` | Shared platform |
| `/solutions/` | All industry solutions |
| `/solutions/<industry>/` | `bfsi`, `insurance`, `automobile`, `education`, `aviation`, `enterprise-teams` |
| `/responsible-ai/` | Responsible AI |
| `/company/` | About |
| `/contact/` | Contact |
| `/privacy/` | Privacy policy (draft) |
| `/accessibility/` | Accessibility statement (draft) |
| `/blog/` | Insights & Ideas blog |
| `/blog/<slug>/` | Blog article (Sanity CMS) |

## Editing content

Most text lives in `src/data/site.ts` and `src/data/solutions.ts`, so you can update copy without touching components. A new entry in `solutions.ts` gets its own page automatically. If it appears in the home page industry tour, also add an icon for it in `src/components/IndustryMomentScene.tsx`.

**Blog** content is managed in Sanity Studio — see [`docs/BLOG_CMS.md`](docs/BLOG_CMS.md). Starter draft outlines: [`docs/BLOG_STARTER_DRAFTS.md`](docs/BLOG_STARTER_DRAFTS.md).

## Animations

- `ReadinessGapBand.tsx` and `GapScene.tsx`: the "Most software ticks a box" comparison
- `IndustrySolutionsShowcase.tsx` and `IndustryMomentScene.tsx`: the self-playing industry tour

Both respect the visitor's reduced-motion setting and have a pause button.

## Deployment

Run `npm run build` and upload the contents of `out/` to any static host. Redirects are defined in `public/_redirects` (Netlify, Cloudflare Pages) and `nginx-redirects.conf` (Nginx). Keep the two files in step.

## Brand assets

The full brand kit and social media banners are too large for this repository and are not included. Everything the website needs is in `public/`.
