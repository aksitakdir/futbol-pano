#!/usr/bin/env node
/**
 * talent-vs-trust.mjs — the data line behind the Tactics Lab flagship
 * "Talent vs Trust: Which National Teams Actually Play Their Young Players" (Fri 8 Jan 2027).
 *
 * WHY: since the 2026 World Cup nobody has measured how many minutes national teams actually give
 * their young players. CIES ranked the U23 *pool* (WP563, 25 Nov 2026); this measures *use*: the
 * share of minutes that went to under-21s and under-23s in the two post-World Cup windows, for the
 * 48 World Cup nations plus Italy, Nigeria, Indonesia, Chile and Jamaica.
 * Plan: docs/TACTICS-LAB-DATA-LINE-2026-11-25.md (§2 spot checks + budget, §4 card 1, §5.1 steps).
 *
 * STEPS (all resumable: a re-run reads what is already on disk and carries on):
 *   list        match list for W1 20 Sep–7 Oct and W2 9–18 Nov 2026 (UTC, already widened by a day)
 *               from Highlightly Friendlies 9294, UEFA Nations League 5039, AFCON qualifiers 31420 and
 *               CONCACAF Nations League 456920. Season params are tested with one request each, date
 *               queries are the fallback. Youth and women's sides are dropped; a match stays if one
 *               side is a tracked nation. --extra also probes Gulf Cup, Kirin Cup, CONCACAF Series.
 *   pull        box scores for listed matches, cache first. An empty one is asked again once after
 *               48h; still empty → the lineup (1 request) and the match counts as "starts only"
 *               (starting XI and squad, no minutes). A side whose box score fails the sanity check
 *               (11 starters, no null minutes, 800–1400 team minutes) is "suspect": asked again once
 *               after 48h, then kept out of the shares until checked by hand (set "accepted": true on
 *               the match in the private matches.json). Errors: a 429/5xx/network error stops the run
 *               and is not counted; two other errors on a match → "no-data". --retry-nodata puts
 *               no-data matches back to pending.
 *   birthdates  football-data World Cup squads + 10 club competitions (free) matched to Highlightly
 *               player ids; the rest is queued for Highlightly /players/{id}: players of nations below
 *               either birth-date gate first (minutes or squad places), then biggest minutes.
 *               Hand-checked dates (Wikipedia, federation pages) go in manual-dob.json (see below).
 *   verify      per-nation completeness: /last-five-games for nations with < 3 W1 or < 2 W2 matches
 *               listed (1 request each, same allowance); reports in-window matches the list lacks.
 *   add <id> competitive|friendly|skip   puts a match verify found into the list (by hand, after a
 *               look), or marks it as not counted.
 *   status      coverage per nation, empties, suspect sides, requests used and today's rule.
 *   derive      per-nation aggregates → data/talent-vs-trust/nations.json, written only for nations
 *               that meet the §5.1 thresholds (≥98% of minutes AND of squad places with a known birth
 *               date, no match pending / no-data / suspect, ≥2 matches with minutes, minutes in both
 *               windows, lists complete); prints what is missing for the rest.
 *
 * BUDGET (Highlightly; the 240/day plan is shared — docs §2.3):
 *   - the rule is stored per counter day (dayRules in the private matches.json) and the strictest one
 *     wins: a later run that leaves the flags out cannot loosen it. dayMax defaults to 100 and
 *     --day-max is clamped to 100 (the line's hard rule) unless --override is passed.
 *   - it always leaves 40 of the daily cap free, plus a reserve for work already planned that day:
 *     --reserve N, and automatically 30 on a Mon/Thu counter day (the evening before a Tue/Fri
 *     publish, when the freshness diff runs — the line does not pull into it)
 *   - a run therefore stops at min(remaining − 40 − reserve, dayMax − spent today, --max N)
 *   - the counter is scripts/highlightly.mjs's and its day is the UTC day (00:00 UTC = 03:00 Istanbul)
 *   - the line's tally is saved after every request; every run ends with budgetToday()
 *   First day, 26 Nov: rule {dayMax 40, reserve 30}, spent 40 (list 39 + 1 box score).
 *
 * DATA RULES (Highlightly ToS: data may be shown and stored, never redistributed as a dataset):
 *   - raw answers stay in data/highlightly-cache/ (gitignored); football-data answers in its
 *     football-data/ subfolder; the match list (matches.json: Highlightly match/team ids, scores, the
 *     budget tally), the per-player join (Highlightly id → birth date), manual-dob.json and the review
 *     queue in its talent-vs-trust/ subfolder. Nothing re-serialised from Highlightly leaves the cache.
 *   - data/talent-vs-trust/ holds only per-nation aggregates (nations.json): no ids, no scores, no
 *     player names, no per-player minutes.
 *   - identity = the Highlightly player id. Plain name matching found 24 of 46 in the spot check, so a
 *     name is used only to attach a football-data birth date to an id, strictly (matchPerson); anything
 *     less certain goes to /players/{id}, which needs no name matching at all.
 *   - under-18s are counted, never named (CONTENT-STRATEGY-V2 §8).
 *
 *   node scripts/talent-vs-trust.mjs list   [--extra] [--day-max 40] [--reserve 30] [--offline]
 *   node scripts/talent-vs-trust.mjs pull   [--max N] [--day-max 40] [--reserve 30] [--offline] [--retry-nodata]
 *   node scripts/talent-vs-trust.mjs birthdates [--no-hl] [--max N] [--day-max N] [--reserve N]
 *   node scripts/talent-vs-trust.mjs verify [--max N] [--offline]
 *   node scripts/talent-vs-trust.mjs add <matchId> competitive|friendly|skip
 *   node scripts/talent-vs-trust.mjs status
 *   node scripts/talent-vs-trust.mjs derive
 *   (--override: lets --day-max go above 100 and replaces today's stored rule with the flags given;
 *    the Mon/Thu reserve comes back on the next run without --override)
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { hl, cachePath, budgetToday } from "./highlightly.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "data", "talent-vs-trust");
const PRIVATE = path.join(ROOT, "data", "highlightly-cache", "talent-vs-trust");
const FD_CACHE = path.join(ROOT, "data", "highlightly-cache", "football-data");
// Highlightly ids, team names and scores: private (ToS), never in the committable OUT folder
const STATE_FILE = path.join(PRIVATE, "matches.json");
const LEGACY_STATE_FILE = path.join(OUT, "matches.json");
const NATIONS_FILE = path.join(OUT, "nations.json");
const IDENTITY_FILE = path.join(PRIVATE, "identity.json");
const MANUAL_FILE = path.join(PRIVATE, "manual-dob.json");
const REVIEW_FILE = path.join(PRIVATE, "review.json");

const FREE_FLOOR = 40;
/** The line's hard rule (docs §2.3): ~100 requests per counter day; --override to go above. */
const LINE_MAX = 100;
/** Mon/Thu counter days hold the freshness diff before a Tue/Fri publish: keep this much for it. */
const DIFF_RESERVE = 30;
const DIFF_WEEKDAYS = [1, 4];
/** Errors that say nothing about the match: stop the run, count nothing against the match. */
const TRANSIENT = /^(429|5\d\d)\b|cap reached|counter locked|is not set|fetch failed|ETIMEDOUT|ECONNRESET|ECONNREFUSED|EAI_AGAIN|ENOTFOUND|socket hang up/i;
/** Plausible team minutes for one side: a red card (~800) up to extra time (~1400). */
const SIDE_MINUTES = [800, 1400];
/** verify: nations with fewer listed matches than this in a window get a /last-five-games check. */
const VERIFY_MIN = { W1: 3, W2: 2 };
const RETRY_AFTER_MS = 48 * 3600 * 1000;
const DOB_COVERAGE = 0.98;
const MIN_MATCHES_WITH_MINUTES = 2;
const WC_SQUAD_DATE = "2026-06-11";
const PAGE = 100;
const MAX_PAGES = 6;

const WINDOWS = [
  { key: "W1", from: "2026-09-20", to: "2026-10-07", label: "20 Sep–7 Oct 2026" },
  { key: "W2", from: "2026-11-09", to: "2026-11-18", label: "9–18 Nov 2026" },
];

/** §5.1. Seasons are tried in order; the first is what cached answers already show. */
const COMPETITIONS = [
  { id: 9294, name: "Friendlies", type: "friendly", seasons: [2026] },
  { id: 5039, name: "UEFA Nations League", type: "competitive", seasons: [2026] },
  // AFCON qualifiers cached for 12–14 Nov 2026 carry season 2027 ("Qualification 2027")
  { id: 31420, name: "AFCON qualifiers", type: "competitive", seasons: [2027, 2026] },
  // The USA's Nov 2026 quarter-finals carry season 2025; the league index lists no 2026 season
  { id: 456920, name: "CONCACAF Nations League", type: "competitive", seasons: [2025, 2026] },
];
/**
 * --extra: outside §5.1, but a tracked nation may have played there inside a window. Probes only:
 * one season page each, never the date fallback. The 27th Arabian Gulf Cup (23 Sep–6 Oct 2026)
 * holds every W1 match of Saudi Arabia, Qatar and Iraq; the Kirin Cup holds Japan, Ecuador,
 * Panama and New Zealand matches from 1–5 Oct.
 */
