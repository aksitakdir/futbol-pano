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
 *   files     video/out/ready-to-post/<status>/<kit>/scoutgamer-<kit>-instagram.mp4 1080x1920 (status = to-post,
 *             on-hold, posted, archive; see its README.md), a perfect loop (first frame
 *             = last frame, SSIM >= 0.97, unless POSTS.md says "No loop: <reason>") · -x.mp4 1920x1080 ·
 *             both covers (PNG/JPG, same sizes) · audio on both · loudness -16..-12 LUFS · <= 90 s
 *   POSTS.md  a section naming the kit's files, with: Instagram block (exactly 5 hashtags),
 *             "X — main post" (<= 280 weighted chars, <= 2 hashtags, NO link), "X — our first reply"
 *             (scoutgamer.com link with utm_source=x&utm_medium=social&utm_campaign&utm_content),
 *             three reply lines A/B/C (no link, no @, no #), a "Valid until" block, the AI label line;
 *             every scoutgamer.com link UTM-tagged; no @mentions; Instagram and X only
 *   project   the POSTS.md section names its source ("Project: reels/<dir>"); in it: font families limited
 *             to the brand set; "Scout Gamer" on screen; no on-screen "AI-generated" band (disclosure is the
 *             platform label + caption); BRIEF.md with the claim, frame 0, the seam hit, the brand voice and
 *             the owner's approval date; REVIEW.md with the owner's OK on the rendered video
 *   motion    the Instagram file never sits still for 2 s or more, and does not end on a fade
 *   zone      REVIEW.md records "Brand zone clear: yes YYYY-MM-DD" from scripts/brand-zone-sheet.mjs: nothing touches the
 *             brand frame (owner rule, 11 Dec 2026)
 *   frame     the project mounts the canonical Scout Gamer brand frame (reels/_brand, scripts/reel-brand.mjs) for
 *             the whole film with a site-section tag, and "scoutgamer.com" is on screen (added 11 Dec 2026)
 *
 * Added 9 Dec 2026 after the Cissè reel: it passed every packaging rule and still had no claim, a
 * swapped voice, a trailing fade-out ending, a permanent AI band and none of the NL reel's motion.
 * The creative rules were in memory and were not followed; these make them refusals.
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const KITS = path.join(ROOT, "video/out/ready-to-post");
const POSTS = path.join(KITS, "POSTS.md");
const BRAND_FONTS = ["space grotesk", "inter tight", "ibm plex mono"];
// the brand voice: Brian (ElevenLabs premade). "none" is allowed for a music-only reel. Changing it is the owner's call.
const BRAND_VOICE = "nPczCjzI2devNBz1zQrb";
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

// perfect loop: the last frame must be the first frame (SSIM over the two stills)
function loopScore(file) {
  const dir = fs.mkdtempSync(path.join(require_tmp(), "kitloop-"));
  const a = path.join(dir, "first.png"), b = path.join(dir, "last.png");
  try {
    // compared at phone-thumbnail scale with a light blur, so codec noise on a painted
    // picture does not count; a real cut or a different end state still scores ~0.6
    execFileSync("ffmpeg", ["-v", "error", "-y", "-i", file, "-vf", "select=eq(n\\,0),scale=270:-1,gblur=sigma=1.5", "-frames:v", "1", a]);
    execFileSync("ffmpeg", ["-v", "error", "-y", "-sseof", "-0.05", "-i", file, "-vf", "scale=270:-1,gblur=sigma=1.5", "-update", "1", "-frames:v", "1", b]);
    const out = execFileSync("sh", ["-c", `ffmpeg -i "${a}" -i "${b}" -lavfi ssim -f null - 2>&1`], { encoding: "utf8" });
    const m = out.match(/All:([\d.]+)/);
    return m ? parseFloat(m[1]) : null;
  } catch { return null; } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}
function require_tmp() { return process.env.TMPDIR || "/tmp"; }
function imgSize(file) {
  const out = execFileSync("sips", ["-g", "pixelWidth", "-g", "pixelHeight", file], { encoding: "utf8" });
  return { w: +out.match(/pixelWidth: (\d+)/)[1], h: +out.match(/pixelHeight: (\d+)/)[1] };
}
const xLength = (s) => s.replace(/https?:\/\/\S+/g, "x".repeat(23)).length;
const codeBlocks = (s) => [...s.matchAll(/```[a-z]*\n([\s\S]*?)```/g)].map((m) => m[1].trim());

// any stretch of 2 s or more where the picture does not change
function frozenStretches(file) {
  try {
    const out = execFileSync("sh", ["-c", `ffmpeg -hide_banner -nostats -i "${file}" -vf "scale=270:-1,freezedetect=n=0.002:d=2" -map 0:v -f null - 2>&1`], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
    return [...out.matchAll(/freeze_start: ([\d.]+)[\s\S]*?freeze_duration: ([\d.]+)/g)].map((m) => [+m[1], +m[2]]);
  } catch { return null; }
}
// RMS of the last 0.5 s against the whole file: a fade-out or a voice tail trailing into silence
function tailDrop(file, dur) {
  const rms = (args) => {
    const out = execFileSync("sh", ["-c", `ffmpeg -hide_banner -nostats ${args} -i "${file}" -af astats=measure_overall=RMS_level:measure_perchannel=none -f null - 2>&1`], { encoding: "utf8" });
    const m = out.match(/RMS level dB:\s*(-?[\d.inf]+)/);
    return m ? parseFloat(m[1]) : null;
  };
  try {
    const all = rms(""), tail = rms(`-ss ${(dur - 0.5).toFixed(2)}`);
    return all == null || tail == null ? null : all - (Number.isFinite(tail) ? tail : -120);
  } catch { return null; }
}
const field = (t, name) => (t.match(new RegExp(`^\\**${name}\\**\\s*:\\s*(.+)$`, "im")) || [])[1]?.trim() || "";

// Kits live one folder each, by status: to-post/, on-hold/, posted/, archive/ (11 Dec 2026). A flat file in
// ready-to-post/ (the old layout) is still found.
export const KIT_STATUS = ["to-post", "on-hold", "posted", "archive"];
export function kitDir(kit) {
  for (const s of KIT_STATUS) { const d = path.join(KITS, s, kit); if (fs.existsSync(d)) return d; }
  return KITS;
}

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
  const dir = kitDir(kit);
  const f = (s) => path.join(dir, `scoutgamer-${kit}-${s}`);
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
    // reels are perfect loops unless the POSTS.md section says "No loop:" with a reason
    if (s === "instagram.mp4" && !/no loop:/i.test(sectionFor(kit) || "")) {
      const q = loopScore(file);
      if (q == null) errs.push(`${s}: could not compare the first and last frames`);
      else if (q < 0.97) errs.push(`${s}: not a perfect loop — first vs last frame SSIM ${q.toFixed(3)} (needs >= 0.97; or write "No loop: <reason>" in the POSTS.md section)`);
    }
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
  // ---- motion (Instagram file)
  const igFile = f("instagram.mp4");
  if (fs.existsSync(igFile)) {
    const p = probe(igFile);
    const fr = frozenStretches(igFile);
    if (fr == null) errs.push("instagram.mp4: could not measure motion");
    else for (const [a, d] of fr) errs.push(`instagram.mp4: the picture sits still for ${d.toFixed(1)} s from ${a.toFixed(1)} s (something must change every 2 s)`);
    const drop = tailDrop(igFile, p.dur);
    if (drop != null && drop > 10) errs.push(`instagram.mp4: the last 0.5 s is ${drop.toFixed(1)} dB below the rest: it ends on a fade or a trailing line; the seam must land on a hit`);
  }
  // ---- source project: named in the POSTS.md section, required
  const secP = sectionFor(kit) || "";
  const named = (secP.match(/^\**Project\**\s*:\s*`?(reels\/[\w.-]+)`?/im) || [])[1];
  project = project || named;
  if (!project) errs.push('POSTS.md section does not name its source project: add a line "Project: reels/<dir>"');
  if (project && !fs.existsSync(path.resolve(ROOT, project))) errs.push(`source project ${project} does not exist`);
  if (project && fs.existsSync(path.resolve(ROOT, project))) {
    const dir = path.resolve(ROOT, project);
    for (const e of briefErrors(dir)) errs.push(e);
    const rv = path.join(dir, "REVIEW.md");
    if (!fs.existsSync(rv)) errs.push(`${project}/REVIEW.md missing: the owner watches the rendered reel (next to the previous reel) before it is packaged; record "Owner OK: YYYY-MM-DD"`);
    else if (!/^\d{4}-\d{2}-\d{2}/.test(field(fs.readFileSync(rv, "utf8"), "Owner OK"))) errs.push(`${project}/REVIEW.md has no "Owner OK: YYYY-MM-DD" line (only the owner's OK in chat counts)`);
    if (fs.existsSync(rv)) {
      const bz = field(fs.readFileSync(rv, "utf8"), "Brand zone clear");
      if (!/^(yes \d{4}-\d{2}-\d{2}|accepted by owner \d{4}-\d{2}-\d{2})/i.test(bz)) errs.push(`${project}/REVIEW.md has no "Brand zone clear: yes YYYY-MM-DD" line: run node scripts/brand-zone-sheet.mjs on the Instagram file and the X file, look at every strip, and record it (nothing may touch the SG lockup or the section tag; "accepted by owner YYYY-MM-DD: <what>" only when the owner has said so)`);
    }
  }
  // ---- source project (fonts, lockup, no AI band)
  if (project && fs.existsSync(path.resolve(ROOT, project))) {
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
    for (const e of brandFrameErrors(dir)) errs.push(e);
    const band = files.filter((p) => /AI[\s-]*generated/i.test(fs.readFileSync(p, "utf8").replace(/<!--[\s\S]*?-->/g, "")));
    if (band.length) errs.push(`on-screen "AI-generated" text in ${band.map((p) => path.relative(ROOT, p)).join(", ")}: disclosure is the platform AI label + the caption, not a band in the picture`);
  }
  return errs;
}

// The house brand frame (SG lockup top-left, the site section top-right), as the Remotion template carried it.
// Lost when the reels moved to HyperFrames on 6 Dec 2026 (Netherlands, Cissè, Morocco v1-v3 shipped without it);
// restored on 11 Dec as one canonical component, reels/_brand/, installed by scripts/reel-brand.mjs.
// The static social cards' CATEGORY_LABEL (app/api/social-card/route.tsx); the reel frame matches those cards (13 Dec 2026).
const SECTIONS = ["SCOUT LIST", "PLAYER RADAR", "TACTICS LAB", "TRANSFERS", "ARENA", "WORLD CUP 2026"];
export function brandFrameErrors(dir) {
  const errs = [], rel = path.relative(ROOT, dir);
  const idx = path.join(dir, "index.html");
  if (!fs.existsSync(idx)) return [`${rel}/index.html missing`];
  const html = fs.readFileSync(idx, "utf8").replace(/<!--[\s\S]*?-->/g, "");
  const fix = `run: node scripts/reel-brand.mjs ${rel} --tag LISTS (or the article's section) and mount the host it prints`;
  for (const f of ["brand-frame.html", "brand-frame-wide.html"]) {
    const mine = path.join(dir, "compositions", f), canon = path.join(ROOT, "reels/_brand", f);
    if (!fs.existsSync(mine)) errs.push(`${rel}/compositions/${f} missing: every reel carries the Scout Gamer brand frame (${fix})`);
    else if (fs.readFileSync(mine, "utf8") !== fs.readFileSync(canon, "utf8")) errs.push(`${rel}/compositions/${f} differs from reels/_brand/${f}: change the canonical file, then re-install (${fix})`);
  }
  const host = html.match(/<div\b[^>]*data-composition-src="compositions\/brand-frame\.html"[^>]*>/);
  if (!host) errs.push(`${rel}/index.html does not mount the brand frame (${fix})`);
  else {
    const h = host[0];
    const rootDur = (html.match(/data-composition-id="main"[^>]*data-duration="([\d.]+)"/) || html.match(/id="root"[^>]*data-duration="([\d.]+)"/) || [])[1];
    if (!/data-start="0"/.test(h)) errs.push("brand frame host must start at 0 (on screen for the whole film)");
    const d = (h.match(/data-duration="([\d.]+)"/) || [])[1];
    if (!rootDur || d !== rootDur) errs.push(`brand frame host lasts ${d || "?"} s, the film ${rootDur || "?"} s: it must cover the whole film`);
    const tag = (h.match(/"tag"\s*:\s*"([^"]+)"/) || [])[1];
    if (!tag || !SECTIONS.includes(tag)) errs.push(`brand frame tag "${tag || ""}" is not a site section (${SECTIONS.join(", ")})`);
    if (/display\s*:\s*none|opacity\s*:\s*0[;"]|data-hidden/.test(h)) errs.push("brand frame host is hidden");
  }
  const visible = html.replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ");
  if (!/scoutgamer\.com/i.test(visible)) errs.push(`${rel}/index.html never shows "scoutgamer.com" on screen: the closing card (and ideally a running line) names the site`);
  return errs;
}

// BRIEF.md: agreed with the owner BEFORE building or rendering (reel-gate.mjs reads it too)
export function briefErrors(dir) {
  const errs = [], rel = path.relative(ROOT, dir), b = path.join(dir, "BRIEF.md");
  if (!fs.existsSync(b)) return [`${rel}/BRIEF.md missing: write the claim, frame 0, the seam hit and the voice, and get the owner's OK before building`];
  const t = fs.readFileSync(b, "utf8");
  for (const k of ["Claim", "Frame 0", "Seam hit", "Voice"]) if (!field(t, k)) errs.push(`${rel}/BRIEF.md has no "${k}:" line`);
  const v = field(t, "Voice");
  if (v && !v.includes(BRAND_VOICE) && !/^none\b/i.test(v)) errs.push(`${rel}/BRIEF.md: voice "${v}" is not the brand voice (Brian, ${BRAND_VOICE}); changing it is the owner's call, recorded in memory first`);
  if (/(?<!no |never a |not a )\bfade/i.test(field(t, "Seam hit"))) errs.push(`${rel}/BRIEF.md: the seam hit is a fade; the loop lands on a hit`);
  if (!/^\d{4}-\d{2}-\d{2}/.test(field(t, "Approved by owner"))) errs.push(`${rel}/BRIEF.md has no "Approved by owner: YYYY-MM-DD" line (only the owner's OK in chat counts)`);
  // CTA (owner rules, 13 and 14 Dec 2026): a reel tells the viewer what to do and why. The brief names a question the reel
  // leaves open (from "Left for the site") and the closing card shows it with "LINK IN BIO" and the address for >= 2 s.
  // Applies to briefs approved from 13 Dec 2026; the Born in January reel was the first built to it.
  const approved = (field(t, "Approved by owner").match(/^\d{4}-\d{2}-\d{2}/) || [""])[0];
  if (approved >= "2026-12-13") {
    if (!field(t, "CTA")) errs.push(`${rel}/BRIEF.md has no "CTA:" line: the question the reel leaves open for the site (from "Left for the site") + LINK IN BIO`);
    if (!field(t, "Left for the site")) errs.push(`${rel}/BRIEF.md has no "Left for the site:" line`);
    // ownership + promise (owner, 14 Dec 2026): the CTA says this is our finding and that the fuller analysis is on the site,
    // and a voiced reel names Scout Gamer in its voice-over (the line that hands the viewer over).
    const cta = field(t, "CTA");
    if (cta && !/\b(we|our|scout gamer)\b/i.test(cta)) errs.push(`${rel}/BRIEF.md: the CTA does not claim the finding as ours ("we counted…", "our analysis", "Scout Gamer analysis")`);
    if (cta && !/\b(full|whole|complete|all\b|every|analysis|ranked|ranking)/i.test(cta)) errs.push(`${rel}/BRIEF.md: the CTA does not promise what the site has beyond the reel ("the full analysis: …", "all ten, ranked")`);
    const vsec = (t.split(/^##\s*Voice-over.*$/im)[1] || "").split(/^##\s/m)[0];
    if (!/^none\b/i.test(field(t, "Voice")) && !/scout gamer/i.test(vsec)) errs.push(`${rel}/BRIEF.md: the "## Voice-over" section never says "Scout Gamer": the last line hands the viewer to the site`);
    const ix = path.join(dir, "index.html");
    if (fs.existsSync(ix)) {
      const vis = fs.readFileSync(ix, "utf8").replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ");
      if (!/link in bio/i.test(vis)) errs.push(`${rel}/index.html never shows "LINK IN BIO": the closing card carries the CTA question, LINK IN BIO and scoutgamer.com for at least 2 s`);
    }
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
      errs.push(`${path.relative(ROOT, abs)}: video kits do not go in social-out/. Put them in video/out/ready-to-post/to-post/<name>/ as scoutgamer-<name>-instagram.mp4 / -x.mp4 with a POSTS.md section, then run node scripts/kit-check.mjs <name>.`);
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

const direct = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
const argv = direct ? process.argv.slice(2) : ["--imported"];
if (argv[0] === "--imported") { /* used as a module by reel-gate.mjs */ }
else if (argv.includes("--hook")) await hook();
else if (argv[0]) {
  const pi = argv.indexOf("--project");
  const errs = checkKit(argv[0], { project: pi >= 0 ? argv[pi + 1] : null });
  if (errs.length) { console.log(`✗ ${argv[0]}: ${errs.length} problem(s)\n- ${errs.join("\n- ")}`); process.exit(1); }
  console.log(`✓ ${argv[0]}: kit passes`);
} else console.log("usage: node scripts/kit-check.mjs <kit> [--project reels/<dir>] | --hook");
