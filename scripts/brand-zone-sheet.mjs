#!/usr/bin/env node
/**
 * brand-zone-sheet.mjs — one picture of the brand-frame zone across the whole reel, to check before review.
 *
 * WHY: the brand frame (reels/_brand: SG lockup top-left, section tag top-right) must never be touched or covered
 * by the reel's own content: a head breaking out of a frame, a headline, a sticker. In the Morocco reel (11 Dec 2026)
 * Yassine's head touched the "Scout Gamer" pill and Bouaddi's hair came within pixels of it; the owner made it a rule.
 * A layout lint sees text on text, not a drawing's hair on a label, so this sheet is what the reviewer looks at, and
 * REVIEW.md records the result on a "Brand zone clear:" line, which kit-check requires.
 *
 *   node scripts/brand-zone-sheet.mjs <reel.mp4> [out.png]
 *
 * Crops the reserved strip (9:16: y 90-250, the pills sit at 130-184 with a clear margin; 16:9: y 30-150) every
 * 0.2 s (often enough to catch a 0.3 s entrance passing through) and tiles the strips four per row, left to right (strip i = i x 0.2 s), so anything entering the zone shows
 * at a glance. (This ffmpeg build has no drawtext, so the times are positional.)
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const [file, outArg] = process.argv.slice(2);
if (!file || !fs.existsSync(file)) { console.error("Usage: node scripts/brand-zone-sheet.mjs <reel.mp4> [out.png]"); process.exit(1); }
const probe = execFileSync("ffprobe", ["-v", "error", "-select_streams", "v", "-show_entries", "stream=width,height:format=duration", "-of", "json", file], { encoding: "utf8" });
const j = JSON.parse(probe), w = j.streams[0].width, h = j.streams[0].height, dur = parseFloat(j.format.duration);
const [y0, hh] = h > w ? [90, 160] : [30, 120];
const out = outArg || file.replace(/\.mp4$/, "-brand-zone.png");
const step = 0.2, n = Math.floor(dur / step);
const vf = `fps=1/${step},crop=${w}:${hh}:0:${y0},scale=${Math.round(w / 3)}:-1,tile=4x${Math.ceil(n / 4)}`;
execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-i", file, "-vf", vf, "-frames:v", "1", out]);
console.log(`brand zone sheet: ${out} (${n} strips, every ${step} s; read left to right, strip i = i x ${step} s). Nothing may touch either pill.`);
