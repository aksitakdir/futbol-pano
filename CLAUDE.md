# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Project

**futbol-pano** (a.k.a. Scout Gamer, scoutgamer.com) — an English-only football content
site for a global audience, with no geographic or league bias. Core focus: young-talent
scouting, rising footballers, and game culture. Content includes editorial articles, player
scouting lists, transfer analysis, tournament/arena brackets, and tactical deep-dives, plus an
admin CMS with AI-assisted content generation. The World Cup 2026 section closed on 2026-11-26:
its addresses answer 308 (`next.config.ts`) or 410 (`proxy.ts`); its data
(`lib/wc-2026-teams|results|schedule.ts`, `lib/wc-squad-*.ts`, `wc_squad_players`) is kept as
source data.

## Stack

- **Next.js 16** (App Router) + **React 19**, **TypeScript** (strict).
- **Styling:** Tailwind CSS v4 **and** CSS Modules (`*.module.css`) are both used — match
  the convention of the file/folder you're editing.
- **Data:** Supabase (Postgres), accessed via the anon client (subject to RLS).
- **AI:** the admin routes call the Anthropic Messages API directly with `fetch` (no SDK;
  it was unused and removed 2026-09-26). New content is written with the `scout-editor`
  skill instead, at no API cost.
- **Editor:** TipTap + a custom block editor under `app/admin`.
- **Animation:** framer-motion, lenis (smooth scroll).
- **Deploy:** Vercel.

## Commands

```bash
npm run dev      # local dev server (http://localhost:3000)
npm run build    # production build
npm run start    # serve production build
npm run lint     # eslint
```

No test suite is configured. Verify changes with `npm run build` and/or the dev server.
Data/maintenance scripts live in `scripts/` (mostly `.mjs`, run with `node`); SQL lives in
`supabase/migrations/`.

```bash
node scripts/seo-check.mjs                      # raw-HTML SEO guard (production)
node scripts/seo-check.mjs http://localhost:3001 # ...or against `next build && next start -p 3001`
bash scripts/deploy.sh "message"                # build → check → push → wait for Vercel → check live
```

## SEO: verify the raw HTML, not the browser

This is an SEO-driven site, so **a page "working in the browser" is not verification.** A
browser runs the JavaScript that Googlebot's first pass does not.

In July 2026 every category page (`/radar`, `/lists`, `/tactics-lab`, and the hubs) rendered its
article list inside a client component that fetched from Supabase in a `useEffect`. The pages
returned 200, sat in the sitemap, had no `noindex`, self-referencing canonicals, and looked
perfect in a browser — but the served HTML contained **zero links to any article**. Six articles
had no internal links at all and sat at 0 impressions for weeks.

Rules that follow from it:

- **Anything a search engine must see has to be server-rendered.** Article links, titles,
  headings and copy belong in the HTML, not only in a client fetch. `ArticleIndexLinks`
  (`app/components/article-index-links.tsx`) is the server-rendered crawl path for category
  pages — keep it wired into every category/hub, and reuse it for new sections.
- **Verify with `curl`, not just the preview browser.** After changing any listing, hub, or
  routing code, run `node scripts/seo-check.mjs` (it fetches as Googlebot and asserts article
  links exist without JS). It exits non-zero, so it can gate a deploy.
- **Never verify against `next dev`.** Dev streams Suspense content that production bails out
  of: in October 2026 /lists, /radar and /articles had no `<main>` and no `<h1>` in production
  while dev showed both. Use production or `next build && next start`.
- **seo-check counts page-body links and footer links separately** and takes the article set
  from the sitemap. Its `ROUTES` table is the floor; a change that moves a route's links into
  the body raises that route's `body` number and switches on its `require` flags in the same
  commit (plan: docs/TODO.md). `--record` prints the current counts.
- **Tell Google when a live page really changed.** `contents.content_updated_at` feeds
  `article:modified_time`, JSON-LD `dateModified`, the sitemap `<lastmod>` and the visible
  "Updated" date (`lib/article-dates.ts`). It is set explicitly — `--significant` on
  `patch-article-text.mjs`/`scout-publish.mjs --update`, or the admin "Significant update"
  box — never by trigger (page views update the row). seo-check fails when the surfaces disagree.
- Client-side rendering is fine for interactivity layered *on top of* server-rendered content.

## Social video kits: the gate

