// Morocco list (#179, pending): owner's three Midjourney images, 10 Dec 2026. Cover Yassine; Bouaddi and Zabiri in their sections.
import fs from "node:fs";
import path from "node:path";
const ROOT = "/Users/ozgunozsoy/futbol-pano"; process.chdir(ROOT);
const env = Object.fromEntries(fs.readFileSync(".env.local", "utf8").split("\n").filter((l) => l.includes("=")).map((l) => [l.split("=")[0].trim(), l.slice(l.indexOf("=") + 1).trim().replace(/^["']|["']$/g, "")]));
const { createClient } = await import("@supabase/supabase-js");
const { sectionsToHtml } = await import(path.join(ROOT, "lib/sections-to-html.mjs"));
const sb = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);
const M = "media/morocco-s-best-young-players-right-now/";
const CAP = "Illustration: AI-generated";
const { data: row } = await sb.from("contents").select("id,status,sections_json").eq("id", 179).single();
if (row.status !== "pending") throw new Error("not pending");
const blocks = row.sections_json;
if (blocks.some((b) => b.type === "image")) throw new Error("already has images");
async function up(file) {
  const name = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`;
  const { data, error } = await sb.storage.from("content-images").upload(name, fs.readFileSync(file), { contentType: "image/jpeg" });
  if (error) throw error;
  return sb.storage.from("content-images").getPublicUrl(data.path).data.publicUrl;
}
const cover = await up(M + "gessime-yassine-16x9.jpg"), bou = await up(M + "ayyoub-bouaddi-16x9.jpg"), zab = await up(M + "yassir-zabiri-16x9.jpg");
function after(pred, img) { const i = blocks.findIndex(pred); if (i < 0) throw new Error("anchor missing"); blocks.splice(i + 1, 0, img); }
after((b) => b.type === "plain" && /^Bouaddi is the reason Morocco/.test(b.text || ""), { type: "image", src: bou, alt: "Illustration of Ayyoub Bouaddi running in a teal kit", caption: CAP });
after((b) => b.type === "plain" && /^Zabiri is the one name on this list/.test(b.text || ""), { type: "image", src: zab, alt: "Illustration of Yassir Zabiri celebrating a goal in a white and green kit", caption: CAP });
fs.mkdirSync("backups", { recursive: true });
fs.writeFileSync(`backups/sections-179-before-images-${new Date().toISOString().replace(/[:.]/g, "-")}.json`, JSON.stringify(row.sections_json));
const { error } = await sb.from("contents").update({ cover_image: cover, cover_caption: CAP, sections_json: blocks, content_en: sectionsToHtml(blocks) }).eq("id", 179);
if (error) throw error;
const { data: b2 } = await sb.from("contents").select("cover_image,cover_caption,sections_json").eq("id", 179).single();
console.log("cover:", b2.cover_image === cover, b2.cover_caption, "| images:", b2.sections_json.filter((b) => b.type === "image").length);
for (const u of [cover, bou, zab]) console.log((await fetch(u, { method: "HEAD" })).status, u.split("/").pop());
