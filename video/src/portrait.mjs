/**
 * A named player's own image in his own scene ("likeness" mode), shared by the layer
 * that draws it (src/Portrait.tsx) and by scripts/render.mjs, which proves the framing
 * on every frame before anything renders.
 *
 * Why it exists: the backdrop (src/cover-window.mjs) keeps faces OUT of view, a rule
 * from the anonymous-figure covers, where a face behind a named player's card read as
 * his portrait. Once the images ARE the named players (owner-made illustrations, opted
 * in per video with a `likeness` block in data/<slug>.json), that rule leaves only the
 * empty paint around the player on screen: in the Varela reel no one was on screen
 * for 79 % of the running time. Here the face is the point: sharp (no blur), whole,
 * at a natural size, in the upper part of a 9:16 frame or the right half of a 16:9
 * one, never under a card, a caption band, a scrim or an edge fade, and the drift is a
 * slow push-in about the head, never a pan off it. Scenes without the player's own
 * image show no image at all (src/Portrait.tsx Stage).
 *
 * Boxes on an image are fractions of it, top-left origin: { x, y, w, h }.
 *   face: hairline to chin, cheek to cheek (nose to ear in profile). Never covered or faded.
 *   head: the face plus hair and ears. Kept inside the zone with a margin (hair the source
 *         itself cuts, like the top of Rodrigo Mora's cover, is allowed).
 * Rects in the frame are [x0, y0, x1, y1] px.
 */

/** Soft edge on any image edge that lies inside the frame, px (before the drift's zoom). */
export const FEATHER = 72;
/** Clear space around the face that no panel, scrim or edge fade may enter, px. */
export const FACE_PAD = 24;
/** Margin around the head, as a share of the head's height. */
export const HEAD_MARGIN = 0.08;
/** The drift over a run: a 4 % push-in about the head's centre and a 10 px rise. No pan. */
export const DRIFT = { zoom: [1, 1.04], rise: -10 };
/** Sharpness: no more upscaling than the old 9:16 hook ran the cover at (2.35x), with a little room. */
export const MAX_UPSCALE = 2.5;
/** The picture fades in over this many frames at a run's start (none on the opening: frame 0 is X's cover) and out over FADE_OUT at its end. */
export const FADE_IN = 10;
export const FADE_OUT = 8;

const V = { W: 1080, H: 1920 };
const X = { W: 1920, H: 1080 };
/**
 * The UI every likeness layout keeps the face clear of. 9:16: the brand row (parts.tsx
 * Brand at safe.top - 70), the progress bar, the caption pill (Captions at
 * safe.bottom + 16, two lines). 16:9: the same rows, in the left column only.
 */
const vPanels = { brand: [84, 130, 996, 184], progress: [84, 206, 996, 216], captions: [84, 1374, 940, 1504] };
const xPanels = { brand: [120, 64, 960, 118], progress: [120, 140, 960, 146], captions: [120, 846, 960, 964] };

/**
 * Layouts by format and scene kind. zone: where head + margin must stay. anchor: the
 * preferred head centre. head: [min, target, max] head height as a share of the frame
 * height. cover: the rect the picture must fill with no gap (null top/bottom: a band,
 * its top and bottom edges feathered). gradient: which side the text panel is on.
 * panels: what the face must never touch; card/title is the scene's text panel, and
 * src/Roster*.tsx position their panels from these same rects.
 */
export const LAYOUTS = {
  vertical: {
    card: { ...V, zone: [40, 232, 1040, 900], anchor: [540, 560], head: [0.22, 0.29, 0.34], cover: [0, null, 1080, null], gradient: "below", panels: { ...vPanels, card: [84, 930, 940, 1370] } },
    hook: { ...V, zone: [40, 232, 1040, 900], anchor: [540, 560], head: [0.22, 0.27, 0.34], cover: [0, null, 1080, null], gradient: "below", panels: { ...vPanels, progress: null, title: [84, 930, 996, 1370] } },
    verdict: { ...V, zone: [40, 232, 1040, 870], anchor: [540, 540], head: [0.2, 0.26, 0.32], cover: [0, null, 1080, null], gradient: "below", panels: { ...vPanels, progress: null, card: [84, 900, 996, 1370] } },
  },
  x: {
    // The card runs a little closer than the opening (0.68 against 0.62), so a player whose
    // image is also the cover (Rodrigo Mora) never gets the same shot twice.
    card: { ...X, zone: [1000, 40, 1880, 1000], anchor: [1440, 520], head: [0.45, 0.68, 0.82], cover: [960, 0, 1920, 1080], gradient: "left", panels: { ...xPanels, card: [120, 180, 960, 840] } },
    hook: { ...X, zone: [1000, 40, 1880, 1000], anchor: [1440, 520], head: [0.45, 0.62, 0.82], cover: [960, 0, 1920, 1080], gradient: "left", panels: { ...xPanels, progress: null, title: [120, 180, 960, 840] } },
    verdict: { ...X, zone: [1000, 40, 1880, 1000], anchor: [1440, 520], head: [0.45, 0.58, 0.82], cover: [960, 0, 1920, 1080], gradient: "left", panels: { ...xPanels, progress: null, card: [120, 180, 960, 840] } },
  },
};

