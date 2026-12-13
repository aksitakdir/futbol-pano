// Born in January (#182, pending), 13 Dec 2026: owner's Midjourney cover (cream dressing room, "2008" shirts) + branded chart v2 (reels/_charts/birth-month) replacing chart v1.
import fs from "node:fs";
import path from "node:path";
const ROOT = "/Users/ozgunozsoy/futbol-pano"; process.chdir(ROOT);
const env = Object.fromEntries(fs.readFileSync(".env.local", "utf8").split("\n").filter((l) => l.includes("=")).map((l) => [l.split("=")[0].trim(), l.slice(l.indexOf("=") + 1).trim().replace(/^["']|["']$/g, "")]));
const { createClient } = await import("@supabase/supabase-js");
const { sectionsToHtml } = await import(path.join(ROOT, "lib/sections-to-html.mjs"));
const sb = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);
const { data: row } = await sb.from("contents").select("id,status,sections_json").eq("id", 182).single();
if (row.status !== "pending") throw new Error("not pending");
async function up(file, type) {
  const ext = type === "image/png" ? "png" : "jpg";
  const name = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { data, error } = await sb.storage.from("content-images").upload(name, fs.readFileSync(file), { contentType: type });
  if (error) throw error;
  return sb.storage.from("content-images").getPublicUrl(data.path).data.publicUrl;
}
const cover = await up("media/born-in-january/cover-2008-shirts-16x9.jpg", "image/jpeg");
const chart = await up("data/updates/born-in-january/chart-birth-month-1920x1080.png", "image/png");
const blocks = row.sections_json;
const i = blocks.findIndex((b) => b.type === "image");
if (i < 0) throw new Error("chart v1 missing");
blocks[i] = { ...blocks[i], src: chart };
fs.mkdirSync("backups", { recursive: true });
fs.writeFileSync(`backups/sections-182-before-cover-${new Date().toISOString().replace(/[:.]/g, "-")}.json`, JSON.stringify(row.sections_json));
const { error } = await sb.from("contents").update({ cover_image: cover, cover_caption: "Illustration: AI-generated", sections_json: blocks, content_en: sectionsToHtml(blocks) }).eq("id", 182);
if (error) throw error;
const { data: b2 } = await sb.from("contents").select("cover_image,cover_caption,sections_json").eq("id", 182).single();
console.log("cover ok:", b2.cover_image === cover, b2.cover_caption, "| chart ok:", b2.sections_json[i].src === chart);
for (const u of [cover, chart]) console.log((await fetch(u, { method: "HEAD" })).status, u);
