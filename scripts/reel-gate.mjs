#!/usr/bin/env node
/**
 * reel-gate.mjs — PreToolUse hook on Bash: no reel is rendered before its brief is agreed.
 *
 * WHY: on 9 Dec 2026 the Cissè reel was built and rendered straight from a loose concept: no claim,
 * a voice swapped without asking, an ending that faded out. The owner had to find all of it in the
 * finished file. A render now needs reels/<dir>/BRIEF.md with the claim, frame 0, the seam hit, the
 * brand voice and the owner's approval date (the same rules kit-check.mjs applies at packaging).
 *
 * It looks only at Bash commands that render a HyperFrames project (plugin-cli.mjs render,
 * hyperframes render, npm run render) and works out the project from a `cd` in the command or the
 * hook's cwd. Snapshots, checks and previews are not blocked: drafts are fine, renders are not.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { briefErrors } from "./kit-check.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const REELS = path.join(ROOT, "reels");

let raw = "";
for await (const c of process.stdin) raw += c;
let call = {};
try { call = JSON.parse(raw); } catch { process.exit(0); }
const cmd = String(call?.tool_input?.command || "");
if (!/(plugin-cli\.mjs|hyperframes(@[\w.-]+)?)\s+render\b|npm run render\b/.test(cmd)) process.exit(0);

// the project: the last `cd <dir>` before the render, else the hook's cwd
const home = process.env.HOME || "";
let dir = call.cwd || process.cwd();
for (const m of cmd.matchAll(/(?:^|[;&|]\s*)cd\s+("[^"]+"|'[^']+'|\S+)/g)) {
  const d = m[1].replace(/^["']|["']$/g, "").replace(/^~(?=\/|$)/, home);
  dir = path.resolve(dir, d);
}
const rel = path.relative(REELS, dir);
if (rel.startsWith("..") || path.isAbsolute(rel) || !rel) process.exit(0); // not a reel project
const project = path.join(REELS, rel.split(path.sep)[0]);

const errs = briefErrors(project);
if (errs.length) {
  process.stderr.write(`reel-gate blocked this render. Agree the brief with the owner first (claim, frame 0, seam hit, brand voice):\n- ${errs.join("\n- ")}\n`);
  process.exit(2);
}
process.exit(0);