/** Which layout a scene kind uses; the close is the tail of the verdict's shot. Other kinds never get a portrait. */
export const LAYOUT_OF = { hook: "hook", card: "card", verdict: "verdict", close: "verdict" };

const px = (b, s, L, T, iw, ih) => [L + b.x * iw * s, T + b.y * ih * s, L + (b.x + b.w) * iw * s, T + (b.y + b.h) * ih * s];
const grow = (r, d) => [r[0] - d, r[1] - d, r[2] + d, r[3] + d];
const inter = (a, b) => [Math.max(a[0], b[0]), Math.max(a[1], b[1]), Math.min(a[2], b[2]), Math.min(a[3], b[3])];
const empty = (r) => r[2] <= r[0] || r[3] <= r[1];
const inside = (a, b) => a[0] >= b[0] - 0.5 && a[1] >= b[1] - 0.5 && a[2] <= b[2] + 0.5 && a[3] <= b[3] + 0.5;

/**
 * The drift at t (0 at a run's first frame, 1 at its last): zoom z about `origin`, then a
 * rise of dy px. The same function moves the picture (Portrait.tsx) and the boxes the check tests.
 * @param {{ origin: number[] }} spec
 * @param {number} t
 */
export function transformAt(spec, t) {
  return { z: DRIFT.zoom[0] + (DRIFT.zoom[1] - DRIFT.zoom[0]) * t, dy: DRIFT.rise * t, origin: spec.origin };
}
/** @param {number[]} r @param {{ z: number; dy: number; origin: number[] }} m */
const move = (r, m) => [m.origin[0] + (r[0] - m.origin[0]) * m.z, m.origin[1] + (r[1] - m.origin[1]) * m.z + m.dy, m.origin[0] + (r[2] - m.origin[0]) * m.z, m.origin[1] + (r[3] - m.origin[1]) * m.z + m.dy];

/**
 * Where the picture, the face and the head are in the frame at t.
 * @param {{ s: number; L: number; T: number; origin: number[] }} spec
 * @param {{ width: number; height: number; face: Box; head: Box }} img
 * @param {number} t
 */
export function rectsAt(spec, img, t) {
  const { s, L, T } = spec;
  const m = transformAt(spec, t);
  return {
    z: m.z,
    image: move([L, T, L + img.width * s, T + img.height * s], m),
    face: move(px(img.face, s, L, T, img.width, img.height), m),
    head: move(px(img.head, s, L, T, img.width, img.height), m),
  };
}

/**
 * Which edges of the picture come inside the frame at any point of the run: those are
 * feathered (Portrait.tsx masks them), and the face must stay clear of the feather.
 */
export function edgesOf(spec, img, layout) {
  const e = { top: false, bottom: false, left: false, right: false };
  for (const t of [0, 1]) {
    const { image } = rectsAt(spec, img, t);
    if (image[1] > 0.5) e.top = true;
    if (image[3] < layout.H - 0.5) e.bottom = true;
    if (image[0] > 0.5) e.left = true;
    if (image[2] < layout.W - 0.5) e.right = true;
  }
  return e;
}

/** Where the scrim into the text panel runs, from clear to its opaque edge. */
export function gradientRect(layout) {
  const p = layout.panels.card ?? layout.panels.title;
  return layout.gradient === "below" ? [0, p[1] - 70, layout.W, p[1] + 30] : [p[2] - 60, 0, p[2] + 60, layout.H];
}

/**
 * The on-screen AI label on every portrait (guardrail 6, "label everywhere"): the platform
 * label is lost when a clip is downloaded or reposted, and these are sharp likenesses of
 * real players. 9:16: right-aligned at the foot of the picture, just above the text panel.
 * 16:9: bottom-right of the picture, above X's player bar. The face stays clear of it
 * like any panel (checkPortrait); Portrait.tsx draws it in this rect.
 */
