/**
 * Render an article's video and its cover frame.
 *
 *   node scripts/render.mjs <slug> [--template Rundown] [--format x]
 *     → out/<slug>/reel.mp4 (1080×1920, H.264) and out/<slug>/cover.png. With a
 *       voice-over (data/<slug>.vo.json) and/or music (out/<slug>/music.mp3), reel.mp4
 *       carries the mix and reel-silent.mp4 is kept for in-app music.
 *     --format x renders the same video at 16:9 (1920×1080) for X, from the template's
 *       Wide composition, as reel-x.mp4 / reel-x-silent.mp4 / cover-x.png. Same
 *       timeline, so the same voice-over and music fit it. Rundown and Profile both have one.
 *     --theme light draws it on the light palette (…-light.mp4).
 *     With a voice-over the captions are burnt in (--no-captions leaves them out),
 *       and written as out/<slug>/captions.srt for X's caption upload.
 *     --qa renders stills to out/<slug>/qa/ first: the first, middle and last frame of every
 *       portrait run with its face, head, zone and panel boxes drawn, and the middle of every
 *       scene as it will look. --stills-only stops after them (and the cover frame), so the
 *       framing is approved in seconds before the ~10 min frame render.
 *
 * Likeness mode (a "likeness" block in data/<slug>.json, opt-in; src/portrait.mjs): a
 * named player's own scene shows his own owner-made image with his face in view. The
 * cover backdrop is not drawn at all (the cover IS a named player, so any window of it
 * behind another name is out); scenes without the player's image stand on the brand
 * Stage. Before bundling, every portrait run is framed and checked on every frame
 * (face whole, never under a panel, a scrim, an edge fade or the on-screen AI label; head in its zone at a
 * natural size; no dead gap), plus the rules no framing fixes (roster names only, adults
 * only, the cover entry is the cover, one image per player). Any failure stops the render.
 * Videos without "likeness" render exactly as before.
 *
 * Run `node scripts/from-article.mjs <id|slug>` first to write data/<slug>.json.
 *
 * Encoding: Remotion's bundled ffmpeg is built for macOS 15 and does not load on
 * older macOS (the owner's machine runs 13). There, Remotion renders the frames and
 * scripts/frames2mp4.swift encodes them with AVFoundation. Elsewhere renderMedia
 * does both.
 */
import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";
import { fileURLToPath } from "url";
import { bundle } from "@remotion/bundler";
import { renderFrames, renderMedia, renderStill, selectComposition } from "@remotion/renderer";
import { timeline } from "../src/timeline.mjs";
import { backdropSpec, blurredSpec } from "../src/cover-window.mjs";
import { buildCues, toSrt } from "../src/captions.mjs";
import { LAYOUTS, iou, headFromFace, likenessProblems, portraitPlan, rectsAt, subjectsOf } from "../src/portrait.mjs";
import { facesIn, swiftTool } from "./swift.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(HERE, "..");
const slug = process.argv[2];
if (!slug) { console.error("Usage: node scripts/render.mjs <slug> [--template Rundown]"); process.exit(1); }
const inputProps = JSON.parse(fs.readFileSync(path.join(ROOT, "data", `${slug}.json`), "utf8"));
const t = process.argv.indexOf("--template");
const template = t !== -1 ? process.argv[t + 1] : inputProps.template ?? "Rundown";
const f = process.argv.indexOf("--format");
const format = f !== -1 ? process.argv[f + 1] : "vertical";
if (!["vertical", "x"].includes(format)) { console.error(`Unknown --format ${format}: vertical or x`); process.exit(1); }
const th = process.argv.indexOf("--theme");
const theme = th !== -1 ? process.argv[th + 1] : "dark";
if (!["dark", "light"].includes(theme)) { console.error(`Unknown --theme ${theme}: dark or light`); process.exit(1); }
const id = format === "x" ? `${template}Wide` : template;
/** Output names: reel.mp4 for the vertical reel, reel-x.mp4 for X, -light for the light palette. */
const suffix = (format === "x" ? "-x" : "") + (theme === "light" ? "-light" : "");
inputProps.theme = theme;
const outDir = path.join(ROOT, "out", slug);
fs.mkdirSync(outDir, { recursive: true });
// Voice-over (scripts/voiceover.mjs) stretches the scenes to fit; music (scripts/music.mjs)
// goes under it. Without either, the reel is silent, as before.
const voFile = path.join(ROOT, "data", `${slug}.vo.json`);
const vo = fs.existsSync(voFile) ? JSON.parse(fs.readFileSync(voFile, "utf8")) : null;
if (vo?.clips?.length) inputProps.vo = { clips: vo.clips };
const captions = !!vo?.clips?.length && vo.lines && !process.argv.includes("--no-captions");
const music = path.join(outDir, "music.mp3");
const withAudio = !!inputProps.vo || fs.existsSync(music);

