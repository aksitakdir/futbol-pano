/**
 * Turn a published article into the data a video template renders.
 *
 *   node scripts/from-article.mjs <id|slug> [--template Rundown|Profile]   # writes data/<slug>.json
 *   node scripts/from-article.mjs <id|slug> --mode roster [--likeness]
 *
 * Every name and number on screen comes from the article's own blocks (its
 * sections_json, as published and verified), read through lib/social-extract.mjs,
 * the same reader the social cards use. Nothing is typed in by hand here, so a
 * video can never say something the article does not. The template only decides
 * order, timing and look.
 *
 * Templates: "Rundown" counts an article's ranking table down to No. 1 (by EA FC
 * rating, or by the jump between two editions), then its pull quote and its ballot;
 * "Profile" walks through an article's stat boxes, its comparison and its pull quote.
 * The template is picked from the article's blocks unless --template says otherwise.
 *
 * --mode roster: a list that is NOT a ranking by the card (its players are picked from
 * team sheets, some have no card at all) is walked in the article's own order instead of
 * counted down by the game's number: hook, the shapes the lead names, one card per player
 * (shape, club, age, his Scout Gamer Read's real-level line, the card or "no card"),
 * where the card misses, the pull quote, the FAQ's "who is the best", the end card
 * (src/Roster.tsx). The countdown would rank by the card and silently drop every row
 * without one; in rating mode those rows are now named in a warning.
 *
 * --likeness (roster only, opt-in): the article's own owner-made illustrations of the
 * named adult players, captioned "AI-generated", go into the data ("likeness"): the
 * cover for its subject (contents.player_name), and an image block inside a player's
 * section whose alt names him, for that player. Each is copied to
 * public/players/<slug>/<first-last>.jpg, and its face is boxed by macOS Vision; a box
 * marked by hand ("marked": "hand") wins and survives a rebuild. In his own scene a player
 * is then shown by his own image, face visible (src/portrait.mjs); nobody else ever is.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { extract, parseRead, strip } from "../../lib/social-extract.mjs";
import { facesIn } from "./swift.mjs";
import { headFromFace } from "../src/portrait.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "../..");
const env = Object.fromEntries(
  fs.readFileSync(path.join(ROOT, ".env.local"), "utf8").split("\n")
    .filter((l) => l.includes("=") && !l.trim().startsWith("#"))
    .map((l) => { const i = l.indexOf("="); return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^["']|["']$/g, "")]; }),
);

const key = process.argv[2];
if (!key) { console.error("Usage: node scripts/from-article.mjs <id|slug>"); process.exit(1); }

const FOLDER = { lists: "lists", radar: "radar", "tactics-lab": "tactics-lab", transfer: "transfers", "wc-2026": "world-cup-2026" };
const filter = /^\d+$/.test(key) ? `id=eq.${key}` : `slug=eq.${encodeURIComponent(key)}`;
const res = await fetch(`${env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/contents?select=id,slug,title,title_en,category,status,sections_json,cover_image,player_name,cover_caption&${filter}`, {
  headers: { apikey: env.NEXT_PUBLIC_SUPABASE_ANON_KEY, Authorization: `Bearer ${env.NEXT_PUBLIC_SUPABASE_ANON_KEY}` },
});
const [row] = await res.json();
if (!row) { console.error(`No article ${key}`); process.exit(1); }
if (row.status !== "published") console.warn(`warn  #${row.id} is ${row.status}: the video will point at a page readers cannot open yet`);

const m = extract(row.sections_json ?? []);

const NAME_COL = /^(player|keeper|goalkeeper)$/i;
/** EA FC rating columns: "FC 27", or "OVR" when the caption names the edition. */
const isRatingCol = (c, caption) => /\bFC\s*\d{2}\b/i.test(c) || (/^OVR$/i.test(c) && /\bFC\s*\d{2}\b/i.test(caption));
/** A table with a player column and at least one EA FC rating column. */
function isRanking(tb) {
  return tb.columns.some((c) => NAME_COL.test(c)) && tb.columns.some((c) => isRatingCol(c, tb.caption));
}
/** Goalkeeping facets in EA FC, by column code. */
const FACETS = { DIV: "Diving", HAN: "Handling", KIC: "Kicking", REF: "Reflexes", POS: "Positioning", SPD: "Speed" };
const title = (row.title_en || row.title).trim();
// "Kicker: subtitle" or "Kicker — and subtitle"; the second half starts with a capital either way.
const [kicker, rest] = title.split(/:\s*|\s+—\s+/, 2);
const subtitle = rest ? rest.charAt(0).toUpperCase() + rest.slice(1) : rest;

