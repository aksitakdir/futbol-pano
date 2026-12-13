#!/usr/bin/env node
/**
 * reel-brand.mjs — install the Scout Gamer brand frame into a HyperFrames reel.
 *
 * WHY: the Remotion videos carried the house frame (SG lockup top-left, the site section top-right)
 * in their shared template. When the reels moved to HyperFrames on 6 Dec 2026 every reel was built
 * from scratch and the frame was dropped: the Netherlands, Cissè and Morocco reels shipped without
 * the site name or the section label until the owner noticed on 11 Dec. The frame now lives in one
 * canonical file (reels/_brand/) and kit-check refuses a reel that does not mount an exact copy.
 *
 *   node scripts/reel-brand.mjs reels/<dir> --tag "SCOUT LIST"   (SCOUT LIST | PLAYER RADAR | TACTICS LAB | TRANSFERS | ARENA)
 *
 * Copies brand-frame.html (9:16) and brand-frame-wide.html (16:9) into reels/<dir>/compositions/
 * and prints the host to paste into index.html (the X cut swaps the src to the -wide file).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const dir = args.find((a) => !a.startsWith("--"));
const tag = (args[args.indexOf("--tag") + 1] || "").toUpperCase();
if (!dir || !args.includes("--tag") || !tag) {
  console.error('Usage: node scripts/reel-brand.mjs reels/<dir> --tag "SCOUT LIST"|"PLAYER RADAR"|"TACTICS LAB"|TRANSFERS|ARENA');
  process.exit(1);
}
const dest = path.resolve(ROOT, dir, "compositions");
fs.mkdirSync(dest, { recursive: true });
for (const f of ["brand-frame.html", "brand-frame-wide.html"]) fs.copyFileSync(path.join(ROOT, "reels/_brand", f), path.join(dest, f));
console.log(`installed the brand frame in ${path.relative(ROOT, dest)}/. Host for index.html (inside #root, after the scenes):\n`);
console.log(`<div id="brand" class="clip" data-composition-id="brand" data-composition-src="compositions/brand-frame.html" data-variable-values='{"tag":"${tag}"}' data-start="0" data-duration="<root duration>" data-track-index="3" data-track-kind="graphics" style="position:absolute; inset:0; z-index:60"></div>`);
