// Pilot for "Bench Age vs Pitch Age": one weekend per league, box-score sanity + birth-date coverage.
// node pilot.mjs  (run from repo root)
import fs from "node:fs";
import path from "node:path";
import { hl, budgetToday } from "/Users/ozgunozsoy/futbol-pano/scripts/highlightly.mjs";

const ROOT = "/Users/ozgunozsoy/futbol-pano";
const FD = path.join(ROOT, "data/highlightly-cache/football-data");
const LEAGUES = [
  { code: "PL", id: 33973, name: "Premier League", days: ["2026-11-28", "2026-11-29", "2026-11-30"] },
  { code: "SA", id: 115669, name: "Serie A", days: ["2026-11-28", "2026-11-29", "2026-11-30"] },
  { code: "FL1", id: 52695, name: "Ligue 1", days: ["2026-11-28", "2026-11-29", "2026-11-30"] },
  { code: "DED", id: 75672, name: "Eredivisie", days: ["2026-11-28", "2026-11-29", "2026-11-30"] },
  { code: "BSA", id: 61205, name: "Brasileirão", days: ["2026-11-29", "2026-11-30"] },
];
const MAX_BOX = Number(process.argv[2] || 10); // per league

const norm = (s) => String(s ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z ]/g, " ").replace(/\s+/g, " ").trim();
function keys(name) {
  const n = norm(name).split(" ");
  const last = n[n.length - 1];
  return { full: n.join(" "), init: `${n[0]?.[0] ?? ""} ${last}`, last };
}
function dobIndex(code) {
  const d = JSON.parse(fs.readFileSync(path.join(FD, `competitions_${code}_teams_season_2026.json`), "utf8"));
  const idx = { full: new Map(), init: new Map(), last: new Map() };
  for (const t of d.teams ?? []) for (const p of t.squad ?? []) {
    if (!p.dateOfBirth) continue;
    const k = keys(p.name);
    for (const kind of ["full", "init", "last"]) {
      const arr = idx[kind].get(k[kind]) ?? [];
      arr.push({ dob: p.dateOfBirth, team: t.name });
      idx[kind].set(k[kind], arr);
    }
  }
  return idx;
}
function findDob(idx, hlName) {
  // Highlightly names are often "J. Pickford": try full, then initial+surname, then unique surname.
  const k = keys(hlName.replace(/\./g, " "));
  for (const kind of ["full", "init", "last"]) {
    const hit = idx[kind].get(k[kind]);
    if (hit && new Set(hit.map((h) => h.dob)).size === 1) return { dob: hit[0].dob, how: kind };
  }
  return null;
}

const report = [];
for (const L of LEAGUES) {
  const idx = dobIndex(L.code);
  let matches = [];
  for (const day of L.days) {
    const r = await hl("/matches", { date: day, leagueId: L.id, limit: 100 }, { staleOk: true });
    matches.push(...(r?.data ?? []));
  }
  const fin = matches.filter((m) => /finished/i.test(m.state?.description ?? ""));
  const sides = { ok: 0, bad: [] };
  let players = 0, withDob = 0, minutes = 0, minutesWithDob = 0, boxes = 0, empty = 0;
  for (const m of fin.slice(0, MAX_BOX)) {
    const box = await hl(`/box-score/${m.id}`, {}, { staleOk: true });
    boxes++;
    const arr = Array.isArray(box) ? box : box?.data ?? [];
    if (!arr.length || arr.every((s) => !(s.players ?? []).length)) { empty++; continue; }
    for (const s of arr) {
      const ps = s.players ?? [];
      const starters = ps.filter((p) => !p.isSubstitute).length;
      const nulls = ps.filter((p) => p.minutesPlayed == null).length;
      const total = ps.reduce((a, p) => a + (p.minutesPlayed ?? 0), 0);
      const why = [];
      if (starters !== 11) why.push(`${starters} starters`);
      if (nulls) why.push(`${nulls} null min`);
      if (total < 800 || total > 1400) why.push(`${total} min`);
      if (why.length) sides.bad.push(`${s.team?.name}: ${why.join(", ")}`); else sides.ok++;
      for (const p of ps) {
        players++;
        const mins = p.minutesPlayed ?? 0;
        minutes += mins;
        if (findDob(idx, p.name)) { withDob++; minutesWithDob += mins; }
      }
    }
  }
  report.push({
    league: L.name, listed: matches.length, finished: fin.length, boxes, empty,
    sidesOk: sides.ok, sidesBad: sides.bad.length, bad: sides.bad,
    dobPlayers: players ? `${((withDob / players) * 100).toFixed(1)}%` : "-",
    dobMinutes: minutes ? `${((minutesWithDob / minutes) * 100).toFixed(1)}%` : "-",
  });
}
for (const r of report) {
  console.log(`\n${r.league}: listed ${r.listed}, finished ${r.finished}, box scores ${r.boxes} (empty ${r.empty})`);
  console.log(`  sides ok ${r.sidesOk}, suspect ${r.sidesBad}${r.bad.length ? "\n    " + r.bad.join("\n    ") : ""}`);
  console.log(`  birth date found: ${r.dobPlayers} of players in box scores, ${r.dobMinutes} of minutes`);
}
console.log("\n", budgetToday());