const EXTRA_COMPETITIONS = [
  { id: 22059, name: "Gulf Cup of Nations", type: "competitive", seasons: [2026], extra: true },
  { id: 780300, name: "Kirin Cup", type: "friendly", seasons: [2026], extra: true },
  { id: 1027941, name: "CONCACAF Series", type: "friendly", seasons: [2026], extra: true },
];

const EXTRA_NATIONS = [
  { slug: "italy", name: "Italy", code: "ITA", conf: "UEFA" },
  { slug: "nigeria", name: "Nigeria", code: "NGA", conf: "CAF" },
  { slug: "indonesia", name: "Indonesia", code: "IDN", conf: "AFC" },
  { slug: "chile", name: "Chile", code: "CHI", conf: "CONMEBOL" },
  { slug: "jamaica", name: "Jamaica", code: "JAM", conf: "CONCACAF" },
];
/** Other spellings, as Highlightly team names and football-data nationalities write them. */
const ALIASES = {
  USA: ["United States", "United States of America"],
  TUR: ["Turkey", "Turkiye"],
  KOR: ["Korea Republic", "Republic of Korea", "Korea, South"],
  CZE: ["Czech Republic"],
  BIH: ["Bosnia-Herzegovina", "Bosnia and Herzegovina", "Bosnia"],
  CPV: ["Cape Verde Islands", "Cabo Verde"],
  // never plain "Congo": that is the Republic of the Congo
  COD: ["Congo DR", "Democratic Republic of the Congo", "DR Congo"],
  CIV: ["Cote d'Ivoire", "Côte d'Ivoire"],
  CUW: ["Curacao"],
  IRN: ["IR Iran"],
};
const YOUTH_OR_WOMEN =
  /\b(u-?\d{2}|under[- ]?\d{2}|sub-?\d{2}|women|womens|w|feminin\w*|femenin\w*|ladies|olympic|futsal|beach)\b/i;

class BudgetStop extends Error {}

// ---------- small helpers ----------

const readJson = (file, fallback) => {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return fallback;
  }
};
const writeJson = (file, data) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `${JSON.stringify(data, null, 1)}\n`);
};
const nowIso = () => new Date().toISOString();
const isFinished = (m) => /^finished/i.test(m.status ?? "");
const pct = (a, b) => (b ? Math.round((1000 * a) / b) / 10 : null);
const r2 = (x) => (x == null || Number.isNaN(x) ? null : Math.round(x * 100) / 100);
const mean = (xs) => (xs.length ? xs.reduce((s, x) => s + x, 0) / xs.length : null);

function fold(s) {
  return String(s ?? "")
    .replace(/ı/g, "i").replace(/[øØ]/g, "o").replace(/[æÆ]/g, "ae").replace(/[œŒ]/g, "oe")
    .replace(/ß/g, "ss").replace(/[łŁ]/g, "l").replace(/[đĐðÐ]/g, "d").replace(/[þÞ]/g, "th")
    .normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}