// "(Figures as of 12 October 2026.)" or "(Club details as of …)" at the end of the lead.
const asOf = (m.lead.match(/\((?:[A-Z][a-z]+ )*(?:figures|details) as of ([^)]+?)\.?\)/i) ?? [])[1] ?? null;
const t = process.argv.indexOf("--template");
const mo = process.argv.indexOf("--mode");
const modeArg = mo !== -1 ? process.argv[mo + 1] : null;
if (modeArg && modeArg !== "roster") { console.error(`Unknown --mode ${modeArg}: roster (rating and jump are picked from the table)`); process.exit(1); }
const withLikeness = process.argv.includes("--likeness");
if (withLikeness && modeArg !== "roster") { console.error("--likeness goes with --mode roster: only a roster card is one player's own scene"); process.exit(1); }
const template = t !== -1 ? process.argv[t + 1] : modeArg === "roster" || m.tables.some(isRanking) ? "Rundown" : "Profile";
if (modeArg === "roster" && template !== "Rundown") { console.error("--mode roster is a Rundown mode"); process.exit(1); }
const common = {
  template,
  slug: row.slug,
  url: `scoutgamer.com/${FOLDER[row.category] ?? "lists"}/${row.slug}`,
  cover: row.cover_image || null,
  kicker: kicker.trim(),
  subtitle: (subtitle || "").trim(),
  asOf,
  quote: m.pullquotes[0] ?? null,
  // The eyebrow over the pull quote: an award is judged on a season, anything else has a catch.
  turn: /\b(Kopa|Golden Boy|Ballon d)/i.test(title) ? "BUT THE JURY JUDGES THE SEASON" : "THE READ",
  source: `${title} — scoutgamer.com, figures as stated in the article`,
};



