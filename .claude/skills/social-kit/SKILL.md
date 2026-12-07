---
name: social-kit
description: Build a Scout Gamer social video kit (reel + X cut + post copy) to the house standard. Use for any request to make, revise or package a video, reel, social post or post copy for Instagram or X. It front-loads the standards that live in the repo and ends with the kit-check gate.
---

# Scout Gamer social kit

The standards already exist in the repo. A kit that skips them gets rejected by `scripts/kit-check.mjs`,
which a PreToolUse hook runs before any kit file is sent (`.claude/settings.json`). This skill exists because
on 8 Dec 2026 a reel went out with bare links, TikTok copy, a 4:5 X file and off-brand fonts: every rule was
written down and none was read.

## 0. Read before building (every time, no exceptions)

1. `video/out/ready-to-post/POSTS.md` — the header (rules) and the latest section (the shape to copy).
2. `docs/SOCIAL-STRATEGY.md` §8 (visual identity) and §10.6c (UTM scheme).
3. `docs/CONTENT-STRATEGY-V2.md` §5.3 (AI images of real players) and the memory notes on reels
   (format, loop craft, AI player images, video reply lines, UTM, read-standards-first).

## 1. Facts

Every name, number and club comes from the published article (read it from the database or the live page)
and is dated. A "Valid until" block lists the games that would make a line stale.

## 2. Picture and sound (HyperFrames + ElevenLabs)

- Vertical 9:16 full-bleed plates (extend 16:9 art to 9:16; never letterbox), text inside the safe zone
  (y 288–1248, x 120–888), perfect loop when the piece allows, music as the clock, effects on visible actions.
- Brand: Space Grotesk (display), Inter Tight (body), IBM Plex Mono (labels); the Scout Gamer lockup on screen;
  the §8 frame (top stripe #00d4aa→#22d3ee→#FFB81C, leg label such as THE LIST / CARD VS REALITY).
- Loudness -16..-14 LUFS target (gate allows -21..-12).
- Two renders: Instagram 1080×1920 and X 1920×1080 (recomposed, not cropped).

## 3. Package (exact names)

In `video/out/ready-to-post/`:
`scoutgamer-<name>-instagram.mp4`, `scoutgamer-<name>-instagram-cover.png` (1080×1920),
`scoutgamer-<name>-x.mp4`, `scoutgamer-<name>-x-cover.png` (1920×1080), and a new `## ` section in POSTS.md with:
- `### Instagram Reel (5 hashtags)` — code block, exactly 5 hashtags, AI label line
- `### X — main post` — ≤280 weighted chars, ≤2 hashtags, **no link**
- `### X — our first reply` — the article link, `?utm_source=x&utm_medium=social&utm_campaign=<leg>&utm_content=<slug>`
- `### Instagram story` — link sticker with `utm_source=instagram`
- `### X — reply lines` — three code blocks A/B/C, no link, no @, no #, with when to use each
- `### Valid until` — the games/dates that make the copy stale
Platforms: Instagram and X only. Never @mention a player or club.

## 4. Gate

```bash
node scripts/kit-check.mjs <name> --project reels/<dir>
```

It must print `✓`. Then send the files.
