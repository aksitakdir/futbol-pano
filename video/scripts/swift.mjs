/**
 * The macOS helpers in scripts/*.swift (Vision, AVFoundation), shared by render.mjs and
 * from-article.mjs: each is compiled once into node_modules/.cache and rebuilt when its
 * source changes.
 */
import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";
import { fileURLToPath } from "url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(HERE, "..");

/** scripts/<name>.swift, compiled once into node_modules/.cache and rebuilt when the source changes. */
export function swiftTool(name) {
  const bin = path.join(ROOT, "node_modules", ".cache", name);
  const source = path.join(HERE, `${name}.swift`);
  if (!fs.existsSync(bin) || fs.statSync(bin).mtimeMs < fs.statSync(source).mtimeMs) {
    fs.mkdirSync(path.dirname(bin), { recursive: true });
    execFileSync("swiftc", ["-O", source, "-o", bin], { stdio: "inherit" });
  }
  return bin;
}

/**
 * The faces macOS Vision finds in an image file (scripts/faces.swift):
 * { width, height, faces: [{ x, y, w, h, confidence }] }, fractions of the image, top-left origin.
 * @param {string} file
 * @returns {{ width: number; height: number; faces: { x: number; y: number; w: number; h: number; confidence: number }[] }}
 */
export function facesIn(file) {
  return JSON.parse(execFileSync(swiftTool("faces"), [file]).toString());
}