let data;
if (modeArg === "roster") {
  data = roster();
} else if (template === "Rundown") {
  // ── a ranking: by EA FC rating, or by the jump between two editions when the table has one ──
  const table = m.tables.find(isRanking);
  if (!table) { console.error("No ranking table (Player + FC xx columns) in this article"); process.exit(1); }
  const col = (re) => table.columns.findIndex((c) => re.test(c));
  const iName = col(NAME_COL);
  const iClub = col(/club/i);
  const fcCols = table.columns.map((c, i) => [c, i]).filter(([c]) => isRatingCol(c, table.caption));
  const iJump = col(/^jump$/i);
  const jumpMode = iJump >= 0 && fcCols.length >= 2;
  const [fromCol, toCol] = jumpMode ? [fcCols[0], fcCols[fcCols.length - 1]] : [null, fcCols[0]];
  const edition = (toCol[0].match(/FC\s*(\d{2})/i) ?? table.caption.match(/FC\s*(\d{2})/i))[1];
  const used = [iName, iClub, toCol[1], fromCol?.[1], iJump].filter((i) => i !== undefined && i >= 0);
  const detailCols = table.columns.map((c, i) => i).filter((i) => !used.includes(i));
  const facetCols = detailCols.filter((i) => FACETS[table.columns[i].toUpperCase()]);
  // A bare "Minutes" column means league minutes this season, as the caption says.
  const label = (c) => (/^minutes$/i.test(c) && /league minutes/i.test(table.caption) ? "League minutes this season" : c);

  const rated = table.rows.map((r) => ({
    name: r[iName],
    club: iClub >= 0 ? r[iClub] : "",
    rating: Number(r[toCol[1]]),
    ...(jumpMode ? { from: Number(r[fromCol[1]]), jump: Number(String(r[iJump]).replace("+", "")) } : {}),
    // Goalkeeper facets: the two strongest, on one line. Anything else: one row per column.
    details: facetCols.length
      ? [{ label: "Best facets", value: [...facetCols].sort((a, b) => Number(r[b]) - Number(r[a])).slice(0, 2).map((i) => `${FACETS[table.columns[i].toUpperCase()]} ${r[i]}`).join(" · ") }]
      : detailCols.map((i) => ({ label: label(table.columns[i]), value: r[i] })),
  })).filter((r) => r.name && Number.isFinite(r.rating));
  // A row without a rating ("-": no card in the game) cannot be counted down by it. Say so:
  // when those players are half of the article's point, the countdown is the wrong video.
  const unrated = table.rows.filter((r) => r[iName] && !Number.isFinite(Number(r[toCol[1]]))).map((r) => r[iName]);
  if (unrated.length) console.warn(`warn  ${unrated.length} row(s) have no FC ${edition} rating and are left out of the countdown: ${unrated.join(", ")}. A list not ranked by the card: --mode roster`);
  // Rank (ties share a rank, "=5"), then count down from the bottom.
  const score = (r) => (jumpMode ? r.jump : r.rating);
  const sorted = [...rated].sort((a, b) => score(b) - score(a));
  const items = sorted.map((r) => {
    const first = sorted.findIndex((x) => score(x) === score(r)) + 1;
    const tied = sorted.filter((x) => score(x) === score(r)).length > 1;
    return { ...r, rank: `${tied ? "=" : ""}${first}` };
  }).reverse();
  // Our own ballot is a 5-3-1 vote (award pieces). Other stat boxes ("413 keepers") are not.
  const points = m.stats.filter((x) => /^\d+$/.test(x.value)).map((x) => Number(x.value)).sort((a, b) => b - a);
  const ballot = points.join(",") === "5,3,1"
    ? m.stats.map((x) => ({ points: Number(x.value), name: x.label, note: x.note })).sort((a, b) => b.points - a.points)
    : [];
  data = {
    ...common,
    edition,
    mode: jumpMode ? "jump" : "rating",
    fromEdition: jumpMode ? fromCol[0].match(/FC\s*(\d{2})/i)[1] : null,
    countLabel: /nominee/i.test(title) ? "NOMINEES" : /goalkeeper|keeper/i.test(title) ? "GOALKEEPERS" : "PLAYERS",
    items,
    ballot,
    when: m.faqs.find((f) => /when/i.test(f.q))?.a ?? "",
  };
} else {
  // ── a profile: the article's stat boxes, its comparison, its pull quote ──
  if (!m.stats.length) { console.error("No stat-highlight block for a Profile video"); process.exit(1); }
  // --drop-stat "<label>" leaves a stat box out of the video (an editorial call, logged
  // in the data file): e.g. one about an under-18 player, or one whose date has passed.
  const drop = process.argv.flatMap((a, i) => (a === "--drop-stat" ? [process.argv[i + 1].toLowerCase()] : []));
  const stats = m.stats.filter((x) => !drop.includes(x.label.toLowerCase()));
  data = { ...common, stats, dropped: m.stats.filter((x) => !stats.includes(x)), contrast: m.contrasts[0] ?? null };
}

const out = path.join(HERE, "..", "data", `${row.slug}.json`);
// Fields set by hand survive a rebuild: faces Vision misses on the cover or on its
// variations, and the likeness block (re-derived with --likeness, keeping hand boxes).
const before = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, "utf8")) : {};
for (const k of ["coverFaces", "backdropFaces", "likeness", "likenessNote"]) if (before[k]) data[k] = before[k];
if (withLikeness) Object.assign(data, await likeness(data, before));
fs.writeFileSync(out, JSON.stringify(data, null, 2) + "\n");
console.log(`wrote data/${row.slug}.json — ${template}${data.items ? `, ${data.items.length} ${data.mode === "roster" ? "on the roster" : "ranked"} (${data.mode})` : `, ${data.stats.length} stats`}, quote: ${data.quote ? "yes" : "no"}, as of: ${data.asOf ?? "—"}${data.likeness ? `, likeness: ${Object.keys(data.likeness).join(", ")}` : ""}`);

// ── roster mode ──────────────────────────────────────────────────────────────────

/** Stop with a reason: the owner fixes the article or the data, never a guess here. */
function fail(msg) { console.error(msg); process.exit(1); }

