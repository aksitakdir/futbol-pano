// Article 111: José Mourinho (a manager) had a player card block. Dry run by default; --write applies.
import fs from "node:fs";
import { createClient } from "@supabase/supabase-js";
import { sectionsToHtml } from "../../../lib/sections-to-html.mjs";
const env = Object.fromEntries(fs.readFileSync(new URL("../../../.env.local", import.meta.url), "utf8").split("\n").filter((l) => /^[A-Z0-9_]+=/.test(l)).map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1).trim().replace(/^["']|["']$/g, "")]));
const sb = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);
const { data, error } = await sb.from("contents").select("sections_json,content_en").eq("id", 111).single();
if (error) throw error;
const next = data.sections_json.filter((b) => !(b.type === "player" && b.name === "José Mourinho"));
console.log(`blocks ${data.sections_json.length} -> ${next.length}`);
if (data.sections_json.length - next.length !== 1) throw new Error("expected exactly one block to go");
if (process.argv.includes("--write")) {
  fs.writeFileSync(new URL("./111-before.json", import.meta.url), JSON.stringify(data, null, 1));
  const { data: back, error: e } = await sb.from("contents").update({ sections_json: next, content_en: sectionsToHtml(next) }).eq("id", 111).select("sections_json").single();
  if (e) throw e;
  console.log("written, blocks now", back.sections_json.length);
} else console.log("dry run");
