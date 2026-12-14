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
2. `docs/SOCIAL-STRATEGY.md` §8 (visual identity), §10.3–10.5 (CTA by stage, where the link sits, CTA language: specific and concrete, never a formula) and §10.6c (UTM scheme). §10.5 was missing from this list until 14 Dec 2026, which is why three reels shipped with an address and no reason to go.
3. `docs/CONTENT-STRATEGY-V2.md` §5.3 (AI images of real players) and the memory notes on reels
   (format, loop craft, AI player images, video reply lines, UTM, read-standards-first).

## 0b. Discuss the piece with the owner first

Every reel gets its own visual world, derived from that article's own dynamics, and every piece is discussed
on its own content before anything is built (owner, 8 Dec 2026). Bring a short note: the article's dynamic in
one line, what the reel should make the viewer feel or ask, 2–3 candidate worlds that dramatise exactly that
dynamic (each must fail the test "would it fit another piece just as well?"), and the facts the reel would
carry. Build only after the owner has picked or reshaped one.

## 0c. Write BRIEF.md and get the owner's OK (a render is blocked without it)

`scripts/reel-gate.mjs` (PreToolUse hook on Bash) refuses any HyperFrames render until `reels/<dir>/BRIEF.md`
has these lines, and kit-check checks them again at packaging:

```
Claim: <the article's own thesis, quoted from its lead/callout/verdict — the reel carries it, it does not invent a new angle; never a game-card number>
Frame 0: <the hook text on the first frame: the claim, not a bare number>
Seam hit: <what lands as the loop closes: a stamp/drop/flip, never a fade or a trailing line>
World: <the device derived from the article's dynamic>
Voice: Brian (nPczCjzI2devNBz1zQrb)      # the brand voice; "none" for a music-only reel; any other voice is the owner's call
Motion floor: <what this reel does at least as well as the previous one: custom device, cutouts on depth layers, beat-locked hits>
Left for the site: <what the reel deliberately withholds: the full ranking, the other names, the minutes. A reel that tells the whole article gives no reason to click (the Wonderkids reel was never posted for this)>
CTA: <ownership ("we counted…", "Scout Gamer analysis") + promise ("the full analysis: …") + the question the reel leaves open, taken from "Left for the site" (e.g. "Which league is the most skewed?"), shown on the closing card with LINK IN BIO (X cut: LINK BELOW) and scoutgamer.com; the running line carries it too; the caption asks the viewer something they can answer in a comment>
Approved by owner: YYYY-MM-DD            # only the owner's OK in chat counts; never write it yourself ahead of that
```

Constants that came out of the rejected Cissè reel (9 Dec 2026): a claim on frame 0 and a payoff hit at the seam;
Brian's voice; no on-screen "AI-generated" band (disclosure = the platform AI label + the caption and first reply);
the previous reel's motion design is the floor, not an option; something changes every 2 s (kit-check measures it).

## 1. Facts

Every name, number and club comes from the published article (read it from the database or the live page)
and is dated. A "Valid until" block lists the games that would make a line stale.

## 2. Picture and sound (HyperFrames + ElevenLabs)

- Perfect loop is required: the last frame is the first frame, the music loops on a bar line, the voice hands its last line into its first; kit-check measures it.
- Vertical 9:16 full-bleed plates (extend 16:9 art to 9:16; never letterbox), text inside the safe zone
  (y 288–1248, x 120–888), perfect loop when the piece allows, music as the clock, effects on visible actions.