export const AI_LABEL = "Illustration: AI-generated";
export function labelRect(layout) {
  if (layout.gradient === "below") {
    const p = layout.panels.card ?? layout.panels.title;
    return [layout.W - 84 - 420, p[1] - 62, layout.W - 84, p[1] - 30];
  }
  return [layout.zone[2] - 420, layout.H - 150, layout.zone[2], layout.H - 118];
}

/**
 * 9:16 only: the scrim under the brand row and the progress bar, solid to the brand row's
 * foot and clear by the zone's top, so the tag reads on a picture whose top rises behind it
 * (Ibrahim Maza's, at 2.35x, reaches y 127). null in 16:9, where the row sits in the text column.
 */
export function topScrimRect(layout) {
  return layout.gradient === "below" && layout.panels.brand ? [0, 0, layout.W, layout.zone[1]] : null;
}

/**
 * Every frame of a run on one image: returns the problems, [] when clean.
 * 1 face whole · 2 head + margin in the zone · 3 face clear of every panel · 4 face clear
 * of edge feathers, the panel and top scrims and the AI label · 5 no dead gap in the fill
 * rect · 6 natural size at the first frame, upscale capped · 7 the zone itself clear of every panel.
 * @param {{ s: number; L: number; T: number; origin: number[] }} spec
 */
export function checkPortrait(spec, img, layout, frames) {
  const bad = [];
  const frame = [0, 0, layout.W, layout.H];
  for (const [name, r] of Object.entries(layout.panels)) if (r && !empty(inter(r, layout.zone))) bad.push(`layout: the zone overlaps ${name}`);
  const edges = edgesOf(spec, img, layout);
  const g = gradientRect(layout);
  const top = topScrimRect(layout);
  const label = labelRect(layout);
  for (let f = 0; f < frames; f++) {
    const { z, image, face, head } = rectsAt(spec, img, frames > 1 ? f / (frames - 1) : 0);
    const m = (head[3] - head[1]) * HEAD_MARGIN;
    const need = inter(grow(head, m), image); // head + margin, as far as the picture reaches
    const facePad = grow(face, FACE_PAD);
    const say = (msg) => { if (bad.length < 12) bad.push(`frame ${f}: ${msg}`); };
    if (!inside(face, image) || !inside(face, frame)) say("the face runs off the picture or the frame");
    if (!inside(need, layout.zone)) say(`head + margin [${need.map(Math.round)}] leaves the zone [${layout.zone}]`);
    if (!inside(need, frame)) say("the head leaves the frame");
    for (const [name, r] of Object.entries(layout.panels)) if (r && !empty(inter(facePad, r))) say(`the face is under ${name}`);
    const c = layout.cover;
    if (image[0] > c[0] + 0.5 || image[2] < c[2] - 0.5) say("the picture does not fill the width");
    if (c[1] !== null && (image[1] > c[1] + 0.5 || image[3] < c[3] - 0.5)) say("the picture does not fill the height");
    const fz = FEATHER * z;
    const feathers = [];
    if (edges.top) feathers.push([image[0], image[1], image[2], image[1] + fz]);
    if (edges.bottom) feathers.push([image[0], image[3] - fz, image[2], image[3]]);
    if (edges.left) feathers.push([image[0], image[1], image[0] + fz, image[3]]);
    if (edges.right) feathers.push([image[2] - fz, image[1], image[2], image[3]]);
    for (const r of feathers) if (!empty(inter(facePad, r))) say("an edge feather reaches the face");
    if (!empty(inter(facePad, g))) say("the panel scrim reaches the face");
    if (top && !empty(inter(facePad, top))) say("the top scrim reaches the face");
    if (!empty(inter(facePad, label))) say("the AI label reaches the face");
    const hh = (head[3] - head[1]) / layout.H;
    if (f === 0 && (hh < layout.head[0] - 1e-6 || hh > layout.head[2] * 1.05)) say(`the head is ${(hh * 100).toFixed(1)}% of the frame height, outside ${layout.head[0] * 100}–${layout.head[2] * 100}%`);
  }
  if (spec.s > MAX_UPSCALE) bad.push(`upscaled ${spec.s.toFixed(2)}x, past ${MAX_UPSCALE}x`);
  return bad;
}

/**
 * The framing: of the scales between "fills its cover rect" and the upscale cap, the one
 * whose head height is nearest the layout's target and that passes checkPortrait on
 * every frame, with the head centred on the anchor and nudged to keep it in the zone. A
 * layout that asks for the full height tries that first, then a feathered band. Throws,
 * with the nearest attempt's problems, when nothing fits: the fix is a hand box or a
 * layout change, never a silent fallback.
 * @param {{ width: number; height: number; face: Box; head: Box }} img
 */