/**
 * The article's players in its own order, each with the shape he plays the job in.
 * Every field is read from the blocks: the table (name, club, age, card), his section's
 * Scout Gamer Read (real-level line, "carded RM"), his section's text (the shape), the
 * lead (the shapes), the FAQ (the verdict).
 */
function roster() {
  const table = m.tables.find(isRanking);
  if (!table) fail("No player table with an FC column in this article");
  const col = (re) => table.columns.findIndex((c) => re.test(c));
  const iName = col(NAME_COL), iClub = col(/club/i), iAge = col(/^age$/i);
  const fcCols = table.columns.map((c, i) => [c, i]).filter(([c]) => isRatingCol(c, table.caption));
  const [fcName, iFC] = fcCols[fcCols.length - 1];
  const edition = (fcName.match(/FC\s*(\d{2})/i) ?? table.caption.match(/FC\s*(\d{2})/i))[1];
  // "A dash means no entry in EA's official FC 27 ratings": the caption is what lets a dash read "no card".
  const dashIsNoCard = /dash means no (?:entry|card)/i.test(table.caption);

  // Sections: each player's blocks, from his section header to the next section or header.
  const secs = [];
  for (const b of row.sections_json ?? []) {
    if (b.type === "section" || b.type === "header") secs.push({ heading: strip(b.heading), deck: strip(b.html), blocks: [] });
    else secs.at(-1)?.blocks.push(b);
  }
  const textOf = (sec) => sec.blocks.map((b) => strip(b.text ?? b.html ?? (b.items ?? []).join(". "))).join(" ");

  // The shapes, in the lead's own words: "… in three shapes: alone behind the striker in a 4-2-3-1, …, or drifting in from the wing."
  const list = m.lead.match(/\bshapes:\s*(.+?)\./)?.[1];
  if (!list) fail("The lead names no shapes (\"… shapes: …, …, or ….\")");
  const shapes = list.split(/,\s*(?:or\s+)?|\s+or\s+/).map((phrase) => {
    const key = phrase.match(/\b\d-\d-\d-\d\b/)?.[0] ?? (/\bwing\b/i.test(phrase) ? "wing" : null);
    if (!key) fail(`A shape in the lead has no formation and is not the wing: "${phrase}"`);
    return { key, phrase };
  });
  const keys = shapes.map((x) => x.key);
  const verdictNote = m.callouts.find((c) => /^The verdict\b/i.test(c)) ?? "";

  const items = table.rows.filter((r) => r[iName]).map((r) => {
    const name = r[iName], club = iClub >= 0 ? r[iClub] : "";
    const mine = secs.filter((x) => x.heading.includes(name));
    if (mine.length !== 1) fail(`${name}: ${mine.length} sections name him in their heading; expected one`);
    const sec = mine[0];
    const own = `${sec.heading}. ${sec.deck}. ${textOf(sec)}`;
    const readText = sec.blocks.map((b) => strip(b.text ?? "")).find((x) => parseRead(x));
    if (!readText) fail(`${name}: no Scout Gamer Read paragraph in his section`);
    const read = parseRead(readText);
    // The card: a number, or a dash the caption explains.
    const cell = r[iFC];
    const rating = /^\d+$/.test(cell) ? Number(cell) : null;
    const noCard = rating === null && /^[-–—]$/.test(cell) && dashIsNoCard;
    if (rating === null && !noCard) fail(`${name}: FC ${edition} cell "${cell}" is neither a rating nor a dash the caption explains`);
    if (rating !== null && read.ovr && Number(read.ovr) !== rating) fail(`${name}: the table says ${rating}, his read says ${read.ovr}`);
    if (noCard && read.ovr) fail(`${name}: the table has no card, his read says ${read.ovr}`);
    // "EA FC 27: 77 (DRI 84), carded RM." — the game's position when the read names it.
    const cardNote = readText.match(/\bcarded (?:an? )?(?:[A-Z]{2,3}|[a-z][a-z -]+?)(?=[.,]|$)/)?.[0] ?? null;
    // The shape: the wing when his section says so, else the one formation it names,
    // else the verdict sentence that names his club beside a formation.
    let shape = null, shapeFrom = null;
    if (/\bwing\b|also plays off the (?:right|left)\b/i.test(own)) [shape, shapeFrom] = ["wing", "own section"];
    else {
      const named = [...new Set(own.match(/\b\d-\d-\d-\d\b/g) ?? [])];
      if (named.length > 1) fail(`${name}: his section names ${named.join(" and ")}; which shape is his?`);
      if (named.length === 1) [shape, shapeFrom] = [named[0], "own section"];
    }
    if (!shape && club) {
      const words = club.split(/\s+/);
      const handles = [club, words.slice(0, 2).join(" "), words.at(-1)].filter((h) => h.length >= 4);
      const hits = verdictNote.split(/(?<=\.)\s+/).filter((x) => handles.some((h) => x.includes(h)) && /\b\d-\d-\d-\d\b/.test(x));
      const found = [...new Set(hits.flatMap((x) => x.match(/\b\d-\d-\d-\d\b/g)))];
      if (found.length === 1) [shape, shapeFrom] = [found[0], "verdict callout"];
    }
    if (!shape) fail(`${name}: no shape in his section or the verdict; say which in the article`);
    if (!keys.includes(shape)) fail(`${name}: shape ${shape} is not one the lead names (${keys.join(", ")})`);
    // A ten who also plays a flank: which one, when his section says ("off the right", "on the left of it").
    const side = shape === "wing" ? (own.match(/\boff the (right|left)\b|\b(left|right) of (?:it|the three|their attacking three)\b/i)?.slice(1).find(Boolean)?.toLowerCase() ?? null) : null;
    return { name, club, age: iAge >= 0 ? r[iAge] : "", rating, noCard, cardNote, real: read.real, shape, shapeFrom, side, at: secs.indexOf(sec) };
  });
  // The article's order is the reel's order. It is not a ranking, and the reel never says it is.
  const byArticle = [...items].sort((a, b) => a.at - b.at);
  if (byArticle.some((x, k) => x !== items[k])) console.warn("warn  the table's order differs from the article's sections; the reel follows the sections");
  const players = byArticle.map(({ at, ...x }) => x);

  const misses = [
    ...players.filter((x) => /^carded\b/i.test(x.cardNote ?? "")).map((x) => ({ name: x.name, note: x.cardNote })),
    ...players.filter((x) => x.noCard).map((x) => ({ name: x.name, note: null })),
  ];
  // "Who is the best …?": the first player its answer names, and the clause before his name.
  const best = m.faqs.find((f) => /who is the best/i.test(f.q));
  let verdict = null;
  if (best) {
    const [name] = players.map((x) => [x.name, best.a.indexOf(x.name)]).filter(([, k]) => k >= 0).sort((a, b) => a[1] - b[1])[0] ?? [];
    const eyebrow = name ? best.a.slice(0, best.a.indexOf(name)).replace(/[\s,:;—-]+$/, "") : "";
    if (name && eyebrow && eyebrow.length <= 48) verdict = { eyebrow, name };
    else console.warn("warn  the FAQ's \"who is the best\" answer does not open with a short clause before a roster name: no verdict scene");
  }

  console.log("shapes (the lead):");
  for (const x of shapes) console.log(`  ${x.key.padEnd(8)} ${x.phrase}`);
  console.log("roster (article order) — shape and where it was read:");
  for (const x of players) console.log(`  ${x.name.padEnd(20)} ${x.club.padEnd(26)} ${String(x.age).padEnd(3)} ${x.shape.padEnd(8)}${x.side ? ` (${x.side})` : ""} from ${x.shapeFrom.padEnd(16)} FC ${edition}: ${x.noCard ? "no card" : x.rating}${x.cardNote ? `, ${x.cardNote}` : ""}`);
  if (misses.length) console.log(`where the card misses: ${misses.map((x) => `${x.name} (${x.note ?? `no FC ${edition} card`})`).join(", ")}`);
  if (verdict) console.log(`verdict: "${verdict.eyebrow}" → ${verdict.name}`);

  return { ...common, edition, mode: "roster", countLabel: /goalkeeper|keeper/i.test(title) ? "GOALKEEPERS" : "PLAYERS", shapes, items: players, misses, verdict, ballot: [], when: "" };
}