Reels and post kits follow the house standard in `video/out/ready-to-post/POSTS.md` (header + latest section; kits sit one
folder each under `to-post/`, `on-hold/`, `posted/`, `archive/`, with a `posts.md` from `scripts/kit-posts.mjs`),
`docs/SOCIAL-STRATEGY.md` §8 (visual identity) and §10.6c (UTM). Use the `social-kit` skill. Every kit ends with
`node scripts/kit-check.mjs <name>`, which exits non-zero on: missing Instagram 9:16 / X 16:9
files or covers, an Instagram reel that is not a perfect loop (first vs last frame, unless POSTS.md says "No loop: <reason>"), a picture that sits still for 2 s, an ending that fades out, loudness outside -21..-12 LUFS, a link in the X main post or in a reply line, an untagged
scoutgamer.com link, a hashtag count off the standard, no Valid-until or AI label, copy for platforms we are not on
(Instagram and X only), fonts outside Space Grotesk / Inter Tight / IBM Plex Mono, an on-screen "AI-generated" band,
and a reel without the canonical brand frame (`reels/_brand/`, installed by `scripts/reel-brand.mjs`, on screen for the whole film) or without "scoutgamer.com" on screen, a REVIEW.md without `Brand zone clear: yes <date>` (nothing may touch the frame; `scripts/brand-zone-sheet.mjs`), a source project (`Project: reels/<dir>` in the POSTS.md section) without `BRIEF.md` (claim, frame 0, seam hit,
the brand voice Brian, the owner's approval date) or `REVIEW.md` (the owner's OK on the render). PreToolUse hooks in
`.claude/settings.json` run it before any kit file is sent, block video files from `social-out/`, and
(`scripts/reel-gate.mjs`) refuse a HyperFrames render until the brief is approved.
Added 2026-12-08 after the Netherlands reel shipped breaking most of these rules; the creative half (brief, voice,
motion, review) on 2026-12-09 after the Cissè reel passed every packaging rule and was still empty.
The brand frame on 2026-12-11: the move to HyperFrames had silently dropped the Remotion template's site name and
section label from three reels in a row.

## Layout

- `app/` — App Router; each top-level folder is a site section:
  - `admin/` — CMS: article editor (block + HTML), cover story, hubs.
  - `api/` — route handlers, incl. `admin/*`, `cron/*` (`transfer-wire`, `hub-sync`),
    `transfer-hub`, `transfer-wire`, `cover-stories`, `revalidate`, `preview`, `social-card`,
    `popular`, `view`, and the admin AI routes (`generate-content`, `content-check`,
    `enrich-content`, `suggest-titles`).
  - `arena/` (brackets), `oyuncular/` (players), `radar/`, `tactics-lab/`, `transfers/`,
    `turnuva/` (tournament), `lists/`, `articles/`.
  - `components/` — shared UI (Header, Footer, HeroSlider, EditorialArticle, …).
- `lib/` — domain logic (transfers, hub system, cover story, article metadata, Supabase
  client, and the frozen World Cup 2026 teams/schedule/results/squads data, kept as source
  data: scripts/talent-vs-trust.mjs reads the team list, and the results are the planned
  source for a Tactics Lab piece). Most business logic lives here, not in pages.
- `scripts/` — one-off and periodic data scripts + SQL helpers.
- `supabase/migrations/` — schema & seed SQL.
- `proxy.ts` — the Next 16 proxy (middleware), scoped by its matcher: guards `/admin` (see
  Auth) and answers 410 Gone for the retired World Cup 2026 paths. `next.config.ts` redirects
  run before it.

## Conventions

- Import alias: `@/*` maps to the repo root (e.g. `@/lib/supabase`).
- Keep new business logic in `lib/`; pages/components stay thin.
- Supabase access: import `supabase` (or `createClient()`) from `lib/supabase.ts`. This is
  the anon client and is subject to RLS; there is no service-role/admin client.
- The site is **English-only**. All public content, UI copy, DB values, identifiers, slugs,
  and stored values must be in English — no exceptions. The `title` and `title_en` columns
  in `contents` are kept in sync (both English).
- Content is **league/geography-neutral**: no league, country, or region is prioritized.
  The site serves a global audience and must not skew toward any specific football market.

## Auth (admin)

`/admin/*` is protected in `proxy.ts` via `ADMIN_PASSWORD`: a `sg_admin` session cookie or
HTTP Basic Auth (user `scout`). If `ADMIN_PASSWORD` is unset, admin returns 503.

## Environment

Copy `.env.example` to `.env.local`. Keys:

- `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` — public Supabase.
- `ANTHROPIC_API_KEY` — admin AI content features (the app's own AI, unrelated to the
  Claude Code agent's billing).
- `CRON_SECRET` — protects the cron routes.
- `YOUTUBE_API_KEY`, `FOOTBALL_DATA_API_KEY` (football-data.org, free tier; attribution required),
  `HIGHLIGHTLY_API_KEY` (Highlightly, the main player-data source; see scripts/highlightly.mjs) — external data
  sources. API-Football (`FOOTBALL_API_KEY`) was dropped on 26 Nov 2026; its code paths skip when the key is unset.
- `ADMIN_PASSWORD` — required to enable the `/admin` area (see Auth).

## Deploy / cron

Vercel. `vercel.json` defines one cron: `/api/cron/transfer-wire` — daily, 06:00 UTC. The
weekly `/api/cron` AI-content route still exists but is not scheduled (disabled to cut API cost).