/**
 * 3.5 Mbps: a 65 s reel is ~30 MB instead of ~80. Tested against 2.5 / 4.5 / 6 Mbps on the
 * Kopa reel: no loss a viewer would see at 3.5 (text intact even at 4x; the faint hairlines
 * and grain only differ with the contrast pushed), and Instagram and X re-encode lower anyway.
 */
const BITRATE = 3_500_000;

const oldMac = process.platform === "darwin" && Number(execFileSync("sw_vers", ["-productVersion"]).toString().split(".")[0]) < 15;
const likenessMode = !!inputProps.likeness;
const qa = process.argv.includes("--qa") || process.argv.includes("--stills-only");
const stillsOnly = process.argv.includes("--stills-only");

/**
 * The faces in the cover (scripts/faces.swift, macOS Vision), for the backdrop: it
 * drifts across the cover behind every card, and a face there reads as the named
 * player's portrait (src/cover-window.mjs keeps them out of view). null when the
 * check cannot run.
 */
async function coverFaces(cover) {
  try {
    const file = path.join(outDir, ".cover");
    fs.writeFileSync(file, Buffer.from(await (await fetch(cover)).arrayBuffer()));
    const found = JSON.parse(execFileSync(swiftTool("faces"), [file]).toString());
    fs.rmSync(file);
    return found;
  } catch (e) {
    console.warn(`warn  no face check on the cover (${String(e.message).split("\n")[0]}): backdrop blurred past recognition`);
    return null;
  }
}
const faces = inputProps.cover && !likenessMode ? await coverFaces(inputProps.cover) : null;
// Painted faces Vision misses can be marked by hand in the data: "coverFaces": [{ "x": 0.44, "w": 0.09 }].
if (faces && inputProps.coverFaces?.length) faces.faces.push(...inputProps.coverFaces);

/**
 * The cover's other Midjourney variations, if the owner dropped them into
 * public/backdrops/<slug>/: the scenes between the opening and the end card take them in
 * turn (src/Backdrop.tsx). Each gets its own face check, plus any faces marked by hand in
 * the data ("backdropFaces": { "<file>": [{ "x": …, "w": … }] }).
 */
const extraDir = path.join(ROOT, "public", "backdrops", slug);
const extras = !likenessMode && fs.existsSync(extraDir)
  ? fs.readdirSync(extraDir).filter((f) => /\.(png|jpe?g|webp)$/i.test(f)).sort().map((file) => {
      let found = null;
      try { found = JSON.parse(execFileSync(swiftTool("faces"), [path.join(extraDir, file)]).toString()); } catch { /* blurred below */ }
      if (found) found.faces.push(...(inputProps.backdropFaces?.[file] ?? []));
      return { file, found };
    })
  : [];

/**
 * Where the speech in each voice clip starts and ends, and its pauses (0.12 s or more
 * of quiet), in seconds: the captions are cut on those pauses. Read with macOS afconvert.
 */