export function portraitSpec(img, layout, frames) {
  const { width: iw, height: ih, head } = img;
  const modes = layout.cover[1] === null ? [layout] : [layout, { ...layout, cover: [layout.cover[0], null, layout.cover[2], null] }];
  let nearest = null;
  for (const lay of modes) {
    const c = lay.cover;
    const slack = Math.abs(DRIFT.rise) + 2;
    const sFill = Math.max((c[2] - c[0]) / iw, c[1] === null ? 0 : (c[3] - c[1] + slack) / ih);
    const sTarget = (lay.head[1] * lay.H) / (head.h * ih);
    const sHi = Math.min(MAX_UPSCALE, (lay.head[2] * lay.H) / (head.h * ih));
    const grid = [];
    for (let s = sFill; s <= Math.max(sHi, sFill) + 1e-9; s *= 1.01) grid.push(s);
    grid.sort((a, b) => Math.abs(a - sTarget) - Math.abs(b - sTarget));
    for (const s of grid) {
      const cx = (head.x + head.w / 2) * iw * s, cy = (head.y + head.h / 2) * ih * s;
      let L = lay.anchor[0] - cx, T = lay.anchor[1] - cy;
      L = Math.min(L, c[0]); L = Math.max(L, c[2] - iw * s);
      if (c[1] !== null) { T = Math.min(T, c[1]); T = Math.max(T, c[3] + slack - ih * s); }
      const hp = px(head, s, L, T, iw, ih), m = (hp[3] - hp[1]) * (HEAD_MARGIN + DRIFT.zoom[1] - 1);
      const reach = inter(grow(hp, m), [L, T, L + iw * s, T + ih * s]);
      if (c[1] === null) {
        if (reach[1] < lay.zone[1]) T += lay.zone[1] - reach[1];
        else if (reach[3] > lay.zone[3]) T -= reach[3] - lay.zone[3];
      }
      if (reach[0] < lay.zone[0]) L = Math.min(L + lay.zone[0] - reach[0], c[0]);
      else if (reach[2] > lay.zone[2]) L = Math.max(L - (reach[2] - lay.zone[2]), c[2] - iw * s);
      const spec = { s: +s.toFixed(4), L: Math.round(L), T: Math.round(T), origin: [Math.round(L + cx), Math.round(T + cy)], band: c[1] === null };
      const bad = checkPortrait(spec, img, lay, frames);
      if (!bad.length) return { ...spec, headShare: +((head.h * ih * s) / lay.H).toFixed(3) };
      if (!nearest) nearest = bad;
    }
  }
  throw new Error(`no framing fits: ${(nearest ?? ["no scale to try"]).slice(0, 3).join("; ")}`);
}

/** A head box from a face box (Vision's, which stops at the hairline): hair above, ears beside, the chin below. */
export function headFromFace(face) {
  const x = Math.max(0, face.x - 0.15 * face.w), y = Math.max(0, face.y - 0.45 * face.h);
  const x1 = Math.min(1, face.x + face.w * 1.15), y1 = Math.min(1, face.y + face.h * 1.08);
  const r = (v) => +v.toFixed(4);
  return { x: r(x), y: r(y), w: r(x1 - x), h: r(y1 - y) };
}

/** Overlap of two boxes, 0–1. */
export function iou(a, b) {
  const i = inter([a.x, a.y, a.x + a.w, a.y + a.h], [b.x, b.y, b.x + b.w, b.y + b.h]);
  if (empty(i)) return 0;
  const n = (i[2] - i[0]) * (i[3] - i[1]);
  return n / (a.w * a.h + b.w * b.h - n);
}

const pad = (i) => String(i).padStart(2, "0");

/**
 * The one player each scene is about, or none. The opening and the end card show the
 * article's cover, so they are its subject's (the likeness entry marked cover). A card
 * is its player's; the verdict is the player it names. Shapes, misses and the quote
 * name several players or none, and never get a portrait.
 * @param {{ mode?: string; items?: { name: string }[]; verdict?: { name: string } | null; likeness?: Record<string, { cover?: boolean }> }} p
 * @returns {Record<string, string>}
 */