/** "Rodrigo Mora" → "rodrigo-mora", for a file name. */
function fileSlug(s) { return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }

/**
 * The likeness block: which owner-made image shows which named player (see the header).
 * Images are the article's own; nothing else is ever used, and nobody under 18.
 */
async function likeness(d, before) {
  const AI = /AI-generated/i;
  const found = [];
  const subject = strip(row.player_name ?? "");
  const onRoster = (n) => d.items.find((x) => x.name === n);
  if (!d.cover) console.warn("warn  the article has no cover");
  else if (!subject) console.warn("warn  contents.player_name is empty: the cover has no named subject, so it is not used as a likeness");
  else if (!onRoster(subject)) console.warn(`warn  the cover's subject "${subject}" is not on the roster: not used`);
  else if (!AI.test(row.cover_caption ?? "")) console.warn(`warn  the cover's caption ("${row.cover_caption ?? ""}") does not say AI-generated: not used`);
  else found.push({ name: subject, url: d.cover, cover: true });
  // An image block inside a player's own section whose alt names him, captioned as AI-generated.
  let sec = "";
  for (const b of row.sections_json ?? []) {
    if (b.type === "section" || b.type === "header") { sec = strip(b.heading); continue; }
    if (b.type !== "image" || !b.src || !AI.test(b.caption ?? "")) continue;
    const who = d.items.find((x) => sec.includes(x.name) && strip(b.alt).includes(x.name));
    if (!who) continue;
    if (found.some((f) => f.name === who.name)) { console.warn(`warn  ${who.name} has more than one image; the first is used`); continue; }
    found.push({ name: who.name, url: b.src });
  }
  const out = {};
  const dir = path.join(HERE, "..", "public", "players", d.slug);
  fs.mkdirSync(dir, { recursive: true });
  for (const f of found) {
    const age = Number(onRoster(f.name).age);
    if (!(age >= 18)) { console.log(`likeness  ${f.name}: ${age || "no age"} — never an image of a minor`); continue; }
    const ext = (f.url.match(/\.(jpe?g|png|webp)(?:\?|$)/i)?.[1] ?? "jpg").toLowerCase();
    const src = `players/${d.slug}/${fileSlug(f.name)}.${ext}`;
    const file = path.join(HERE, "..", "public", src);
    if (!fs.existsSync(file)) {
      const res = await fetch(f.url);
      if (!res.ok) fail(`${f.name}: could not fetch ${f.url} (${res.status})`);
      fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
    }
    const vision = facesIn(file);
    const prev = before.likeness?.[f.name];
    const entry = { ...(f.cover ? { cover: true } : {}), src, url: f.url, width: vision.width, height: vision.height };
    const r4 = (b) => Object.fromEntries(Object.entries(b).filter(([k]) => "xywh".includes(k)).map(([k, v]) => [k, +v.toFixed(4)]));
    const sure = vision.faces.filter((x) => x.confidence >= 0.6);
    let how;
    if (prev?.marked === "hand" && prev.face && prev.head && prev.url === f.url) {
      Object.assign(entry, { face: prev.face, head: prev.head, marked: "hand" });
      how = `hand box kept (Vision: ${vision.faces.length} face(s))`;
    } else if (vision.faces.length === 1 && sure.length === 1) {
      const face = r4(sure[0]);
      Object.assign(entry, { face, head: headFromFace(face), marked: "vision" });
      how = `Vision box (confidence ${sure[0].confidence.toFixed(2)}); check it, and mark it by hand if it cuts the chin or hair`;
    } else {
      Object.assign(entry, { face: null, head: null, marked: "none" });
      how = `Vision found ${vision.faces.length} face(s) — mark the face by hand in data/${d.slug}.json likeness`;
    }
    out[f.name] = entry;
    console.log(`likeness  ${f.name.padEnd(20)} ${src}  ${how}`);
  }
  for (const x of d.items) if (!out[x.name]) console.log(`likeness  ${x.name.padEnd(20)} no image: brand stage, no face`);
  return {
    likeness: out,
    likenessNote: before.likenessNote ?? `owner-made illustrations of the named adult players, captioned "${strip(row.cover_caption ?? "AI-generated")}" in the article`,
  };
}
