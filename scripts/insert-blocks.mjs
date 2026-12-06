#!/usr/bin/env node
/**
 * insert-blocks.mjs — splice new blocks into an article's sections_json.
 *
 *   node scripts/insert-blocks.mjs data/updates/145-addendum.json          # dry run
 *   node scripts/insert-blocks.mjs data/updates/145-addendum.json --write  # write sections_json
 *
 * File: { article_id, insert_before_type | insert_after_index, blocks: [...] }.
 * Refuses if the first block's heading/text is already in the article (no double insert).
 * Writes sections_json only. Run patch-article-text.mjs afterwards (--write --published
 * --significant|--minor) to regenerate content_en, stamp the date and revalidate.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createClient } from "@supabase/supabase-js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
for (const line of fs.readFileSync(path.join(ROOT, ".env.local"), "utf8").split("\n")) {
  const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
  if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
}
const file = process.argv[2];
const write = process.argv.includes("--write");
if (!file) { console.error("usage: insert-blocks.mjs <file.json> [--write]"); process.exit(1); }
const spec = JSON.parse(fs.readFileSync(file, "utf8"));
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (write && !key) { console.error("SUPABASE_SERVICE_ROLE_KEY missing"); process.exit(1); }
const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, key || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
const { data: row, error } = await sb.from("contents").select("id,slug,status,sections_json").eq("id", spec.article_id).single();
if (error) { console.error(error.message); process.exit(1); }
let s = row.sections_json; if (typeof s === "string") s = JSON.parse(s);
const blocks = Array.isArray(s) ? s : null;
if (!blocks) { console.error("sections_json is not an array"); process.exit(1); }
const first = spec.blocks[0];
const marker = first.heading || first.text || first.caption;
if (JSON.stringify(blocks).includes(JSON.stringify(marker).slice(1, -1))) { console.error("already inserted: " + marker); process.exit(1); }
let at = spec.insert_after_index != null ? spec.insert_after_index + 1 : blocks.findIndex((b) => b.type === spec.insert_before_type);
if (at < 0) { console.error("insertion point not found"); process.exit(1); }
const next = [...blocks.slice(0, at), ...spec.blocks, ...blocks.slice(at)];
console.log(`#${row.id} ${row.slug} (${row.status}): ${spec.blocks.length} block(s) at index ${at}, before ${blocks[at]?.type}; ${blocks.length} → ${next.length}`);
if (!write) { console.log("dry run: pass --write"); process.exit(0); }
fs.mkdirSync(path.join(ROOT, "backups"), { recursive: true });
fs.writeFileSync(path.join(ROOT, "backups", `sections-${row.id}-${new Date().toISOString().replace(/[:.]/g, "-")}.json`), JSON.stringify(blocks));
const { error: upErr } = await sb.from("contents").update({ sections_json: next }).eq("id", row.id);
if (upErr) { console.error(upErr.message); process.exit(1); }
const { data: back } = await sb.from("contents").select("sections_json").eq("id", row.id).single();
const n = (typeof back.sections_json === "string" ? JSON.parse(back.sections_json) : back.sections_json).length;
if (n !== next.length) { console.error(`read-back mismatch: ${n} blocks`); process.exit(1); }
console.log(`written; read back ${n} blocks; backup in backups/`);