function measureSpeech(clips) {
  const out = {};
  for (const c of clips) {
    const wav = path.join(outDir, `.speech-${c.scene}.wav`);
    execFileSync("afconvert", ["-f", "WAVE", "-d", "LEI16@16000", "-c", "1", path.join(ROOT, c.file), wav]);
    const buf = fs.readFileSync(wav);
    fs.rmSync(wav);
    let off = 12, data;
    while (off < buf.length - 8) {
      const id = buf.toString("ascii", off, off + 4), size = buf.readUInt32LE(off + 4);
      if (id === "data") { data = buf.subarray(off + 8, off + 8 + size); break; }
      off += 8 + size + (size % 2);
    }
    // Loudness in 10 ms windows; quiet is 26 dB under the clip's loudest window.
    const win = 160, levels = [];
    for (let i = 0; i + win * 2 <= data.length; i += win * 2) {
      let sum = 0;
      for (let j = 0; j < win; j++) { const v = data.readInt16LE(i + j * 2) / 32768; sum += v * v; }
      levels.push(Math.sqrt(sum / win));
    }
    const peak = Math.max(...levels), quiet = levels.map((l) => l < peak * 0.05);
    const first = quiet.indexOf(false), last = quiet.lastIndexOf(false), pauses = [];
    let run = -1;
    for (let k = first; k <= last; k++) {
      if (quiet[k]) { if (run < 0) run = k; } else if (run >= 0) { if (k - run >= 12) pauses.push({ start: run / 100, end: k / 100 }); run = -1; }
    }
    out[c.scene] = { start: first / 100, end: (last + 1) / 100, pauses };
  }
  return out;
}
if (captions) {
  inputProps.captions = buildCues({ lines: vo.lines, timeline: timeline(inputProps), clips: vo.clips, fps: 30, speech: measureSpeech(vo.clips), onScreen: inputProps.quote, written: vo.written });
  fs.writeFileSync(path.join(outDir, "captions.srt"), toSrt(inputProps.captions));
  console.log(`captions: ${inputProps.captions.length} cues, burnt in and written to out/${slug}/captions.srt`);
}

/**
 * Likeness mode: each player's image checked against Vision, then every portrait run
 * framed and proved on all of its frames (after voice-over stretching). Stops on any
 * problem: the fix is a hand box in the data or a layout change, never a quiet fallback.
 */
if (likenessMode) {
  const stop = (lines) => { for (const l of lines) console.error(`stop  ${l}`); process.exit(1); };
  const problems = likenessProblems(inputProps);
  if (problems.length) stop(problems);
  for (const [name, e] of Object.entries(inputProps.likeness)) {
    const file = path.join(ROOT, "public", e.src);
    if (!fs.existsSync(file)) stop([`${name}: ${e.src} is not in video/public (scripts/from-article.mjs --likeness copies it there)`]);
    const found = facesIn(file);
    e.width ??= found.width;
    e.height ??= found.height;
    const sure = found.faces.filter((f) => f.confidence >= 0.6);
    if (!e.face) {
      if (found.faces.length !== 1 || sure.length !== 1) stop([`${name}: Vision found ${found.faces.length} face(s) — mark the face by hand in data/${slug}.json likeness`]);
      const r4 = (v) => +v.toFixed(4);
      e.face = { x: r4(sure[0].x), y: r4(sure[0].y), w: r4(sure[0].w), h: r4(sure[0].h) };
      e.head = headFromFace(e.face);
      console.log(`likeness  ${name}: Vision box ${JSON.stringify(e.face)}, head ${JSON.stringify(e.head)} — check the QA stills; mark it by hand if it cuts the chin or hair`);
    } else if (found.faces.length) {
      const best = Math.max(...found.faces.map((f) => iou(f, e.face)));
      if (best < 0.5) console.warn(`warn  ${name}: the marked face and Vision's overlap only ${Math.round(best * 100)}% — check the box`);
    }
    e.head ??= headFromFace(e.face);
  }
  const scenes = timeline(inputProps);
  let plan;
  try { plan = portraitPlan(inputProps, format, scenes); } catch (e) { stop([e.message]); }
  // A portrait only ever sits on a scene whose one subject is that player.
  const who = subjectsOf(inputProps);
  for (const r of plan) for (const sc of r.scenes) if (who[sc] !== r.name) stop([`${r.name} scheduled on ${sc}, whose subject is ${who[sc] ?? "nobody"}`]);
  for (const t of scenes) if (["shapes", "misses", "quote", "contrast", "ballot", "item", "stat"].includes(t.kind) && plan.some((r) => r.scenes.includes(t.scene))) stop([`a portrait on ${t.scene} (${t.kind})`]);
  for (const r of plan) {
    const lay = LAYOUTS[format][r.layout];
    const f = rectsAt(r.spec, r.img, 0).face;
    const panels = Object.entries(lay.panels).filter(([, v]) => v).map(([k]) => k).join("/");
    const soft = Object.entries(r.edges).filter(([, v]) => v).map(([k]) => k);
    console.log(`portrait  ${r.name} (${r.scenes.join(" + ")}): head ${Math.round(r.spec.headShare * 100)}% of the frame at ${r.spec.s.toFixed(2)}×${soft.length ? `, soft ${soft.join("/")} edge` : ""}, face centre (${Math.round((f[0] + f[2]) / 2)}, ${Math.round((f[1] + f[3]) / 2)}), clear of ${panels}/AI label on all ${r.frames} frames`);
  }
  const named = new Set(plan.map((r) => r.name));
  const bare = scenes.filter((t) => !plan.some((r) => r.scenes.includes(t.scene))).map((t) => t.scene);
  console.log(`portrait  ${plan.reduce((n, r) => n + r.frames, 0)} of ${scenes.reduce((n, t) => n + t.frames, 0)} frames show a face (${[...named].join(", ")}); on the brand stage, no image: ${bare.join(", ")}`);
  fs.writeFileSync(path.join(outDir, `portraits${format === "x" ? "-x" : ""}.json`), JSON.stringify({ format, verdict: "every run clear on every frame", runs: plan }, null, 2) + "\n");
  inputProps.portraits = plan;
}

