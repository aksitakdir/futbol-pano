import fs from "node:fs";
import path from "node:path";
const ROOT = "/Users/ozgunozsoy/futbol-pano"; process.chdir(ROOT);
const env = Object.fromEntries(fs.readFileSync(".env.local", "utf8").split("\n").filter((l) => l.includes("=")).map((l) => [l.split("=")[0].trim(), l.slice(l.indexOf("=") + 1).trim().replace(/^["']|["']$/g, "")]));
const { createClient } = await import("@supabase/supabase-js");
const { sectionsToHtml } = await import(path.join(ROOT, "lib/sections-to-html.mjs"));
const sb = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);
const D = "/Users/ozgunozsoy/Downloads/";
const F = (i) => `${D}Alphadjo Cissè_AC Milan attacking midfielder_scout_gamer_${i}.jpeg`;
const CAP = "Illustration: AI-generated";
const { data: row } = await sb.from("contents").select("id,status,sections_json").eq("id", 185).single();
if (row.status !== "pending") throw new Error("not pending");
const blocks = row.sections_json;
if (blocks.some((b) => b.type === "image")) throw new Error("already has images");
async function up(file) {
  const name = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`;
  const { data, error } = await sb.storage.from("content-images").upload(name, fs.readFileSync(file), { contentType: "image/jpeg" });
  if (error) throw error;
  return sb.storage.from("content-images").getPublicUrl(data.path).data.publicUrl;
}
const cover = await up(F("002")), back = await up(F("001")), side = await up(F("003"));
function after(pred, img) { const i = blocks.findIndex(pred); if (i < 0) throw new Error("anchor missing"); blocks.splice(i + 1, 0, img); }
after((b) => b.type === "plain" && /The Torino game was his first start/.test(b.text || ""), { type: "image", src: back, alt: "Illustration of Alphadjo Cissè from behind in a red and black Milan shirt", caption: CAP });
after((b) => b.type === "plain" && /He spent 2025-26 on loan at Catanzaro/.test(b.text || ""), { type: "image", src: side, alt: "Illustration of Alphadjo Cissè running in a red and black Milan kit", caption: CAP });
fs.writeFileSync(`backups/sections-185-before-images-${new Date().toISOString().replace(/[:.]/g, "-")}.json`, JSON.stringify(row.sections_json));
const { error } = await sb.from("contents").update({ cover_image: cover, cover_caption: CAP, sections_json: blocks, content_en: sectionsToHtml(blocks) }).eq("id", 185);
if (error) throw error;
const { data: back2 } = await sb.from("contents").select("cover_image,cover_caption,sections_json").eq("id", 185).single();
console.log("cover:", back2.cover_image === cover, back2.cover_caption, "| images:", back2.sections_json.filter((b) => b.type === "image").length);
for (const u of [cover, back, side]) console.log((await fetch(u, { method: "HEAD" })).status, u.split("/").pop());