- Brand: Space Grotesk (display), Inter Tight (body), IBM Plex Mono (labels).
- **The brand frame is not optional and not hand-built.** Install it first: `node scripts/reel-brand.mjs reels/<dir> --tag "SCOUT LIST"`
  (the article's site section, as the static cards name it: SCOUT LIST, PLAYER RADAR, TACTICS LAB, TRANSFERS, ARENA) and mount the host it prints for the whole film. It is
  the Remotion template's frame (SG badge + "Scout Gamer" top-left, the section top-right) at the old safe positions, from one
  canonical file in `reels/_brand/`; the X cut mounts `brand-frame-wide.html`. kit-check refuses a reel without an exact copy.
  It was lost when the reels moved to HyperFrames (6 Dec) and nobody noticed for three reels.
  Its look is fixed (owner, 13 Dec): the static social cards' header, exactly (app/api/social-card/route.tsx): the colour
  stripe across the top edge, the SG keycap with the site wordmark "Scout Gamer" over "FOOTBALL × GAME CULTURE", and the
  section as an amber outlined pill. The reference is the static cards, not the old Remotion reels (two wrong versions on
  11 and 13 Dec came from copying the reels). Bright pictures stay legible through the frame's own soft top fade.
- **The brand frame's clear zone belongs to the frame** (9:16: y 90–250; 16:9: y 30–150; full width). No headline, sticker,
  stat, and no head or hair breaking out of a picture may enter it, not even in passing during an entrance: entrances come from
  below or the side, never down through the top. Before review run `node scripts/brand-zone-sheet.mjs <file.mp4>` on the
  Instagram and the X file, look at every strip, and write `Brand zone clear: yes YYYY-MM-DD` in REVIEW.md (kit-check requires it;
  owner rule, 11 Dec 2026).
- **Every reel ends on a call to action (owner, 13 Dec 2026).** The viewer must know what to do and why: the closing card
  (at least 2 s) asks the question from the brief's `CTA:` line, then **LINK IN BIO** (X cut: **LINK BELOW**) and the address; the
  running line repeats the question. An address alone is not a CTA: the first Born in January cut showed scoutgamer.com for 1.5 s
  and gave nobody a reason to go. kit-check refuses a brief (approved from 13 Dec) without `CTA:` or a reel that never shows LINK IN BIO.
  **The CTA opens a loop, it does not list topics (owner, 14 Dec 2026, Born in January):** a card that lists what the
  article covers ("which league, whether it fades, why England") gives no reason to click, and a reel that already answers
  one of those items breaks its own promise. "Left for the site:" names the article's strongest twist by name (the finding
  the viewer would ask about next: Born in January's underdog study), and the closing card and the last voice line tease
  it as an unanswered question. Ownership is shown as the scope of the work (leagues, players, tournaments, sources),
  because "we counted" alone did not read as a study.
  **The CTA claims and promises (owner, 14 Dec 2026):** it says the finding is ours ("We counted 5,057 players", "Scout Gamer
  analysis") and names what the site has beyond the reel ("The full analysis: which league…, whether…, why…"). A voiced reel's
  last line hands over by name ("The full analysis is on Scout Gamer."). kit-check checks all three in BRIEF.md.
- The closing card names the article (its title), dates it (FIGURES AS OF …) and shows **scoutgamer.com**; a running line
  with the address (an LED board, a ticker) is the default for list pieces. kit-check refuses a reel that never shows the address.
- Loudness -16..-14 LUFS target (gate allows -21..-12).
- Two renders: Instagram 1080×1920 and X 1920×1080 (recomposed, not cropped).

## 2b. The owner watches it before it is packaged

Send the rendered reel from `reels/<dir>/out/` together with the previous reel, and say what this one does
better. Nothing goes into `video/out/ready-to-post/` until the owner says OK; then write `reels/<dir>/REVIEW.md`
with `Owner OK: YYYY-MM-DD` and what he asked to change. kit-check refuses a kit without it.

## 3. Package (exact names)

In `video/out/ready-to-post/to-post/<name>/` (one folder per post; `README.md` there explains `to-post/ on-hold/ posted/ archive/`):
`scoutgamer-<name>-instagram.mp4`, `scoutgamer-<name>-instagram-cover.png` (1080×1920),
`scoutgamer-<name>-x.mp4`, `scoutgamer-<name>-x-cover.png` (1920×1080), and a new `## ` section in POSTS.md with:
- a line `Project: reels/<dir>` (kit-check finds the brief, review and source through it)
- `### Instagram Reel (5 hashtags)` — code block, exactly 5 hashtags, AI label line
- `### X — main post` — ≤280 weighted chars, ≤2 hashtags, **no link**
- `### X — our first reply` — the article link, `?utm_source=x&utm_medium=social&utm_campaign=<leg>&utm_content=<slug>`
- `### Instagram story` — link sticker with `utm_source=instagram`
- `### X — reply lines` — three code blocks A/B/C, no link, no @, no #, with when to use each
- `### Valid until` — the games/dates that make the copy stale
Platforms: Instagram and X only. Never @mention a player or club.

Then `node scripts/kit-posts.mjs` writes the folder's `posts.md` from POSTS.md (the owner posts from that file). After the
owner posts, move the folder to `posted/`, mark its POSTS.md section POSTED with the date, and run kit-posts again.

## 4. Gate

```bash
node scripts/kit-check.mjs <name>
```

It must print `✓`. Then send the files.
