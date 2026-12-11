#!/usr/bin/env node
/**
 * kit-posts.mjs — regenerate each kit folder's posts.md from the master POSTS.md.
 *
 * video/out/ready-to-post/ keeps one folder per post, by status (to-post/, on-hold/, posted/, archive/; README.md).
 * POSTS.md stays the master copy that kit-check reads; posts.md in a kit folder is the copy the owner opens when he
 * posts. Run this after any edit to POSTS.md so the two never drift. The status lines at the top of each posts.md
 * (everything before the first "## ") are kept.
 *
 *   node scripts/kit-posts.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const KITS = path.join(ROOT, "video/out/ready-to-post");
const secs = fs.readFileSync(path.join(KITS, "POSTS.md"), "utf8").split(/\n(?=## )/).slice(1);
let n = 0;
for (const status of ["to-post", "on-hold", "posted", "archive"]) {
  const sd = path.join(KITS, status);
  if (!fs.existsSync(sd)) continue;
  for (const kit of fs.readdirSync(sd)) {
    const pm = path.join(sd, kit, "posts.md");
    if (!fs.statSync(path.join(sd, kit)).isDirectory()) continue;
    const old = fs.existsSync(pm) ? fs.readFileSync(pm, "utf8") : `<!-- Generated from ../../POSTS.md. Edit POSTS.md, not this file. -->\n# ${kit}\n\nStatus: **${status}**\n\n`;
    const top = old.split(/\n(?=## )/)[0].replace(/Status: \*\*[\w-]+\*\*/, `Status: **${status}**`);
    const mine = secs.filter((s) => s.includes(`scoutgamer-${kit}-`) || (kit === "varela-card-vs-pitch" && /^## Gustavo Varela/.test(s)));
    fs.writeFileSync(pm, top.trimEnd() + "\n\n" + (mine.length ? mine.map((s) => s.trim()).join("\n\n---\n\n") : "_No section in POSTS.md._") + "\n");
    n++;
  }
}
console.log(`regenerated ${n} posts.md file(s) from POSTS.md`);