const serveUrl = await bundle({ entryPoint: path.join(ROOT, "src", "index.ts") });
// The backdrop's window depends on the frame's shape, so read it from the composition
// first, then select again: Remotion renders with the props the composition was
// selected with, and a change to inputProps afterwards never reaches the frames.
let composition = await selectComposition({ serveUrl, id, inputProps });
if (likenessMode) {
  if (JSON.stringify(composition.props.portraits) !== JSON.stringify(inputProps.portraits)) throw new Error("the portrait plan did not reach the composition's props");
} else if (inputProps.cover) {
  const frameAspect = composition.width / composition.height;
  const say = (what, f, b) => console.log(`${what} has ${f.faces.length} face(s): ${b.blur > 9 ? "blurred past recognition" : `kept to ${Math.round(b.center[0] * 100)}–${Math.round(b.center[1] * 100)}% of it at ${b.zoom[0]}× to stay clear of them`}`);
  inputProps.backdrop = faces ? backdropSpec(faces, frameAspect) : blurredSpec(frameAspect);
  if (faces?.faces.length) say("cover", faces, inputProps.backdrop);
  if (extras.length) {
    inputProps.backdrops = extras.map(({ file, found }) => {
      const spec = found ? backdropSpec(found, frameAspect) : blurredSpec(frameAspect);
      if (found?.faces.length) say(file, found, spec);
      return { src: `backdrops/${slug}/${file}`, spec };
    });
    console.log(`backdrops: the cover, then ${extras.length} variation(s) in turn behind the scenes between`);
  }
  composition = await selectComposition({ serveUrl, id, inputProps });
  if (JSON.stringify(composition.props.backdrop) !== JSON.stringify(inputProps.backdrop) || JSON.stringify(composition.props.backdrops) !== JSON.stringify(inputProps.backdrops)) throw new Error("backdrop did not reach the composition's props");
}
console.log(`${id}: ${composition.durationInFrames} frames at ${composition.fps} fps = ${(composition.durationInFrames / composition.fps).toFixed(1)} s`);