export function subjectsOf(p) {
  const cover = Object.entries(p.likeness ?? {}).find(([, v]) => v.cover)?.[0];
  /** @type {Record<string, string>} */
  const out = {};
  if (cover) { out.hook = cover; out.close = cover; }
  if (p.mode === "roster") (p.items ?? []).forEach((it, i) => { out[`item-${pad(i)}`] = it.name; });
  if (p.verdict?.name) out.verdict = p.verdict.name;
  return out;
}

/**
 * The runs of a video: one image on one or more consecutive scenes of the same player
 * and layout (the verdict and the end card are one continuous shot). Each run carries
 * its framing, proved on all of its frames; throws when a run cannot be framed.
 * @param {Parameters<typeof subjectsOf>[0] & { likeness?: Record<string, Likeness> }} p
 * @param {"vertical" | "x"} format
 * @param {{ scene: string; kind: string; from: number; frames: number }[]} scenes the timeline, after voice-over stretching
 */
export function portraitPlan(p, format, scenes) {
  if (!p.likeness) return [];
  const who = subjectsOf(p);
  const total = scenes.reduce((s, t) => s + t.frames, 0);
  /** @type {PortraitRun[]} */
  const runs = [];
  for (const t of scenes) {
    const name = who[t.scene];
    const entry = name ? p.likeness[name] : null;
    const layout = LAYOUT_OF[t.kind];
    if (!entry || !layout) continue;
    const last = runs.at(-1);
    if (last && last.name === name && last.layout === layout && last.from + last.frames === t.from) { last.frames += t.frames; last.scenes.push(t.scene); continue; }
    runs.push({ name, src: entry.src, format, layout, from: t.from, frames: t.frames, scenes: [t.scene] });
  }
  for (const r of runs) {
    const e = p.likeness[r.name];
    if (!e.face || !e.head || !e.width || !e.height) throw new Error(`${r.name}: the likeness entry needs width, height, face and head (scripts/render.mjs fills them from Vision, or mark them by hand)`);
    const img = { width: e.width, height: e.height, face: e.face, head: e.head };
    const lay = LAYOUTS[format][r.layout];
    try { r.spec = portraitSpec(img, lay, r.frames); } catch (err) { throw new Error(`${r.name} (${r.scenes.join(", ")}, ${format}): ${err.message}`); }
    r.img = img;
    r.edges = edgesOf(r.spec, img, lay);
    r.fadeIn = r.from === 0 ? 0 : FADE_IN;
    r.fadeOut = r.from + r.frames >= total ? 0 : FADE_OUT;
  }
  return runs;
}

/**
 * The rules no framing can fix, checked before anything renders. Returns the problems.
 * @param {{ cover?: string | null; mode?: string; items?: { name: string; age?: string }[]; likeness?: Record<string, Likeness> }} p
 */
export function likenessProblems(p) {
  const bad = [];
  const L = p.likeness ?? {};
  const names = new Map((p.items ?? []).map((it) => [it.name, it]));
  const covers = Object.entries(L).filter(([, v]) => v.cover);
  if (covers.length > 1) bad.push(`more than one likeness entry is marked cover: ${covers.map(([k]) => k).join(", ")}`);
  for (const [name, v] of Object.entries(L)) {
    if (!names.has(name)) bad.push(`likeness "${name}" is not a name on the roster`);
    const age = Number(names.get(name)?.age);
    if (!Number.isFinite(age)) bad.push(`${name}: no age in the table, so no image (adults only)`);
    else if (age < 18) bad.push(`${name} is ${age}: never an image of a minor`);
    if (v.cover && v.url !== p.cover) bad.push(`${name} is marked cover but its url is not the article's cover`);
    if (!v.src) bad.push(`${name}: no src`);
  }
  const seen = new Map();
  for (const [name, v] of Object.entries(L)) for (const k of [v.src, v.url].filter(Boolean)) {
    if (seen.has(k) && seen.get(k) !== name) bad.push(`${name} and ${seen.get(k)} share an image (${k})`);
    seen.set(k, name);
  }
  return bad;
}

/**
 * @typedef {{ x: number; y: number; w: number; h: number }} Box
 * @typedef {{ cover?: boolean; src: string; url?: string; width?: number; height?: number; face?: Box; head?: Box; marked?: string }} Likeness
 * @typedef {{ name: string; src: string; format: "vertical" | "x"; layout: string; from: number; frames: number; scenes: string[];
 *   spec?: { s: number; L: number; T: number; origin: number[]; band?: boolean; headShare: number };
 *   img?: { width: number; height: number; face: Box; head: Box };
 *   edges?: { top: boolean; bottom: boolean; left: boolean; right: boolean }; fadeIn?: number; fadeOut?: number }} PortraitRun
 */
