// Replace #157's realistic portrait cover (a 17-year-old) with the typographic 67 vs Young Player of the Year card.
import fs from "node:fs";
process.chdir("/Users/ozgunozsoy/futbol-pano");
const env = Object.fromEntries(fs.readFileSync(".env.local", "utf8").split("\n").filter((l) => l.includes("=")).map((l) => [l.split("=")[0].trim(), l.slice(l.indexOf("=") + 1).trim().replace(/^["']|["']$/g, "")]));
const { createClient } = await import("@supabase/supabase-js");
const sb = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);
const { data: before } = await sb.from("contents").select("cover_image,slug,category").eq("id", 157).single();
fs.writeFileSync("backups/cover-157-before-2026-12-08.txt", before.cover_image + "\n");
const name = `${Date.now()}-sullivan-cover-anon.jpg`;
const { data, error } = await sb.storage.from("content-images").upload(name, fs.readFileSync("data/updates/sullivan-157/cover-typographic.jpg"), { contentType: "image/jpeg" });
if (error) throw error;
const url = sb.storage.from("content-images").getPublicUrl(data.path).data.publicUrl;
const { error: e2 } = await sb.from("contents").update({ cover_image: url, cover_caption: "Illustration: AI-generated" }).eq("id", 157);
if (e2) throw e2;
const res = await fetch("https://www.scoutgamer.com/api/revalidate", { method: "POST", headers: { "content-type": "application/json", authorization: `Basic ${Buffer.from(`scout:${env.ADMIN_PASSWORD}`).toString("base64")}` }, body: JSON.stringify({ paths: ["/", "/radar", `/radar/${before.slug}`], changes: [{ category: before.category, slug: before.slug }] }) });
const { data: chk } = await sb.from("contents").select("cover_image").eq("id", 157).single();
console.log("cover set:", chk.cover_image === url, "| revalidate", res.status, "| image", (await fetch(url, { method: "HEAD" })).status);
