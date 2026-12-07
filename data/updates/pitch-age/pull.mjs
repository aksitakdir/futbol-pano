#!/usr/bin/env node
/**
 * pitch-age pull — data line for the Tactics Lab piece "Bench Age vs Pitch Age"
 * (data-line Kart 7, pulled forward to Sat 26 Dec 2026; owner OK 6 Dec 2026).
 *
 * Box scores for every league match of the 2026/27 season (2026 for the Brasileirão)
 * played up to CUTOFF, in five leagues: Premier League, Serie A, Ligue 1, Eredivisie,
 * Brasileirão. Pilot (6 Dec): 76/78 sides clean; see pilot-2026-12-06.txt.
 *
 *   node data/updates/pitch-age/pull.mjs list [--refresh]   season match lists (cached 24h; --refresh asks again)
 *   node data/updates/pitch-age/pull.mjs pull [--max N]     box scores, within the day's allowance
 *   node data/updates/pitch-age/pull.mjs status
 *
 * BUDGET (shared Highlightly plan, cap 600/day, Dictumus watches the total):
 *   this line spends at most DAY_MAX a UTC day, never leaves fewer than FLOOR requests in the
 *   global counter, and keeps RESERVE free on Mon/Thu (the evening freshness diffs).
 * DATA RULES: raw answers stay in data/highlightly-cache/ (gitignored). The state file with
 *   Highlightly ids lives in data/highlightly-cache/pitch-age/ for the same reason (public repo).
 *   Only per-club aggregates may ever be written outside the cache.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { hl, cachePath, budgetToday } from "../../../scripts/highlightly.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const DIR = path.join(ROOT, "data/highlightly-cache/pitch-age");
const STATE = path.join(DIR, "state.json");
const CUTOFF = "2026-12-06T23:59:59Z"; // dated snapshot: the season up to Sun 6 Dec 2026 (owner, 6 Dec)
const DAY_MAX = 200; // no daily task: runs when the owner writes, so a bigger share per run
const FLOOR = 40;
const RESERVE_MON_THU = 30;
const PAGE = 100;
const LEAGUES = [
  { code: "PL", id: 33973, name: "Premier League", season: 2026 },
  { code: "SA", id: 115669, name: "Serie A", season: 2026 },
  { code: "FL1", id: 52695, name: "Ligue 1", season: 2026 },
  { code: "DED", id: 75672, name: "Eredivisie", season: 2026 },
  { code: "BSA", id: 61205, name: "Brasileirão", season: 2026 },
];

fs.mkdirSync(DIR, { recursive: true });
const state = fs.existsSync(STATE) ? JSON.parse(fs.readFileSync(STATE, "utf8")) : { matches: {}, days: {}, lists: {} };
const save = () => fs.writeFileSync(STATE, JSON.stringify(state, null, 1));
const today = () => new Date().toISOString().slice(0, 10);
const args = process.argv.slice(2);
const cmd = args[0];
const flag = (f) => args.includes(f);
const opt = (f, d) => (args.includes(f) ? Number(args[args.indexOf(f) + 1]) : d);

function allowance() {
  const b = budgetToday();
  const spent = state.days[today()] ?? 0;
  const dow = new Date().getUTCDay();
  const reserve = dow === 1 || dow === 4 ? RESERVE_MON_THU : 0;
  return Math.max(0, Math.min(DAY_MAX - spent, b.cap - b.count - FLOOR - reserve));
}
async function get(pathname, params, opts) {
  const before = budgetToday().count;
  const r = await hl(pathname, params, opts);
  const used = budgetToday().count - before;
  if (used > 0) { state.days[today()] = (state.days[today()] ?? 0) + used; save(); }
  return r;
}
const isFinished = (m) => /finished/i.test(m.state ?? "");

async function cmdList() {
  for (const L of LEAGUES) {
    let total = null, seen = 0;
    for (let offset = 0; ; offset += PAGE) {
      if (allowance() < 1 && !fs.existsSync(cachePath("/matches", { leagueId: L.id, season: L.season, limit: PAGE, offset }))) {
        console.log("  stopped: no allowance left today"); save(); return;
      }
      const page = await get("/matches", { leagueId: L.id, season: L.season, limit: PAGE, offset }, flag("--refresh") ? { maxAgeMs: 0 } : {});
      const list = page?.data ?? [];
      total = page?.pagination?.totalCount ?? list.length;
      for (const m of list) {
        if (!m.date || m.date > CUTOFF) continue;
        const prev = state.matches[m.id] ?? {};
        state.matches[m.id] = {
          ...prev, id: m.id, league: L.code, date: m.date,
          home: m.homeTeam?.name, away: m.awayTeam?.name,
          state: m.state?.description ?? "", round: m.round ?? null,
          box: prev.box ?? "pending",
        };
        seen++;
      }
      if (!list.length || offset + PAGE >= total) break;
    }
    const mine = Object.values(state.matches).filter((m) => m.league === L.code);
    const dates = mine.map((m) => m.date).sort();
    state.lists[L.code] = { at: new Date().toISOString(), total, upToCutoff: seen };
    console.log(`${L.name}: ${total} in season list, ${mine.length} up to cutoff (${dates[0]?.slice(0, 10)} … ${dates.at(-1)?.slice(0, 10)}), finished ${mine.filter(isFinished).length}`);
  }
  save();
}

function sideCheck(ps) {
  const why = [];
  // Highlightly often marks unused substitutes as starters with 0 minutes (6 Dec: 55 of 70
  // suspect sides were "12 starters", the extra one always on 0 minutes and team minutes 990).
  // A "starter" who played 0 minutes is an unused substitute, so count only starters who played.
  const starters = ps.filter((p) => !p.isSubstitute && (p.minutesPlayed ?? 0) > 0).length;
  if (starters !== 11) why.push(`${starters} starters`);
  const nulls = ps.filter((p) => p.minutesPlayed == null).length;
  if (nulls) why.push(`${nulls} without minutes`);
  const total = ps.reduce((s, p) => s + (p.minutesPlayed ?? 0), 0);
  if (total < 800 || total > 1400) why.push(`${total} team minutes`);
  return why;
}
function verdict(box) {
  const arr = Array.isArray(box) ? box : box?.data ?? [];
  const sides = arr.filter((s) => (s.players ?? []).length);
  if (sides.length < 2) return { box: sides.length ? "partial" : "empty" };
  const bad = sides.map((s) => ({ t: s.team?.name, why: sideCheck(s.players) })).filter((x) => x.why.length);
  return bad.length ? { box: "suspect", suspect: bad.map((b) => `${b.t}: ${b.why.join(", ")}`) } : { box: "ok" };
}

async function cmdPull() {
  const max = opt("--max", Infinity);
  const now = Date.now();
  // --team "Feyenoord,Sparta" pulls only those clubs' matches first (same cache keys, nothing wasted)
  const teams = args.includes("--team") ? args[args.indexOf("--team") + 1].split(",").map((t) => t.trim().toLowerCase()) : null;
  const due = Object.values(state.matches)
    .filter((m) => isFinished(m))
    .filter((m) => !teams || teams.some((t) => `${m.home} ${m.away}`.toLowerCase().includes(t)))
    .filter((m) => m.box === "pending" || (["empty", "partial", "suspect"].includes(m.box) && !m.retriedAt && now - Date.parse(m.checkedAt) > 48 * 3600e3))
    // European leagues first: the Brasileirão is the costliest (380) and its early rounds came back
    // 31% suspect on 6 Dec ("12 starters"), so it fills the remaining days.
    .sort((a, b) => (a.league === "BSA") - (b.league === "BSA") || a.date.localeCompare(b.date));
  console.log(`${due.length} box scores to fetch or re-check · allowance today ${allowance()}`);
  let n = 0;
  for (const m of due) {
    const cached = fs.existsSync(cachePath(`/box-score/${m.id}`)) && m.box === "pending";
    if (!cached && (allowance() < 1 || n >= max)) { console.log("  stopped: allowance or --max reached"); break; }
    const retry = m.box !== "pending";
    let box;
    try {
      box = await get(`/box-score/${m.id}`, {}, retry ? { maxAgeMs: 0 } : { staleOk: true });
    } catch (e) {
      console.log(`  error ${m.id}: ${e.message}`);
      if (/cap reached|429|5\d\d|fetch failed/i.test(e.message)) break;
      continue;
    }
    if (!cached) n++;
    const v = verdict(box);
    Object.assign(m, v, { checkedAt: new Date().toISOString() });
    if (v.box !== "suspect") delete m.suspect;
    if (retry) m.retriedAt = m.checkedAt;
    if (v.box !== "ok") console.log(`  ${v.box.padEnd(8)} ${m.date.slice(0, 10)} ${m.home} v ${m.away}${v.suspect ? " — " + v.suspect.join("; ") : ""}`);
    save();
  }
  cmdStatus();
}

function cmdStatus() {
  const ms = Object.values(state.matches);
  console.log("\nleague  up-to-cutoff finished   ok  suspect empty pending");
  for (const L of LEAGUES) {
    const mine = ms.filter((m) => m.league === L.code);
    const fin = mine.filter(isFinished);
    const c = (b) => fin.filter((m) => m.box === b).length;
    console.log(`${L.code.padEnd(7)} ${String(mine.length).padStart(12)} ${String(fin.length).padStart(8)} ${String(c("ok")).padStart(5)} ${String(c("suspect")).padStart(8)} ${String(c("empty") + c("partial")).padStart(5)} ${String(c("pending")).padStart(7)}`);
  }
  const b = budgetToday();
  console.log(`\nthis line today ${state.days[today()] ?? 0}/${DAY_MAX} · global ${b.count}/${b.cap} on ${b.date} (UTC) · allowance left ${allowance()}`);
}

if (cmd === "list") await cmdList();
else if (cmd === "pull") await cmdPull();
else if (cmd === "status") cmdStatus();
else console.log("usage: pull.mjs list [--refresh] | pull [--max N] | status");