const normCountry = (s) => fold(s).replace(/&/g, " and ").replace(/[^a-z]+/g, " ").trim();
/** Name → word tokens; a lone letter with a dot ("A.") is kept as an initial. */
function nameParts(s) {
  const raw = fold(s).replace(/[-']/g, " ").split(/\s+/).filter(Boolean);
  const initial = raw.length > 1 && /^[a-z]\.$/.test(raw[0]) ? raw[0][0] : null;
  const words = raw.map((w) => w.replace(/[^a-z]/g, "")).filter((w) => w.length > 1);
  return { initial, words };
}

function windowOf(dateIso) {
  const d = String(dateIso).slice(0, 10);
  return WINDOWS.find((w) => d >= w.from && d <= w.to) ?? null;
}
/** Whole years on the match day (UTC). U21 = age < 21 on the day. */
function ageOn(dob, dateIso) {
  const [by, bm, bd] = dob.split("-").map(Number);
  const d = new Date(dateIso);
  let age = d.getUTCFullYear() - by;
  if ((d.getUTCMonth() + 1) * 100 + d.getUTCDate() < bm * 100 + bd) age--;
  return age;
}
const decimalAge = (dob, dateIso) => (Date.parse(dateIso) - Date.parse(`${dob}T00:00:00Z`)) / (365.2425 * 864e5);
function dmyToIso(s) {
  const m = String(s ?? "").match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  return m ? `${m[3]}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}` : null;
}

// ---------- nations ----------

function loadNations() {
  const src = fs.readFileSync(path.join(ROOT, "lib", "wc-2026-teams.ts"), "utf8");
  const re = /slug:\s*"([^"]+)",\s*nameEn:\s*"([^"]+)",\s*code:\s*"([^"]+)",\s*confederation:\s*"([^"]+)"/g;
  const wc = [...src.matchAll(re)].map(([, slug, name, code, conf]) => ({ slug, name, code, conf, wc: true }));
  if (wc.length !== 48) throw new Error(`expected 48 World Cup nations in lib/wc-2026-teams.ts, found ${wc.length}`);
  return [...wc, ...EXTRA_NATIONS.map((n) => ({ ...n, wc: false }))];
}

function nationNameIndex(nations) {
  const byName = new Map();
  for (const n of nations) for (const s of [n.name, ...(ALIASES[n.code] ?? [])]) byName.set(normCountry(s), n);
  return (name) => byName.get(normCountry(name)) ?? null;
}

/**
 * Team → tracked nation. Highlightly team id first (seeded from the cached World Cup list, where all
 * 48 senior sides appear); a plain name match (never a youth or women's side) adds the id.
 */
function makeResolver(nations, state) {
  const byNameFn = nationNameIndex(nations);
  const byCode = new Map(nations.map((n) => [n.code, n]));
  state.nationIds ??= {};
  if (!Object.keys(state.nationIds).length) {
    const wcList = readJson(cachePath("/matches", { leagueId: 1635, season: 2026, limit: 100 }), null);
    for (const m of wcList?.data ?? []) {
      for (const t of [m.homeTeam, m.awayTeam]) {
        const n = byNameFn(t?.name);
        if (n && !(state.nationIds[n.code] ?? []).includes(t.id)) (state.nationIds[n.code] ??= []).push(t.id);
      }
    }
  }
  const byId = new Map();
  for (const [code, ids] of Object.entries(state.nationIds)) for (const id of ids) byId.set(id, byCode.get(code));
  return (team) => {
    if (!team || YOUTH_OR_WOMEN.test(team.name ?? "")) return null;
    if (byId.has(team.id)) return byId.get(team.id);
    const n = byNameFn(team.name);
    if (n) {
      (state.nationIds[n.code] ??= []).push(team.id);
      byId.set(team.id, n);
    }
    return n;
  };
}

// ---------- state + budget ----------

function loadState() {
  if (fs.existsSync(LEGACY_STATE_FILE)) {
    throw new Error(`${path.relative(ROOT, LEGACY_STATE_FILE)} holds Highlightly ids and scores and must not sit in the ` +
      `committable folder: move it to ${path.relative(ROOT, STATE_FILE)}${fs.existsSync(STATE_FILE) ? " (both exist: merge by hand)" : ""}`);
  }
  const s = readJson(STATE_FILE, null) ?? {};
  return {
    windows: WINDOWS,
    competitions: {},
    nationIds: {},
    spend: {},
    dayRules: {},
    runs: [],
    matches: [],
    ...s,
    about:
      "Talent vs Trust match list: Highlightly match and team ids, metadata, the line's budget tally. PRIVATE " +
      "(gitignored cache, Highlightly ToS): never copy it to data/talent-vs-trust/. Built by scripts/talent-vs-trust.mjs.",
  };
}
function saveState(state) {
  state.updatedAt = nowIso();
  state.matches.sort((a, b) => a.date.localeCompare(b.date) || a.id - b.id);
  writeJson(STATE_FILE, state);
}

/**
 * The line's rule for one counter day, stored in state so it outlives the run that set it. The
 * strictest wins (lowest dayMax, highest reserve); Mon/Thu add the diff reserve on their own.
 * --override replaces the stored values with the flags given and lifts the 100 clamp.
 */
function dayRule(ctx, date = budgetToday().date) {
  const r = ((ctx.state.dayRules ??= {})[date] ??= {});
  const { dayMax, reserve, override } = ctx.opts;
  const diffDay = DIFF_WEEKDAYS.includes(new Date(`${date}T00:00:00Z`).getUTCDay());
  if (override && dayMax != null) r.dayMax = dayMax;
  else r.dayMax = Math.min(r.dayMax ?? LINE_MAX, dayMax ?? LINE_MAX, LINE_MAX);
  if (override && reserve != null) r.reserve = reserve;
  else r.reserve = Math.max(r.reserve ?? 0, reserve ?? 0, diffDay ? DIFF_RESERVE : 0);
  if (override && (dayMax != null || reserve != null)) r.overriddenAt ??= nowIso();
  return { ...r, diffDay };
}

function limits(ctx) {
  const b = budgetToday();
  const r = dayRule(ctx, b.date);
  const lineSpent = ctx.state.spend[b.date] ?? 0;
  return {
    b, r, lineSpent,
    byFloor: b.cap - b.count - FREE_FLOOR - r.reserve,
    byLine: r.dayMax - lineSpent,
    byRun: ctx.opts.max - ctx.run.spent,
  };
}
/** Requests this line may still spend now. */
function allowance(ctx) {
  const l = limits(ctx);
  return Math.min(l.byFloor, l.byLine, l.byRun);
}
function stopReason(ctx) {
  const l = limits(ctx);
  if (ctx.opts.offline) return "offline run";
  if (l.byRun <= 0) return `--max ${ctx.opts.max} reached`;
  if (l.byLine <= 0) return `this line's limit for ${l.b.date} reached (${l.lineSpent}/${l.r.dayMax})`;
  if (l.byFloor <= 0)
    return `safety floor: ${l.b.count}/${l.b.cap} used, ${FREE_FLOOR} must stay free` +
      (l.r.reserve ? ` + ${l.r.reserve} reserved${l.r.diffDay ? " (diff day)" : ""}` : "");
  return "budget";
}

/** Cache first (any age); otherwise one budgeted request through hl(). force: ask the API again. */
async function get(pathname, params, ctx, { force = false } = {}) {
  const file = cachePath(pathname, params);
  if (!force && fs.existsSync(file)) {
    return { data: await hl(pathname, params, { staleOk: true }), cached: true, at: fs.statSync(file).mtimeMs };
  }
  if (ctx.opts.offline || allowance(ctx) <= 0) throw new BudgetStop(stopReason(ctx));
  const before = budgetToday();
  try {
    const data = await hl(pathname, params, force ? { maxAgeMs: 0 } : { staleOk: true });
    return { data, cached: false, at: Date.now() };
  } finally {
    const after = budgetToday();
    // a request that crossed 00:00 UTC was counted on the new day
    const spent = after.date === before.date ? after.count - before.count : after.count;
    if (spent > 0) {
      ctx.run.spent += spent;
      ctx.state.spend[after.date] = (ctx.state.spend[after.date] ?? 0) + spent;
      saveState(ctx.state); // the tally must survive a crash, Ctrl-C or a rethrown error
    }
  }
}

function printBudget(ctx) {
  const { b, r, lineSpent, byFloor, byLine } = limits(ctx);
  const left = ctx.opts.offline ? 0 : Math.max(0, Math.min(byFloor, byLine));
  console.log(
    `\nbudgetToday(): ${b.count}/${b.cap} on ${b.date} (UTC day) · this run ${ctx.run.spent} · ` +
      `this line today ${lineSpent}/${r.dayMax} · line may still spend ${left} today ` +
      `(rule for ${b.date}: dayMax ${r.dayMax}, ${FREE_FLOOR} floor + ${r.reserve} reserved${r.diffDay ? ", diff day" : ""}` +
      `${r.overriddenAt ? ", overridden" : ""})`,
  );
}

// ---------- list ----------

async function cmdList(ctx) {
  const { state, opts } = ctx;
  const resolve = makeResolver(ctx.nations, state);
  const byId = new Map(state.matches.map((m) => [m.id, m]));
  const comps = [...COMPETITIONS, ...(opts.extra ? EXTRA_COMPETITIONS : [])];
  let stopped = null;

  for (const c of comps) {
    const rec = (state.competitions[c.id] ??= { name: c.name, type: c.type });
    if (rec.done && !opts.refresh) {
      console.log(`${c.name} (${c.id}): listed (season ${rec.season ?? "–"}, ${rec.method}); --refresh to redo`);
      continue;
    }
    try {
      await listCompetition(c, rec, ctx, (m, season) => addMatch(byId, m, c, season, resolve));
    } catch (e) {
      if (!(e instanceof BudgetStop)) throw e;
      stopped = `${c.name}: ${e.message}`;
      rec.done = false;
    }
    state.matches = [...byId.values()];
    saveState(state);
    if (stopped) {
      console.log(`  stopped: ${stopped} — run list again later to finish`);
      break;
    }
  }

  const listed = state.matches.filter((m) => m.home.code || m.away.code);
  const finished = listed.filter(isFinished);
  console.log(`\n${listed.length} matches with a tracked nation in the windows (${finished.length} finished, ` +
    `${listed.length - finished.length} not: ${[...new Set(listed.filter((m) => !isFinished(m)).map((m) => m.status))].join(", ") || "–"})`);
  const gaps = ctx.nations.filter((n) => WINDOWS.some((w) => !finished.some((m) => m.window === w.key && (m.home.code === n.code || m.away.code === n.code))));
  if (gaps.length) {
    console.log(`nations missing a window (no listed match yet): ` +
      gaps.map((n) => `${n.name} [${WINDOWS.filter((w) => !finished.some((m) => m.window === w.key && (m.home.code === n.code || m.away.code === n.code))).map((w) => w.key).join("+")}]`).join(", "));
  }
}

async function listCompetition(c, rec, ctx, add) {
  const seasons = rec.season && rec.method === "season" ? [rec.season] : c.seasons;
  let seasonAnswers = false;
  for (const season of seasons) {
    const r = await pageSeason(c, season, ctx, add);
    console.log(`${c.name} (${c.id}) season ${season}: ${r.pages} page(s), ${r.inWindows} matches in the windows, ${r.kept} kept` +
      (r.note ? ` — ${r.note}` : ""));
    if (r.inWindows > 0) {
      Object.assign(rec, { season, method: "season", pages: r.pages, totalCount: r.totalCount, done: r.complete, note: r.note ?? undefined });
      return;
    }
    if (r.totalCount) seasonAnswers = true;
    rec.triedSeasons = [...new Set([...(rec.triedSeasons ?? []), season])];
  }
  // The season parameter works but nothing falls in the windows: the competition did not play
  // there. Date queries would only confirm it, at up to 28 requests (a lesson of 26 Nov 2026).
  if (seasonAnswers || c.extra) {
    Object.assign(rec, { method: "season", done: true, note: seasonAnswers ? "no matches in the windows" : "season not found (probe only)" });
    return;
  }
  // Fallback, only when no candidate season answers at all: one query per day of each window
  // (up to 28 requests; stops on budget and resumes from the cache next run).
  rec.method = "date";
  rec.datesDone ??= [];
  let inWindows = 0;
  for (const w of WINDOWS) {
    for (let d = new Date(`${w.from}T00:00:00Z`); d <= new Date(`${w.to}T00:00:00Z`); d = new Date(d.getTime() + 864e5)) {
      const day = d.toISOString().slice(0, 10);
      const { data } = await get("/matches", { date: day, leagueId: c.id, limit: 100 }, ctx, { force: ctx.opts.refresh });
      for (const m of data?.data ?? []) if (add(m, m.league?.season) !== "outside") inWindows++;
      if (!rec.datesDone.includes(day)) rec.datesDone.push(day);
    }
  }
  rec.done = true;
  console.log(`${c.name} (${c.id}): date queries, ${inWindows} matches in the windows`);
}

async function pageSeason(c, season, ctx, add) {
  let pages = 0, inWindows = 0, kept = 0, totalCount = null, complete = false, note = null;
  const totals = new Set();
  for (let offset = 0; pages < MAX_PAGES; offset += PAGE) {
    // --refresh asks again instead of trusting pages read on an earlier day
    const { data: page } = await get("/matches", { leagueId: c.id, season, limit: PAGE, offset }, ctx, { force: ctx.opts.refresh });
    pages++;
    const list = page?.data ?? [];
    totalCount = page?.pagination?.totalCount ?? list.length;
    totals.add(totalCount);
    for (const m of list) {
      const r = add(m, season);
      if (r !== "outside") inWindows++;
      if (r === "kept") kept++;
    }
    if (!list.length || offset + PAGE >= totalCount) {
      complete = true;
      break;
    }
    const dates = list.map((m) => m.date).filter(Boolean);
    const descending = dates[0] >= dates[dates.length - 1];
    if (descending && dates[dates.length - 1].slice(0, 10) < WINDOWS[0].from) {
      complete = true;
      break;
    }
    if (!descending && dates[dates.length - 1].slice(0, 10) > WINDOWS[WINDOWS.length - 1].to) {
      complete = true;
      break;
    }
    if (pages === MAX_PAGES) note = `stopped after ${MAX_PAGES} pages without passing the windows`;
  }
  // Pages read on different days can shift if fixtures were added or removed in between.
  // Growth only overlaps (ids are de-duplicated); a shrink could hide a match at a page edge.
  if (totals.size > 1) {
    const t = [...totals];
    note = [note, `totalCount changed between pages (${t.join(" → ")})${t[t.length - 1] < t[0] ? " — shrank: re-run with --refresh" : ", overlap only"}`]
      .filter(Boolean).join("; ");
  }
  return { pages, inWindows, kept, totalCount, complete: complete && !(note ?? "").includes("shrank"), note };
}

/** Returns "outside" | "youth" | "untracked" | "kept". */
function addMatch(byId, m, c, season, resolve) {
  const w = windowOf(m.date);
  if (!w) return "outside";
  if (YOUTH_OR_WOMEN.test(m.homeTeam?.name ?? "") || YOUTH_OR_WOMEN.test(m.awayTeam?.name ?? "")) return "youth";
  const h = resolve(m.homeTeam);
  const a = resolve(m.awayTeam);
  if (!h && !a) return "untracked";
  const prev = byId.get(m.id) ?? {};
  byId.set(m.id, {
    box: "pending",
    ...prev,
    id: m.id,
    date: m.date,
    window: w.key,
    competitionId: c.id,
    competition: m.league?.name ?? c.name,
    season: m.league?.season ?? season,
    round: m.round ?? null,
    type: c.type,
    home: { id: m.homeTeam.id, name: m.homeTeam.name, code: h?.code ?? null },
    away: { id: m.awayTeam.id, name: m.awayTeam.name, code: a?.code ?? null },
    status: m.state?.description ?? "",
    score: m.state?.score?.current ?? null,
  });
  return "kept";
}

// ---------- pull ----------

const trackedSides = (m) => [m.home, m.away].filter((s) => s.code);
function findSide(arr, side) {
  if (!Array.isArray(arr)) return null;
  return arr.find((t) => t?.team?.id === side.id) ?? arr.find((t) => normCountry(t?.team?.name) === normCountry(side.name)) ?? null;
}
function lineupSide(lu, side) {
  for (const t of [lu?.homeTeam, lu?.awayTeam]) {
    if (t && (t.id === side.id || normCountry(t.name) === normCountry(side.name))) return t;
  }
  return null;
}
/** "all" | "some" | "none": tracked sides with players in a box score. */
function sidesWithPlayers(box, m) {
  const sides = trackedSides(m);
  const n = sides.filter((s) => (findSide(box, s)?.players?.length ?? 0) > 0).length;
  return n === sides.length ? "all" : n ? "some" : "none";
}
/**
 * Is one side's box score whole? 11 starters, minutes for everyone, a plausible team total. A
 * truncated answer (only the players who played, a doubled XI) would otherwise enter the shares.
 * `unused` = 0-minute subs: none at all usually means the bench is missing.
 */
function sideCheck(players) {
  const why = [];
  const starters = players.filter((p) => !p.isSubstitute).length;
  if (starters !== 11) why.push(`${starters} starters`);
  const nulls = players.filter((p) => p.minutesPlayed == null).length;
  if (nulls) why.push(`${nulls} without minutes`);
  const total = players.reduce((s, p) => s + (p.minutesPlayed ?? 0), 0);
  if (total < SIDE_MINUTES[0] || total > SIDE_MINUTES[1]) why.push(`${total} team minutes`);
  const unused = players.filter((p) => p.isSubstitute && !p.minutesPlayed).length;
  return { ok: !why.length, why, total, unused };
}
/** "ok" | "suspect" | "partial" | "empty" for a box-score answer; records the suspect sides on m. */
function boxVerdict(box, m) {
  const s = sidesWithPlayers(box, m);
  if (s !== "all") return s === "some" ? "partial" : "empty";
  const bad = trackedSides(m)
    .map((side) => ({ code: side.code, ...sideCheck(findSide(box, side).players) }))
    .filter((c) => !c.ok)
    .map((c) => `${c.code}: ${c.why.join(", ")}`);
  if (bad.length) m.suspect = bad;
  else delete m.suspect;
  return bad.length ? "suspect" : "ok";
}

async function cmdPull(ctx) {
  const { state } = ctx;
  if (!state.matches.length) {
    console.log("No match list yet — run: node scripts/talent-vs-trust.mjs list");
    return;
  }
  if (ctx.opts.retryNoData) {
    const back = state.matches.filter((m) => m.box === "no-data");
    for (const m of back) {
      for (const k of ["errors", "lastError", "emptyAt", "retriedAt", "lineupAt"]) delete m[k];
      m.box = "pending";
    }
    console.log(`--retry-nodata: ${back.length} no-data match(es) back to pending`);
  }
  // box scores marked ok before the side check existed: re-read from the cache (free)
  for (const m of state.matches.filter((x) => x.box === "ok" && !x.accepted)) {
    const file = cachePath(`/box-score/${m.id}`);
    if (!fs.existsSync(file) || boxVerdict(readBox(m.id), m) !== "suspect") continue;
    m.box = "suspect";
    m.emptyAt ??= new Date(fs.statSync(file).mtimeMs).toISOString();
    console.log(`  suspect    ${m.date.slice(0, 10)} ${m.home.name} v ${m.away.name}: ${m.suspect.join("; ")}`);
  }
  // free answers first (box scores already in the cache), then two tracked sides per request, W1 first
  const free = (m) => (m.box === "pending" && fs.existsSync(cachePath(`/box-score/${m.id}`)) ? 0 : 1);
  const todo = state.matches
    .filter((m) => isFinished(m) && (["pending", "empty", "partial"].includes(m.box) || (m.box === "suspect" && !m.retriedAt)))
    .sort((a, b) => free(a) - free(b) || trackedSides(b).length - trackedSides(a).length || a.window.localeCompare(b.window) || a.date.localeCompare(b.date));
  console.log(`${todo.length} matches to fetch or re-check`);
  let stopped = null;
  for (const m of todo) {
    const before = { box: m.box, spent: ctx.run.spent };
    try {
      await pullMatch(m, ctx);
    } catch (e) {
      if (e instanceof BudgetStop) {
        stopped = e.message;
      } else if (TRANSIENT.test(e.message)) {
        // rate limit, server or network trouble says nothing about the match: stop, count nothing
        stopped = e.message.replace(/ — .*$/, "");
        console.log(`  ! ${m.id} ${m.home.name} v ${m.away.name}: ${stopped} (not counted against the match)`);
      } else {
        m.errors = (m.errors ?? 0) + 1;
        m.lastError = e.message.replace(/\?.*$/, "");
        if (m.errors >= 2) m.box = "no-data";
        console.log(`  ! ${m.id} ${m.home.name} v ${m.away.name}: ${m.lastError}`);
      }
    }
    if (m.box !== before.box || ctx.run.spent !== before.spent) {
      const cost = ctx.run.spent - before.spent;
      console.log(`  ${m.box.padEnd(11)} ${m.date.slice(0, 10)} ${m.window} ${m.home.name} v ${m.away.name} (${m.competition})${cost ? ` · ${cost} req` : " · cache"}`);
    }
    saveState(state);
    if (stopped) break;
  }
  if (stopped) console.log(`  stopped: ${stopped}`);
  const all = {};
  for (const m of state.matches.filter(isFinished)) all[m.box] = (all[m.box] ?? 0) + 1;
  console.log(`\nall finished matches: ${Object.entries(all).map(([k, v]) => `${k} ${v}`).join(" · ")}`);
}

async function pullMatch(m, ctx) {
  const boxPath = `/box-score/${m.id}`;
  const matchEnd = Date.parse(m.date) + 4 * 3600e3;
  if (m.box === "pending") {
    const file = cachePath(boxPath);
    // an answer cached before the final whistle is not the final box score
    const stale = fs.existsSync(file) && fs.statSync(file).mtimeMs < matchEnd;
    const r = await get(boxPath, {}, ctx, { force: stale });
    const v = boxVerdict(r.data, m);
    m.box = v;
    if (v === "ok") return;
    m.emptyAt = new Date(r.at).toISOString();
  }
  if (!m.retriedAt) {
    const due = Date.parse(m.emptyAt) + RETRY_AFTER_MS;
    if (Date.now() < due) return; // asked again once, 48h after the first empty or suspect answer
    const r = await get(boxPath, {}, ctx, { force: true });
    m.retriedAt = nowIso();
    m.box = boxVerdict(r.data, m);
    // suspect after the retry: kept out of the shares until checked by hand ("accepted": true)
    if (m.box === "ok" || m.box === "suspect") return;
  }
  if (m.box === "suspect") return;
  // Still empty after the retry: the lineup gives starts and the squad, not minutes.
  const lpath = `/lineups/${m.id}`;
  const lfile = cachePath(lpath);
  const r = await get(lpath, {}, ctx, { force: fs.existsSync(lfile) && fs.statSync(lfile).mtimeMs < matchEnd });
  const missing = trackedSides(m).filter((s) => !(findSide(readBox(m.id), s)?.players?.length));
  const xiOk = missing.every((s) => (lineupSide(r.data, s)?.initialLineup ?? []).flat().length >= 11);
  m.box = xiOk ? "starts-only" : "no-data";
  m.lineupAt = nowIso();
}

const readBox = (id) => readJson(cachePath(`/box-score/${id}`), null);
const readLineup = (id) => readJson(cachePath(`/lineups/${id}`), null);

// ---------- verify (per-nation completeness) ----------

/**
 * Completeness is checked per competition by list; a tracked nation's match in a competition the
 * list does not page would be missing silently. For nations with a thin window, /last-five-games
 * (1 request each, same allowance) shows what the nation actually played. Anything in the windows
 * that the list lacks is recorded in state.unlisted and printed; `add` puts it in by hand.
 */
async function cmdVerify(ctx) {
  const { state } = ctx;
  const resolve = makeResolver(ctx.nations, state);
  const listedIds = new Set(state.matches.map((m) => m.id));
  const listedLeagues = new Set(Object.keys(state.competitions).map(Number));
  const count = (code, w) => state.matches.filter((m) => isFinished(m) && m.window === w && (m.home.code === code || m.away.code === code)).length;
  const targets = ctx.nations
    .map((n) => ({ n, W1: count(n.code, "W1"), W2: count(n.code, "W2") }))
    .filter((t) => Object.entries(VERIFY_MIN).some(([w, min]) => t[w] < min));
  console.log(`${targets.length} nation(s) with a thin window (< ${VERIFY_MIN.W1} W1 or < ${VERIFY_MIN.W2} W2 finished matches listed): ` +
    targets.map((t) => `${t.n.code} ${t.W1}/${t.W2}`).join(", "));
  // an answer cached before the second window ended cannot show it
  const freshFrom = Date.parse(`${WINDOWS[WINDOWS.length - 1].to}T00:00:00Z`) + 2 * 864e5;
  state.verify ??= {};
  state.unlisted ??= {};
  let stopped = null;
  for (const t of targets) {
    const teamId = state.nationIds[t.n.code]?.[0];
    if (!teamId) {
      console.log(`  ${t.n.name}: no Highlightly team id yet`);
      continue;
    }
    const file = cachePath("/last-five-games", { teamId });
    const stale = fs.existsSync(file) && fs.statSync(file).mtimeMs < freshFrom;
    let r;
    try {
      r = await get("/last-five-games", { teamId }, ctx, { force: stale || ctx.opts.refresh });
    } catch (e) {
      if (e instanceof BudgetStop && ctx.opts.offline) {
        console.log(`  ${t.n.name}: not cached (offline)`);
        continue;
      }
      if (e instanceof BudgetStop || TRANSIENT.test(e.message)) {
        stopped = e.message.replace(/ — .*$/, "");
        break;
      }
      console.log(`  ! ${t.n.name}: ${e.message.replace(/ — .*$/, "")}`);
      continue;
    }
    const games = (Array.isArray(r.data) ? r.data : r.data?.data ?? []).filter((g) => g?.date);
    const oldest = games.map((g) => g.date).sort()[0] ?? null;
    const inWin = games.filter((g) => windowOf(g.date));
    const missing = inWin.filter((g) => !listedIds.has(g.id));
    for (const g of missing) {
      const codes = [resolve(g.homeTeam)?.code, resolve(g.awayTeam)?.code].filter(Boolean);
      state.unlisted[g.id] = {
        ...state.unlisted[g.id], // keeps a "skipped" mark
        id: g.id, date: g.date, leagueId: g.league?.id ?? null, league: g.league?.name ?? "?", season: g.league?.season ?? null,
        listedCompetition: listedLeagues.has(g.league?.id), home: g.homeTeam?.name, away: g.awayTeam?.name,
        status: g.state?.description ?? "", codes, foundFor: t.n.code, foundAt: nowIso(),
      };
    }
    state.verify[t.n.code] = { at: nowIso(), teamId, games: games.length, oldest, inWindows: inWin.length, unlisted: missing.map((g) => g.id) };
    const reach = oldest && oldest.slice(0, 10) > WINDOWS[0].from ? ` · last five reach back only to ${oldest.slice(0, 10)}: W1 partly unchecked` : "";
    console.log(`  ${t.n.name.padEnd(20)} listed W1 ${t.W1} W2 ${t.W2} · last five: ${inWin.length} in the windows${r.cached ? " (cache)" : ""}` +
      (missing.length
        ? ` · NOT LISTED: ${missing.map((g) => `${g.id} ${g.date.slice(0, 10)} ${g.homeTeam?.name} v ${g.awayTeam?.name} (${g.league?.name}${listedLeagues.has(g.league?.id) ? ", a listed competition" : ""})`).join("; ")}`
        : " · none missing") + reach);
  }
  saveState(state);
  if (stopped) console.log(`  stopped: ${stopped} — run verify again later`);
}

/** add <matchId> competitive|friendly|skip: a match verify found goes into the list (pending), or is set aside. */
function cmdAdd(ctx, id, type) {
  const { state } = ctx;
  const u = state.unlisted?.[id];
  if (!u) throw new Error(`match ${id} is not among the matches verify found (status lists them)`);
  if (type === "skip") {
    u.skipped = nowIso();
    saveState(state);
    console.log(`skipped ${u.date.slice(0, 10)} ${u.home} v ${u.away} (${u.league}): not counted, no longer blocks derive`);
    return;
  }
  if (!["competitive", "friendly"].includes(type)) throw new Error("say competitive, friendly or skip");
  if (state.matches.some((m) => m.id === u.id)) throw new Error(`match ${id} is already listed`);
  // the full match object is in the cached /last-five-games answer of the nation it was found for
  const lf = readJson(cachePath("/last-five-games", { teamId: state.verify?.[u.foundFor]?.teamId }), []);
  const g = (Array.isArray(lf) ? lf : lf?.data ?? []).find((x) => x.id === u.id);
  if (!g) throw new Error(`match ${id} is no longer in the cached /last-five-games answer; run verify again`);
  const byId = new Map(state.matches.map((m) => [m.id, m]));
  const c = { id: u.leagueId, name: u.league, type };
  const r = addMatch(byId, g, c, u.season, makeResolver(ctx.nations, state));
  if (r !== "kept") throw new Error(`match ${id} not added (${r})`);
  byId.get(u.id).addedBy = `verify (${u.foundFor}), by hand ${nowIso().slice(0, 10)}`;
  state.matches = [...byId.values()];
  saveState(state);
  console.log(`added ${u.date.slice(0, 10)} ${u.home} v ${u.away} (${u.league}, ${type}) — pending; run pull`);
}

// ---------- birth dates ----------

const FD_COMPETITIONS = ["WC", "PL", "ELC", "PD", "BL1", "SA", "FL1", "DED", "PPL", "BSA", "CL"];
let lastFd = 0;

/** football-data.org free tier (10 requests/minute). Answers cached in the gitignored cache. */
async function fd(pathname, opts) {
  fs.mkdirSync(FD_CACHE, { recursive: true });
  const file = path.join(FD_CACHE, `${pathname.replace(/[^a-z0-9]+/gi, "_")}.json`);
  if (!opts.refresh && fs.existsSync(file)) return { data: JSON.parse(fs.readFileSync(file, "utf8")), cached: true };
  if (opts.offline) throw new Error("not cached (offline run)");
  const key = process.env.FOOTBALL_DATA_API_KEY;
  if (!key) throw new Error("FOOTBALL_DATA_API_KEY is not set in .env.local");
  for (let attempt = 0; attempt < 2; attempt++) {
    const wait = lastFd + 6500 - Date.now();
    if (wait > 0) await new Promise((r) => setTimeout(r, wait));
    lastFd = Date.now();
    const res = await fetch(`https://api.football-data.org/v4/${pathname}`, { headers: { "X-Auth-Token": key } });
    if (res.status === 429 && attempt === 0) {
      await new Promise((r) => setTimeout(r, 61_000));
      continue;
    }
    if (!res.ok) throw new Error(`football-data ${res.status} ${res.statusText} for ${pathname}`);
    const data = await res.json();
    fs.writeFileSync(file, JSON.stringify(data));
    return { data, cached: false };
  }
  throw new Error(`football-data rate limit for ${pathname}`);
}

async function footballDataPool(ctx) {
  const nationOf = nationNameIndex(ctx.nations);
  const pool = new Map();
  const wcSquads = {};
  let calls = 0;
  for (const comp of FD_COMPETITIONS) {
    let r;
    try {
      r = await fd(`competitions/${comp}/teams?season=2026`, ctx.opts);
    } catch (e) {
      console.log(`  football-data ${comp}: ${e.message}`);
      continue;
    }
    if (!r.cached) calls++;
    for (const t of r.data.teams ?? []) {
      const teamNation = comp === "WC" ? nationOf(t.name) : null;
      if (teamNation) wcSquads[teamNation.code] = (t.squad ?? []).map((p) => p.dateOfBirth?.slice(0, 10)).filter(Boolean);
      for (const p of t.squad ?? []) {
        if (!p.dateOfBirth || !p.name) continue;
        const rec = pool.get(p.id) ?? { fdId: p.id, name: p.name, dob: p.dateOfBirth.slice(0, 10), codes: new Set(), srcs: new Set() };
        if (teamNation) rec.codes.add(teamNation.code);
        const nat = nationOf(p.nationality);
        if (nat) rec.codes.add(nat.code);
        rec.srcs.add(comp);
        pool.set(p.id, rec);
      }
    }
  }
  return { pool: [...pool.values()], wcSquads, calls };
}

/** Every player a tracked nation named in a fetched match: Highlightly id → name, nation, minutes. */
function collectPlayers(state) {
  const players = new Map();
  const touch = (p, code, minutes) => {
    const rec = players.get(p.id) ?? { id: p.id, name: p.name, fullName: p.fullName ?? null, code, minutes: 0, entries: 0, codes: new Set() };
    rec.fullName ??= p.fullName ?? null;
    rec.minutes += minutes;
    rec.entries++;
    rec.codes.add(code);
    players.set(p.id, rec);
  };
  for (const m of state.matches.filter(isFinished)) {
    const box = m.box === "pending" ? null : readBox(m.id);
    const lu = ["starts-only", "no-data"].includes(m.box) ? readLineup(m.id) : null;
    for (const side of trackedSides(m)) {
      const b = findSide(box, side);
      if (b?.players?.length) {
        for (const p of b.players) touch(p, side.code, p.minutesPlayed ?? 0);
      } else if (lu) {
        const l = lineupSide(lu, side);
        for (const p of [...(l?.initialLineup ?? []).flat(), ...(l?.substitutes ?? [])]) touch(p, side.code, 0);
      }
    }
  }
  return players;
}

/**
 * Attach a football-data birth date to a Highlightly player, strictly:
 *   exact name → word-subset (the display surname must be among the words) → initial + surname
 *   confirmed by the full name; inside the player's own nation first, then exact full names anywhere
 *   (dual nationals). Two different birth dates at the first tier that hits → no match.
 */
function matchPerson(p, poolByCode, pool) {
  const pn = nameParts(p.name);
  const pf = nameParts(p.fullName);
  const surname = pn.words[pn.words.length - 1];
  const same = (a, b) => a && b && fold(a).replace(/[^a-z]+/g, " ").trim() === fold(b).replace(/[^a-z]+/g, " ").trim();
  const tiers = [
    ["exact", (c) => same(c.name, p.name) || same(c.name, p.fullName)],
    [
      "words",
      (c) => {
        const cw = nameParts(c.name).words;
        if (cw.length < 2 || !surname) return false;
        // all football-data words inside the short display name ("Pau Cubarsí" ⊂ "Pau Cubarsí Paredes")
        if (!pn.initial && cw.every((w) => pn.words.includes(w))) return true;
        // otherwise the display surname must be among the words (long full names share common words)
        if (!cw.includes(surname)) return false;
        return (
          cw.every((w) => pf.words.includes(w)) ||
          (!pn.initial && pn.words.length >= 2 && pn.words.every((w) => cw.includes(w))) ||
          (pf.words.length >= 2 && pf.words.every((w) => cw.includes(w)))
        );
      },
    ],
    [
      "initial",
      (c) => {
        if (!pn.initial || !surname) return false;
        const cw = nameParts(c.name).words;
        if (cw.length < 2 || cw[0][0] !== pn.initial || cw[cw.length - 1] !== surname) return false;
        return pf.words.length < 2 || pf.words.includes(cw[0]);
      },
    ],
  ];
  const distinct = (cs) => [...new Map(cs.map((c) => [c.dob, c])).values()];
  const local = poolByCode.get(p.code) ?? [];
  for (const [how, test] of tiers) {
    const hits = distinct(local.filter(test));
    // a one-word name ("Danilo") cannot be confirmed by the full name: used, but listed for a spot check
    if (hits.length === 1) return { pick: hits[0], how: how === "exact" && nameParts(hits[0].name).words.length < 2 ? "exact (one word)" : how };
    if (hits.length > 1) return { pick: null, how: `ambiguous (${how})`, candidates: hits };
  }
  const full = pf.words.length >= 2 ? p.fullName : !pn.initial && pn.words.length >= 2 ? p.name : null;
  if (full) {
    const hits = distinct(pool.filter((c) => nameParts(c.name).words.length >= 2 && same(c.name, full)));
    if (hits.length === 1) return { pick: hits[0], how: "exact, other nationality" };
    if (hits.length > 1) return { pick: null, how: "ambiguous (other nationality)", candidates: hits };
  }
  return { pick: null, how: "none", candidates: [] };
}

function loadIdentity() {
  const id = readJson(IDENTITY_FILE, { players: {} });
  const manual = readJson(MANUAL_FILE, {});
  for (const [k, dob] of Object.entries(manual)) {
    if (/^\d{4}-\d{2}-\d{2}$/.test(String(dob))) id.players[k] = { ...(id.players[k] ?? {}), dob, source: "manual" };
  }
  return id;
}

async function cmdBirthdates(ctx) {
  const { state, opts } = ctx;
  const players = collectPlayers(state);
  if (!players.size) {
    console.log("No fetched matches yet — run pull first.");
    return;
  }
  console.log(`football-data squads (cached after the first call; ${FD_COMPETITIONS.join(", ")})`);
  const { pool, calls } = await footballDataPool(ctx);
  console.log(`  ${pool.length} players with a birth date · ${calls} football-data call(s) this run`);
  const poolByCode = new Map();
  for (const c of pool) for (const code of c.codes) (poolByCode.get(code) ?? poolByCode.set(code, []).get(code)).push(c);

  const identity = loadIdentity();
  const review = [];
  const how = {};
  for (const p of players.values()) {
    const have = identity.players[p.id];
    if (have?.dob && have.source !== "football-data") continue; // manual / Highlightly by id win
    const r = matchPerson(p, poolByCode, pool);
    if (r.pick) {
      identity.players[p.id] = { dob: r.pick.dob, source: "football-data", how: r.how, code: p.code, name: p.name };
      how[r.how] = (how[r.how] ?? 0) + 1;
      if (r.how !== "exact") review.push({ hlId: p.id, name: p.name, fullName: p.fullName, nation: p.code, minutes: p.minutes, matchedTo: r.pick.name, dob: r.pick.dob, how: r.how, check: "spot-check" });
    } else if (r.candidates.length) {
      review.push({ hlId: p.id, name: p.name, fullName: p.fullName, nation: p.code, minutes: p.minutes, how: r.how, candidates: r.candidates.map((c) => `${c.name} ${c.dob}`), check: "ambiguous → /players/{id}" });
    }
    if (p.codes.size > 1) review.push({ hlId: p.id, name: p.name, nation: [...p.codes].join("/"), check: "named by two nations" });
  }
  console.log(`  matched by name: ${Object.entries(how).map(([k, v]) => `${k} ${v}`).join(" · ") || "0"}`);

  // Nations below either gate first (minutes, or squad places — where 0-minute call-ups, often the
  // youngest, count), so a budget stop never leaves the "called" numbers short; then by minutes.
  const gates = new Map(
    aggregate(state, ctx.nations, identity.players).map((a) => [
      a.nation.code,
      { minutes: a.minutes > 0 && a.knownMinutes / a.minutes < DOB_COVERAGE, entries: a.entries > 0 && a.knownEntries / a.entries < DOB_COVERAGE },
    ]),
  );
  const helps = (p) => [...p.codes].some((c) => gates.get(c)?.entries || (gates.get(c)?.minutes && p.minutes > 0));
  const queue = [...players.values()]
    .filter((p) => !identity.players[p.id]?.dob && !identity.players[p.id]?.checked)
    .sort((a, b) => helps(b) - helps(a) || b.minutes - a.minutes || b.entries - a.entries);
  let looked = 0;
  let stopped = null;
  if (opts.noHl) {
    console.log(`  Highlightly lookups skipped (--no-hl): ${queue.length} players queued (${queue.filter(helps).length} for nations below a gate)`);
  } else {
    for (const p of queue) {
      try {
        const { data } = await get(`/players/${p.id}`, {}, ctx);
        const prof = (Array.isArray(data) ? data[0] : data)?.profile;
        const dob = dmyToIso(prof?.birthDate);
        identity.players[p.id] = dob
          ? { dob, source: "highlightly", how: "player id", code: p.code, name: p.name }
          : { dob: null, checked: true, source: "highlightly", how: "no birth date", code: p.code, name: p.name };
        looked++;
        if (looked % 10 === 0) writeJson(IDENTITY_FILE, { ...identity, updatedAt: nowIso() }); // survive a crash
      } catch (e) {
        if (e instanceof BudgetStop || TRANSIENT.test(e.message)) {
          stopped = e.message.replace(/ — .*$/, "");
          break;
        }
        console.log(`  ! /players/${p.id}: ${e.message.replace(/ — .*$/, "")}`); // asked again next run
      }
    }
    console.log(`  Highlightly /players/{id}: ${looked} looked up${stopped ? ` — stopped: ${stopped}` : ""}`);
  }
  identity.updatedAt = nowIso();
  writeJson(IDENTITY_FILE, identity);
  writeJson(REVIEW_FILE, { updatedAt: nowIso(), note: "private: per-player matching to check by hand", items: review });

  const agg = aggregate(state, ctx.nations, identity.players);
  const missing = [...players.values()].filter((p) => !identity.players[p.id]?.dob);
  const totalMin = agg.reduce((s, a) => s + a.minutes, 0);
  const knownMin = agg.reduce((s, a) => s + a.knownMinutes, 0);
  console.log(`\nplayers named: ${players.size} · with a birth date: ${players.size - missing.length} · still missing: ${missing.length} ` +
    `(${missing.filter((p) => p.minutes > 0).length} of them played)`);
  console.log(`minutes with a known birth date: ${pct(knownMin, totalMin) ?? "–"}% overall`);
  const short = agg.filter((a) => a.minutes && a.knownMinutes / a.minutes < DOB_COVERAGE).sort((a, b) => a.knownMinutes / a.minutes - b.knownMinutes / b.minutes);
  if (short.length) console.log(`below ${DOB_COVERAGE * 100}% of minutes: ${short.map((a) => `${a.nation.code} ${pct(a.knownMinutes, a.minutes)}%`).join(", ")}`);
  const shortPlaces = agg.filter((a) => a.entries && a.knownEntries / a.entries < DOB_COVERAGE).sort((a, b) => a.knownEntries / a.entries - b.knownEntries / b.entries);
  if (shortPlaces.length) console.log(`below ${DOB_COVERAGE * 100}% of squad places: ${shortPlaces.map((a) => `${a.nation.code} ${pct(a.knownEntries, a.entries)}%`).join(", ")}`);
  console.log(`private files: ${path.relative(ROOT, IDENTITY_FILE)}, ${path.relative(ROOT, REVIEW_FILE)} (${review.length} to check)` +
    ` · hand-checked dates go in ${path.relative(ROOT, MANUAL_FILE)} as {"<highlightly id>": "YYYY-MM-DD"}`);
}

// ---------- aggregate / status / derive ----------

function aggregate(state, nations, dobs) {
  const per = new Map(
    nations.map((n) => [
      n.code,
      {
        nation: n, listed: 0, byType: { competitive: 0, friendly: 0 }, byWindow: { W1: 0, W2: 0 },
        withMinutes: 0, startsOnly: 0, noData: 0, noDataErrors: 0, pending: 0, notPlayed: 0, windowsWithMinutes: new Set(),
        minutes: 0, knownMinutes: 0, u21Minutes: 0, u23Minutes: 0, ageMinutes: 0,
        entries: 0, knownEntries: 0, u21Entries: 0, squadAges: [], xiAges: [], xiSkipped: 0,
        u21Used: new Set(), u21Called: new Set(), suspect: [], noBench: [],
      },
    ]),
  );
  for (const m of state.matches) {
    for (const side of trackedSides(m)) {
      const a = per.get(side.code);
      if (!isFinished(m)) {
        a.notPlayed++;
        continue;
      }
      a.listed++;
      a.byType[m.type]++;
      a.byWindow[m.window]++;
      const box = m.box === "pending" ? null : findSide(readBox(m.id), side);
      if (box?.players?.length) {
        // checked here as well as in pull, so answers fetched before the check get it too
        const chk = sideCheck(box.players);
        const label = `${m.date.slice(0, 10)} ${m.home.name} v ${m.away.name} (${m.id})`;
        if (!chk.ok && !m.accepted) {
          a.suspect.push(`${label}: ${chk.why.join(", ")} — ` +
            (m.box === "suspect" && !m.retriedAt && m.emptyAt
              ? `asked again from ${new Date(Date.parse(m.emptyAt) + RETRY_AFTER_MS).toISOString().slice(0, 16)}Z`
              : m.box === "suspect" ? `check by hand, then "accepted": true on the match` : "re-checked by the next pull"));
          continue; // kept out of the shares
        }
        if (!chk.unused) a.noBench.push(label);
        a.withMinutes++;
        a.windowsWithMinutes.add(m.window);
        const xi = [];
        for (const p of box.players) {
          const min = p.minutesPlayed ?? 0;
          const dob = dobs[p.id]?.dob;
          a.minutes += min;
          a.entries++;
          if (!p.isSubstitute) xi.push(dob ?? null);
          if (!dob) continue;
          const age = ageOn(dob, m.date);
          const dec = decimalAge(dob, m.date);
          a.knownMinutes += min;
          a.ageMinutes += dec * min;
          a.knownEntries++;
          a.squadAges.push(dec);
          if (age < 21) {
            a.u21Minutes += min;
            a.u21Entries++;
            a.u21Called.add(p.id);
            if (min > 0) a.u21Used.add(p.id);
          }
          if (age < 23) a.u23Minutes += min;
        }
        if (xi.length === 11 && xi.every(Boolean)) a.xiAges.push(mean(xi.map((d) => decimalAge(d, m.date))));
        else a.xiSkipped++;
      } else if (m.box === "starts-only") {
        const l = lineupSide(readLineup(m.id), side);
        const xiPlayers = (l?.initialLineup ?? []).flat();
        a.startsOnly++;
        for (const p of [...xiPlayers, ...(l?.substitutes ?? [])]) {
          const dob = dobs[p.id]?.dob;
          a.entries++;
          if (!dob) continue;
          a.knownEntries++;
          a.squadAges.push(decimalAge(dob, m.date));
          if (ageOn(dob, m.date) < 21) {
            a.u21Entries++;
            a.u21Called.add(p.id);
          }
        }
        const xi = xiPlayers.map((p) => dobs[p.id]?.dob ?? null);
        if (xi.length === 11 && xi.every(Boolean)) a.xiAges.push(mean(xi.map((d) => decimalAge(d, m.date))));
        else a.xiSkipped++;
      } else if (m.box === "no-data") {
        a.noData++;
        if (m.lastError) a.noDataErrors++;
      } else {
        a.pending++; // not fetched yet, or empty and waiting for its 48h retry
      }
    }
  }
  return [...per.values()];
}

function cmdStatus(ctx) {
  const { state } = ctx;
  const identity = loadIdentity();
  const agg = aggregate(state, ctx.nations, identity.players);
  console.log("Competitions:");
  for (const c of [...COMPETITIONS, ...EXTRA_COMPETITIONS]) {
    const rec = state.competitions[c.id];
    if (!rec && EXTRA_COMPETITIONS.includes(c)) continue;
    const n = state.matches.filter((m) => m.competitionId === c.id).length;
    console.log(`  ${c.name.padEnd(24)} ${rec ? `${rec.done ? "complete" : "INCOMPLETE"} · season ${rec.season ?? "–"} · ${rec.method ?? "–"} · ${n} matches` : "not listed yet"}` +
      (rec?.note ? ` · ${rec.note}` : ""));
  }
  const fin = state.matches.filter(isFinished);
  const box = {};
  for (const m of fin) box[m.box] = (box[m.box] ?? 0) + 1;
  console.log(`\nMatches: ${state.matches.length} listed · ${fin.length} finished · ${Object.entries(box).map(([k, v]) => `${k} ${v}`).join(" · ")}`);
  const waiting = fin.filter((m) => ["empty", "partial", "suspect"].includes(m.box) && !m.retriedAt);
  if (waiting.length) {
    console.log(`Empty or suspect, waiting for the 48h retry: ${waiting.map((m) => `${m.home.name} v ${m.away.name} (${new Date(Date.parse(m.emptyAt) + RETRY_AFTER_MS).toISOString().slice(0, 16)}Z)`).join("; ")}`);
  }
  const errored = fin.filter((m) => m.box === "no-data" && m.lastError);
  if (errored.length) console.log(`No data after errors (pull --retry-nodata asks again): ${errored.map((m) => `${m.home.name} v ${m.away.name}: ${m.lastError}`).join("; ")}`);
  const multi = Object.entries(state.nationIds ?? {}).filter(([, ids]) => ids.length > 1);
  if (multi.length) console.log(`Nations seen under more than one team id: ${multi.map(([c, ids]) => `${c} ${ids.join("/")}`).join(", ")}`);
  const suspect = agg.flatMap((a) => a.suspect.map((s) => `${a.nation.code} ${s}`));
  if (suspect.length) console.log(`Suspect box-score sides (kept out of the shares):\n${suspect.map((s) => `  ${s}`).join("\n")}`);
  const noBench = agg.flatMap((a) => a.noBench.map((s) => `${a.nation.code} ${s}`));
  if (noBench.length) console.log(`Warning — no 0-minute sub listed, the bench is probably missing (squad-place shares too low):\n${noBench.map((s) => `  ${s}`).join("\n")}`);
  const unlisted = Object.values(state.unlisted ?? {}).filter((u) => !u.skipped && !state.matches.some((m) => m.id === u.id));
  if (unlisted.length) {
    console.log(`Found by verify, not in the list (add <id> competitive|friendly|skip after a look):\n` +
      unlisted.map((u) => `  ${u.id} ${u.date.slice(0, 10)} ${u.home} v ${u.away} · ${u.league} (${u.leagueId}) · ${u.status}`).join("\n"));
  }

  console.log(`\n${"Nation".padEnd(22)} Conf      W1 W2 comp fr | box st- none sus pend |   DOB% places  min`);
  for (const a of agg.sort((x, y) => x.nation.conf.localeCompare(y.nation.conf) || x.nation.name.localeCompare(y.nation.name))) {
    const dob = a.minutes ? `${pct(a.knownMinutes, a.minutes)}%` : "–";
    const places = a.entries ? `${pct(a.knownEntries, a.entries)}%` : "–";
    console.log(
      `${(a.nation.name + (a.nation.wc ? "" : " *")).padEnd(22)} ${a.nation.conf.padEnd(9)} ${String(a.byWindow.W1).padStart(2)} ${String(a.byWindow.W2).padStart(2)} ` +
        `${String(a.byType.competitive).padStart(4)} ${String(a.byType.friendly).padStart(2)} | ${String(a.withMinutes).padStart(3)} ${String(a.startsOnly).padStart(3)} ` +
        `${String(a.noData).padStart(4)} ${String(a.suspect.length).padStart(3)} ${String(a.pending).padStart(4)} | ${dob.padStart(6)} ${places.padStart(6)} ${a.minutes}`,
    );
  }
  console.log("  * extra nation (not at the World Cup) · box = with minutes · st- = starts only · none = no data · sus = suspect side · " +
    "pend = to fetch / waiting · DOB% = minutes with a birth date · places = squad places with a birth date");
  const totalSpend = Object.values(state.spend ?? {}).reduce((s, x) => s + x, 0);
  console.log(`\nThis line has spent ${totalSpend} Highlightly requests in all (${Object.entries(state.spend ?? {}).map(([d, n]) => `${d}: ${n}`).join(", ") || "none"})`);
  printBudget(ctx);
}

function cmdDerive(ctx) {
  const { state } = ctx;
  const identity = loadIdentity();
  const agg = aggregate(state, ctx.nations, identity.players);
  const wcFile = path.join(FD_CACHE, "competitions_WC_teams_season_2026.json");
  const wc = readJson(wcFile, null);
  const nationOf = nationNameIndex(ctx.nations);
  const wcAge = {};
  for (const t of wc?.teams ?? []) {
    const n = nationOf(t.name);
    const ages = (t.squad ?? []).filter((p) => p.dateOfBirth).map((p) => decimalAge(p.dateOfBirth.slice(0, 10), `${WC_SQUAD_DATE}T00:00:00Z`));
    if (n && ages.length) wcAge[n.code] = mean(ages);
  }

  const global = [];
  for (const c of COMPETITIONS) {
    const rec = state.competitions[c.id];
    if (!rec?.done) global.push(`${c.name}: list ${rec ? "incomplete" : "not built"}`);
  }
  if (!state.matches.some((m) => m.window === "W1" && m.box === "ok")) global.push("no W1 (Sep/Oct) box scores yet — a Nov-only version is not published (§5.1 fallback)");

  const rows = [];
  const missing = [];
  for (const a of agg) {
    const why = [];
    if (!a.listed) why.push(a.notPlayed ? "no finished match in the windows" : "no match listed");
    if (a.pending) why.push(`${a.pending} match(es) still to fetch or waiting for the retry`);
    if (a.noData) why.push(`${a.noData} match(es) with no data` + (a.noDataErrors ? ` (${a.noDataErrors} after errors: pull --retry-nodata)` : ""));
    if (a.suspect.length) why.push(`${a.suspect.length} suspect box-score side(s) (see status)`);
    if (a.listed && a.withMinutes < MIN_MATCHES_WITH_MINUTES) why.push(`${a.withMinutes} match(es) with minutes (< ${MIN_MATCHES_WITH_MINUTES})`);
    // §5.1: no Nov-only numbers, per nation as well as for the dataset
    const noMinutes = WINDOWS.filter((w) => !a.windowsWithMinutes.has(w.key)).map((w) => w.key);
    if (a.listed && noMinutes.length) why.push(`no minutes in ${noMinutes.join("+")}`);
    if (a.minutes && a.knownMinutes / a.minutes < DOB_COVERAGE) why.push(`birth dates cover ${pct(a.knownMinutes, a.minutes)}% of minutes (< ${DOB_COVERAGE * 100}%)`);
    // the "called" numbers count every squad place, 0-minute call-ups included
    if (a.entries && a.knownEntries / a.entries < DOB_COVERAGE) why.push(`birth dates cover ${pct(a.knownEntries, a.entries)}% of squad places (< ${DOB_COVERAGE * 100}%)`);
    const thin = Object.entries(VERIFY_MIN).filter(([w, n]) => a.byWindow[w] < n).map(([w]) => w);
    if (a.listed && thin.length && !state.verify?.[a.nation.code]) why.push(`thin ${thin.join("+")} list not cross-checked (run verify)`);
    const open = Object.values(state.unlisted ?? {}).filter((u) => u.codes?.includes(a.nation.code) && isFinished(u) && !u.skipped && !state.matches.some((m) => m.id === u.id));
    if (open.length) why.push(`${open.length} match(es) found by verify and not in the list (status; add <id> competitive|friendly|skip)`);
    if (why.length || global.length) {
      missing.push({ nation: a.nation.name, code: a.nation.code, why });
      continue;
    }
    rows.push({
      nation: a.nation.name,
      code: a.nation.code,
      confederation: a.nation.conf,
      worldCup: a.nation.wc,
      matches: a.listed,
      competitive: a.byType.competitive,
      friendly: a.byType.friendly,
      matchesW1: a.byWindow.W1,
      matchesW2: a.byWindow.W2,
      matchesWithMinutes: a.withMinutes,
      matchesStartsOnly: a.startsOnly,
      matchesNoData: a.noData,
      minutes: a.minutes,
      u21SharePct: pct(a.u21Minutes, a.minutes),
      u23SharePct: pct(a.u23Minutes, a.minutes),
      unknownDobPct: pct(a.minutes - a.knownMinutes, a.minutes),
      unknownEntriesPct: pct(a.entries - a.knownEntries, a.entries),
      minutesWeightedAge: r2(a.knownMinutes ? a.ageMinutes / a.knownMinutes : null),
      avgStartingXiAge: r2(mean(a.xiAges)),
      youngestStartingXiAge: r2(a.xiAges.length ? Math.min(...a.xiAges) : null),
      xiMatchesCounted: a.xiAges.length,
      u21CalledSharePct: pct(a.u21Entries, a.entries),
      u21PlayedSharePct: pct(a.u21Minutes, a.minutes),
      u21PlayersCalled: a.u21Called.size,
      u21PlayersUsed: a.u21Used.size,
      worldCupSquadAge: r2(wcAge[a.nation.code] ?? null),
      windowSquadAge: r2(mean(a.squadAges)),
      debutantsU21: null,
    });
  }

  if (global.length) {
    console.log("Not derived — dataset-level gaps:");
    for (const g of global) console.log(`  - ${g}`);
  }
  if (rows.length) {
    writeJson(NATIONS_FILE, {
      about: "Talent vs Trust per-nation aggregates (derived; no player data). Built by scripts/talent-vs-trust.mjs derive.",
      generatedAt: nowIso(),
      windows: WINDOWS,
      definitions: {
        age: "age on the match day (UTC); U21 = under 21 on the day, U23 = under 23",
        shares: "share of the team's own box-score minutes; unknown birth dates count in the total (shares are a floor; unknownDobPct is the most they could move)",
        u21CalledSharePct: "U21 share of matchday-squad places (everyone listed in the box score or lineup, used or not); unknownEntriesPct is the share of places with no birth date",
        startsOnly: "box score empty after a 48h retry: lineup used for XI age and squad share, no minutes",
        worldCupSquadAge: `mean age of the football-data World Cup squad on ${WC_SQUAD_DATE}`,
        windowSquadAge: "mean age of matchday-squad places in the two windows",
        debutantsU21: "placeholder — first caps come from Wikipedia/federation pages, each named debut checked against a second source",
        thresholds: `≥${DOB_COVERAGE * 100}% of minutes and of squad places with a birth date, no pending, no-data or suspect match, ` +
          `≥${MIN_MATCHES_WITH_MINUTES} matches with minutes and minutes in both windows, all §5.1 lists complete, thin lists cross-checked`,
      },
      nations: rows.sort((a, b) => b.u21SharePct - a.u21SharePct),
    });
    console.log(`wrote ${rows.length} nation rows → ${path.relative(ROOT, NATIONS_FILE)}`);
  } else {
    console.log("nothing written — no nation meets the thresholds yet");
  }
  if (missing.length) {
    console.log(`\n${missing.length} nation(s) not ready:`);
    for (const m of missing) console.log(`  ${m.nation.padEnd(22)} ${m.why.join("; ") || "(dataset-level gaps above)"}`);
  }
}

// ---------- CLI ----------

export { matchPerson, nameParts, aggregate, loadNations, footballDataPool, collectPlayers };

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
const argv = isMain ? process.argv.slice(2) : [];
const cmd = argv[0];
const flag = (n) => argv.includes(`--${n}`);
function num(n, def) {
  const i = argv.indexOf(`--${n}`);
  if (i < 0) return def;
  const v = Number(argv[i + 1]);
  if (!Number.isFinite(v) || v < 0) throw new Error(`--${n} needs a number`);
  return v;
}

if (isMain) try {
  const override = flag("override");
  const dayMax = num("day-max", null);
  if (dayMax != null && dayMax > LINE_MAX && !override) {
    console.log(`--day-max ${dayMax} clamped to ${LINE_MAX}: the line's hard rule (docs §2.3); --override lifts it`);
  }
  const opts = {
    max: num("max", Infinity),
    dayMax, // null: keep today's stored rule (default ${LINE_MAX}); see dayRule()
    reserve: num("reserve", null),
    override,
    extra: flag("extra"),
    offline: flag("offline"),
    noHl: flag("no-hl"),
    refresh: flag("refresh"),
    retryNoData: flag("retry-nodata"),
  };
  const state = loadState();
  const ctx = { opts, state, nations: loadNations(), run: { spent: 0 } };
  const network = { list: cmdList, pull: cmdPull, birthdates: cmdBirthdates, verify: cmdVerify };
  if (network[cmd]) {
    dayRule(ctx); // store today's rule before the first request, so a later bare run inherits it
    try {
      await network[cmd](ctx);
    } finally {
      // runs even when the command throws: the tally, the rule and the run record are kept
      const b = budgetToday();
      state.runs.push({ at: nowIso(), cmd: argv.join(" "), spent: ctx.run.spent, counterAfter: `${b.count}/${b.cap} ${b.date}` });
      saveState(state);
      printBudget(ctx);
    }
  } else if (cmd === "add") {
    cmdAdd(ctx, Number(argv[1]), argv[2]);
  } else if (cmd === "status") {
    cmdStatus(ctx);
  } else if (cmd === "derive") {
    cmdDerive(ctx);
  } else {
    console.log("Usage: node scripts/talent-vs-trust.mjs (list [--extra] | pull [--max N] [--retry-nodata] | birthdates [--no-hl] | verify |\n" +
      "       add <matchId> competitive|friendly|skip | status | derive)\n" +
      `       budget flags for list/pull/birthdates/verify: --day-max N (stored per day, strictest wins, at most ${LINE_MAX}) ` +
      "--reserve N (30 automatic on Mon/Thu) --max N --offline --override");
  }
} catch (e) {
  console.error(`error: ${e.message}`);
  process.exitCode = 1;
}
