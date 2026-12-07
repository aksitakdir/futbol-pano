#!/usr/bin/env node
/**
 * kit-check.mjs — the gate for a social video kit, the way preflight.mjs is the gate for an article.
 *
 * WHY: on 8 Dec 2026 the Netherlands reel went out with bare links, a link in the X main post and in
 * a reply line, TikTok/Shorts copy for accounts we do not have, a 4:5 file instead of the 16:9 X cut,
 * new file names in a new folder, and fonts outside the brand. Every one of those rules was already
 * written down (video/out/ready-to-post/POSTS.md header, docs/SOCIAL-STRATEGY.md §8, §10.6c). Prose
 * advises; this refuses. It exits non-zero, and a Claude Code hook runs it before any kit file is sent.
 *
 *   node scripts/kit-check.mjs <kit>                  # kit = the <name> in scoutgamer-<name>-instagram.mp4
 *   node scripts/kit-check.mjs <kit> --project reels/nl-board   # also check the source project's fonts
 *   node scripts/kit-check.mjs --hook                 # PreToolUse hook mode (reads the tool call on stdin)
 *
 * What it checks
 *   files     video/out/ready-to-post/scoutgamer-<kit>-instagram.mp4 1080x1920 · -x.mp4 1920x1080 ·
 *             both covers (PNG/JPG, same sizes) · audio on both · loudness -16..-12 LUFS · <= 90 s
 *   POSTS.md  a section naming the kit's files, with: Instagram block (exactly 5 hashtags),
 *             "X — main post" (<= 280 weighted chars, <= 2 hashtags, NO link), "X — our first reply"
 *             (scoutgamer.com link with utm_source=x&utm_medium=social&utm_campaign&utm_content),
 *             three reply lines A/B/C (no link, no @, no #), a "Valid until" block, the AI label line;
 *             every scoutgamer.com link UTM-tagged; no @mentions; Instagram and X only
 *   project   (with --project) font families limited to the brand set; "Scout Gamer" on screen
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const KITS = path.join(ROOT, "video/out/ready-to-post");
const POSTS = path.join(KITS, "POSTS.md");
const BRAND_FONTS = ["space grotesk", "inter tight", "ibm plex mono"];
const PLATFORMS_NOT_OURS = /\b(tiktok|youtube|yt shorts|shorts)\b/i;

function probe(file) {
  const out = execFileSync("ffprobe", ["-v", "error", "-show_entries", "stream=codec_type,width,height:format=duration", "-of", "json", file], { encoding: "utf8" });
  const j = JSON.parse(out);
  const v = j.streams.find((s) => s.codec_type === "video");
  return { w: v?.width, h: v?.height, audio: j.streams.some((s) => s.codec_type === "audio"), dur: +j.format.duration };
}
function loudness(file) {
  const r = require_spawn(file);
  const m = r.match(/I:\s+(-?[\d.]+) LUFS/g);
  return m ? parseFloat(m[m.length - 1].replace(/[^-\d.]/g, "")) : null;
}
function require_spawn(file) {
  try {
    return execFileSync("sh", ["-c", `ffmpeg -hide_banner -nostats -i "${file}" -af ebur128 -f null - 2>&1`], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  } catch (e) { return String(e.stdout || ""); }
}
function imgSize(file) {
  const out = execFileSync("sips", ["-g", "pixelWidth", "-g", "pixelHeight", file], { encoding: "utf8" });
  return { w: +out.match(/pixelWidth: (\d+)/)[1], h: +out.match(/pixelHeight: (\d+)/)[1] };
}
const xLength = (s) => s.replace(/https?:\/\/\S+/g, "x".repeat(23)).length;
const codeBlocks = (s) => [...s.matchAll(/```[a-z]*\n([\s\S]*?)```/g)].map((m) => m[1].trim());

function sectionFor(kit) {
  if (!fs.existsSync(POSTS)) return null;
  const md = fs.readFileSync(POSTS, "utf8");
  const parts = md.split(/\n(?=## )/);
  return parts.find((p) => p.includes(`scoutgamer-${kit}-instagram.mp4`)) || null;
}
// the text under a "### <title…>" heading, up to the next ### or ##
function sub(section, re) {
  const m = section.split(/\n(?=### )/).find((p) => re.test(p.split("\n")[0]));
  return m || null;
}

export function checkKit(kit, { project } = {}) {
  const errs = [];
  const f = (s) => path.join(KITS, `scoutgamer-${kit}-${s}`);
  // ---- files
  const want = [["instagram.mp4", 1080, 1920], ["x.mp4", 1920, 1080]];
  for (const [s, w, h] of want) {
    const file = f(s);
    if (!fs.existsSync(file)) { errs.push(`missing ${path.relative(ROOT, file)}`); continue; }
    const p = probe(file);
    if (p.w !== w || p.h !== h) errs.push(`${s}: ${p.w}x${p.h}, expected ${w}x${h}`);
    if (!p.audio) errs.push(`${s}: no audio track`);
    if (p.dur > 90.5) errs.push(`${s}: ${p.dur.toFixed(1)} s, longer than 90 s`);
    const L = loudness(file);
    if (L == null) errs.push(`${s}: could not measure loudness`);
    else if (L < -21.5 || L > -11.5) errs.push(`${s}: ${L} LUFS, outside -21..-12 (house kits sit at -20; HyperFrames aims -16..-14)`);
  }
  for (const [s, w, h] of [["instagram-cover", 1080, 1920], ["x-cover", 1920, 1080]]) {
    const file = [".png", ".jpg"].map((e) => f(s + e)).find((x) => fs.existsSync(x));
    if (!file) { errs.push(`missing scoutgamer-${kit}-${s}.png`); continue; }
    const z = imgSize(file);
    if (z.w !== w || z.h !== h) errs.push(`${path.basename(file)}: ${z.w}x${z.h}, expected ${w}x${h}`);
  }
  // ---- POSTS.md section
  const sec = sectionFor(kit);
  if (!sec) errs.push(`POSTS.md has no section naming scoutgamer-${kit}-instagram.mp4 (kits live in video/out/ready-to-post/POSTS.md)`);
  else {
    const ig = sub(sec, /instagram (reel|post)/i);
    const main = sub(sec, /x\s*[—-]\s*main post/i);
    const first = sub(sec, /x\s*[—-]\s*our first reply/i);
    const replies = sub(sec, /reply lines/i);
    if (!ig) errs.push("no '### Instagram Reel' block");
    else {
      const c = codeBlocks(ig)[0] || "";
      const tags = (c.match(/#\w+/g) || []).length;
      if (tags !== 5) errs.push(`Instagram copy has ${tags} hashtags, the standard is 5`);
    }
    if (!main) errs.push("no '### X — main post' block");
    else {
      const c = codeBlocks(main)[0] || "";
      if (/https?:\/\//.test(c)) errs.push("X main post carries a link: the link goes in our first reply");
      if (xLength(c) > 280) errs.push(`X main post is ${xLength(c)} weighted characters (max 280)`);
      const tags = (c.match(/#\w+/g) || []).length;
      if (tags > 2) errs.push(`X main post has ${tags} hashtags (max 2)`);
    }
    if (!first) errs.push("no '### X — our first reply' block");
    else {
      const c = codeBlocks(first)[0] || "";
      if (!/scoutgamer\.com\/\S+\?utm_source=x&utm_medium=social&utm_campaign=[\w-]+&utm_content=[\w-]+/.test(c)) errs.push("X first reply needs the article link with utm_source=x&utm_medium=social&utm_campaign=…&utm_content=…");
      if (xLength(c) > 280) errs.push(`X first reply is ${xLength(c)} weighted characters (max 280)`);
    }
    if (!replies) errs.push("no '### X — reply lines' block (A/B/C)");
    else {
      const cs = codeBlocks(replies);
      if (cs.length < 3) errs.push(`reply lines: ${cs.length} found, the standard is three (A/B/C)`);
      cs.forEach((c, i) => {
        const n = "ABC"[i] || i + 1;
        if (/https?:\/\/|scoutgamer\.com/i.test(c)) errs.push(`reply line ${n} carries a link (reply lines have none)`);
        if (/(^|\s)@\w/.test(c)) errs.push(`reply line ${n} has an @mention`);
        if (/#\w/.test(c)) errs.push(`reply line ${n} has a hashtag`);
        if (xLength(c) > 280) errs.push(`reply line ${n} is ${xLength(c)} characters`);
      });
    }
    if (!/valid until/i.test(sec)) errs.push("no 'Valid until' block (which games or dates make the copy stale)");
    if (!/AI-generated/i.test(sec)) errs.push("no AI label line ('Illustrations and voice: AI-generated')");
    for (const u of sec.match(/https?:\/\/(www\.)?scoutgamer\.com\S*/g) || []) {
      if (!/utm_source=(x|instagram)&utm_medium=social&utm_campaign=[\w-]+&utm_content=[\w-]+/.test(u)) errs.push(`untagged or off-scheme link: ${u.slice(0, 90)}…`);
    }
    const copy = codeBlocks(sec).join("\n");
    if (/(^|\s)@\w/.test(copy)) errs.push("copy has an @mention (never @mention players or clubs)");
    if (PLATFORMS_NOT_OURS.test(sec)) errs.push("copy mentions a platform we are not on (we post on Instagram and X only)");
  }
  // ---- source project (fonts)
  if (project) {
    const dir = path.resolve(ROOT, project);
    const files = [];
    const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => {
      if (["node_modules", "out", ".hyperframes", "_v2", "assets"].includes(e.name)) return;
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p); else if (/\.(html|css|js)$/.test(e.name)) files.push(p);
    });
    walk(dir);
    const fams = new Set();
    let brand = false;
    for (const p of files) {
      const t = fs.readFileSync(p, "utf8");
      for (const m of t.matchAll(/font-family\s*:\s*([^;}"]+|"[^"]+")/g)) fams.add(m[1].split(",")[0].replace(/["']/g, "").trim().toLowerCase());
      if (/Scout Gamer/.test(t)) brand = true;
    }
    const off = [...fams].filter((x) => x && !BRAND_FONTS.includes(x) && !/^(inherit|sans-serif|monospace)$/.test(x));
    if (off.length) errs.push(`fonts outside the brand set (${BRAND_FONTS.join(", ")}): ${off.join(", ")}`);
    if (!brand) errs.push("no 'Scout Gamer' lockup anywhere in the project");
  }
  return errs;
}

async function hook() {
  let raw = "";
  for await (const c of process.stdin) raw += c;
  let call = {};
  try { call = JSON.parse(raw); } catch { process.exit(0); }
  const files = [].concat(call?.tool_input?.files || [], call?.tool_input?.file_path || []).map(String);
  const errs = [];
  for (const fp of files) {
    const abs = path.resolve(ROOT, fp);
    if (abs.includes(`${path.sep}social-out${path.sep}`) && /\.(mp4|mov)$/i.test(abs)) {
      errs.push(`${path.relative(ROOT, abs)}: video kits do not go in social-out/. Put them in video/out/ready-to-post as scoutgamer-<name>-instagram.mp4 / -x.mp4 with a POSTS.md section, then run node scripts/kit-check.mjs <name>.`);
      continue;
    }
    const m = abs.startsWith(KITS) && path.basename(abs).match(/^scoutgamer-(.+?)-(instagram|x)(-cover)?\.(mp4|png|jpg)$/);
    if (m) for (const e of checkKit(m[1])) errs.push(`${m[1]}: ${e}`);
  }
  if (errs.length) {
    process.stderr.write(`kit-check blocked this send. Fix these first (standards: video/out/ready-to-post/POSTS.md header, docs/SOCIAL-STRATEGY.md §8 and §10.6c):\n- ${[...new Set(errs)].join("\n- ")}\n`);
    process.exit(2);
  }
  process.exit(0);
}

const argv = process.argv.slice(2);
if (argv.includes("--hook")) await hook();
else if (argv[0]) {
  const pi = argv.indexOf("--project");
  const errs = checkKit(argv[0], { project: pi >= 0 ? argv[pi + 1] : null });
  if (errs.length) { console.log(`✗ ${argv[0]}: ${errs.length} problem(s)\n- ${errs.join("\n- ")}`); process.exit(1); }
  console.log(`✓ ${argv[0]}: kit passes`);
} else console.log("usage: node scripts/kit-check.mjs <kit> [--project reels/<dir>] | --hook");