// The cover is a poster, not a moment of speech: drawn without captions (and so without
// the band they keep clear), at 2 s, when the title has landed. Upload it as the cover:
// Instagram asks for one, and X otherwise shows the first frame, before the title is in.
const poster = inputProps.captions?.length ? await selectComposition({ serveUrl, id, inputProps: { ...inputProps, captions: [] } }) : composition;
await renderStill({ composition: poster, serveUrl, inputProps: poster.props, frame: 60, output: path.join(outDir, `cover${suffix}.png`) });

if (qa) {
  // The framing, for the owner's eye: each portrait run's first, middle and last frame with
  // its boxes drawn, then the middle of every scene as it will be posted.
  const dir = path.join(outDir, "qa");
  fs.mkdirSync(dir, { recursive: true });
  const tag = format === "x" ? "x" : "v";
  if (inputProps.portraits?.length) {
    const boxed = await selectComposition({ serveUrl, id, inputProps: { ...inputProps, qa: true } });
    // First and last fully faded-in frames: the drift's two ends, as a viewer sees them.
    for (const r of inputProps.portraits) for (const [k, f] of [["first", r.fadeIn ?? 0], ["middle", Math.floor(r.frames / 2)], ["last", r.frames - 1 - (r.fadeOut ?? 0)]]) {
      await renderStill({ composition: boxed, serveUrl, inputProps: boxed.props, frame: r.from + f, output: path.join(dir, `${tag}-${r.scenes[0]}-${k}-boxes.png`) });
    }
  }
  for (const t of timeline(inputProps)) {
    await renderStill({ composition, serveUrl, inputProps, frame: t.from + Math.floor(t.frames / 2), output: path.join(dir, `${tag}-${String(t.from).padStart(4, "0")}-${t.scene}.png`) });
  }
  console.log(`qa: stills in out/${slug}/qa/`);
  if (stillsOnly) { console.log(`wrote out/${slug}/cover${suffix}.png and the QA stills; no reel (--stills-only)`); process.exit(0); }
}

let last = -1;
const progress = (p) => {
  const pct = Math.floor(p * 10) * 10;
  if (pct !== last) { last = pct; process.stdout.write(`${pct}% `); }
};
const reel = path.join(outDir, withAudio ? `reel${suffix}-silent.mp4` : `reel${suffix}.mp4`);

if (oldMac) {
  const frames = path.join(outDir, `frames${suffix}`);
  fs.rmSync(frames, { recursive: true, force: true });
  await renderFrames({
    composition, serveUrl, inputProps,
    imageFormat: "jpeg",
    jpegQuality: 92,
    outputDir: frames,
    onStart: () => {},
    onFrameUpdate: (done) => progress(done / composition.durationInFrames),
  });
  const encoder = swiftTool("frames2mp4");
  console.log("");
  execFileSync(encoder, [frames, String(composition.fps), reel, String(BITRATE)], { stdio: "inherit" });
  fs.rmSync(frames, { recursive: true, force: true });
} else {
  await renderMedia({ composition, serveUrl, inputProps, codec: "h264", videoBitrate: `${BITRATE / 1e6}M`, muted: true, outputLocation: reel, onProgress: ({ progress: p }) => progress(p) });
  console.log("");
}
if (withAudio) {
  const mixer = swiftTool("mixaudio");
  const clips = timeline(inputProps).filter((t) => t.file).map((t) => ({ file: path.join(ROOT, t.file), start: t.voiceAt }));
  const spec = { video: reel, out: path.join(outDir, `reel${suffix}.mp4`), music: fs.existsSync(music) ? music : null, musicGain: 0.6, duckGain: 0.16, clips };
  const specFile = path.join(outDir, `.mix${suffix}.json`);
  fs.writeFileSync(specFile, JSON.stringify(spec, null, 2));
  execFileSync(mixer, [specFile], { stdio: "inherit" });
  fs.rmSync(specFile);
}
console.log(`wrote out/${slug}/reel${suffix}.mp4${withAudio ? ` (voice-over and music; reel${suffix}-silent.mp4 without)` : ""} and cover${suffix}.png`);
