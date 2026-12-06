import React, { useMemo } from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Look, color, fonts, gradient, gradientText, safe, themeVars, useLook } from "./theme";
import { Brand, Grain, Monogram, Rise, useIn, IN_PLACE } from "./parts";
import { Captions } from "./Captions";
import { keepTogether, section } from "./labels";
import { timeline } from "./timeline.mjs";
import { portraitPlan } from "./portrait.mjs";
import { Portraits, Stage, layoutFor, type Format, type PortraitRun, type Rect } from "./Portrait";
import { Quote, type RundownProps } from "./Rundown";

/**
 * The Rundown in "roster" mode (9:16): a list that is not a ranking by the card, walked
 * in the article's own order. Hook, the shapes the lead names, one card per player (his
 * shape, club, age, the real-level line of his Scout Gamer Read, his card or "no card"),
 * where the card misses, the pull quote, the FAQ's verdict, the end card. No rank numeral
 * anywhere: the order is the article's, not a countdown.
 *
 * With a `likeness` block (owner-made images of the named adult players), a player's own
 * scene shows his own image, face clearly in view, in the upper part of the frame
 * (src/Portrait.tsx, framed and proved by src/portrait.mjs); every other scene stands on
 * the brand Stage with no image at all. Text panels are placed from the same rects the
 * check proved the face stays clear of. Data: scripts/from-article.mjs --mode roster.
 */

export type RosterItem = {
  name: string; club: string; age: string; rating: number | null; noCard: boolean; cardNote: string | null;
  real: string; shape: string; shapeFrom?: string; side?: string | null;
};
export type RosterShape = { key: string; phrase: string };
export type RosterMiss = { name: string; note: string | null };
export type RosterVerdict = { eyebrow: string; name: string };

/** Kept clear at the bottom for the captions, when there are any (Quote reads it). */
const CAPTION_BAND = 140;

// ── shared with RosterWide ─────────────────────────────────────────────────────────

/** One colour per shape, in the lead's order. Rose stays free: it marks where the card misses. */
const SHAPE_COLORS = [color.emerald, color.cyan, color.amber, color.sky];
export const shapeColor = (shapes: RosterShape[] | undefined, key: string) => SHAPE_COLORS[Math.max(0, (shapes ?? []).findIndex((s) => s.key === key)) % SHAPE_COLORS.length];
/** "4-2-3-1", or "the wing" from the lead's "drifting in from the wing". */
export const shapeLabel = (s: RosterShape) => (s.key === "wing" ? s.phrase.match(/\bthe wing\b/i)?.[0] ?? "the wing" : s.key);
/** The lead's phrase without its formation: "alone behind the striker in a 4-2-3-1" → "alone behind the striker". */
export const shapeWords = (s: RosterShape) => s.phrase.replace(/\s+in an? \d-\d-\d-\d$/, "");
/** The chip on a card: "4-2-3-1 · ALONE BEHIND THE STRIKER", "DRIFTING IN FROM THE WING". */
export const shapeChip = (s: RosterShape | undefined, key: string) => (!s ? key : s.key === "wing" ? s.phrase : `${s.key} · ${shapeWords(s)}`).toUpperCase();
export const capFirst = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
export const surname = (name: string) => name.trim().split(/\s+/).at(-1) ?? name;
const WORDS = ["NO", "ONE", "TWO", "THREE", "FOUR", "FIVE", "SIX"];
export const countWord = (n: number) => WORDS[n] ?? String(n);

/**
 * The largest font size, from max down, at which `text` wraps into `height` px at this
 * line height in a `width` px column. A width estimate per character (`em` of the size),
 * so the panel also clips (overflow hidden) as a last guard.
 */
export function fitSize(text: string, width: number, height: number, max: number, min: number, lh: number, em = 0.54) {
  for (let size = max; size > min; size -= 2) {
    const per = width / (size * em);
    let lines = 1, cur = 0;
    for (const w of text.split(/\s+/)) {
      const next = cur ? cur + 1 + w.length : w.length;
      if (next > per && cur) { lines++; cur = w.length; } else cur = next;
    }
    if (lines * size * lh <= height) return size;
  }
  return min;
}

/** The portrait runs: render.mjs passes the plan it proved; the studio works it out the same way. */
export function usePlan(props: RundownProps, format: Format, scenes: ReturnType<typeof timeline>): PortraitRun[] {
  return useMemo(() => {
    if (!props.likeness) return [];
    if (props.portraits?.length && props.portraits.every((r) => r.format === format)) return props.portraits;
    return portraitPlan(props as Parameters<typeof portraitPlan>[0], format, scenes);
  }, [props, format, scenes]);
}

/** A rect as absolute position, its content clipped to it: the drawn panel is the checked panel. */
export const at = (r: Rect): React.CSSProperties => ({ position: "absolute", left: r[0], top: r[1], width: r[2] - r[0], height: r[3] - r[1], overflow: "hidden" });

/**
 * A pitch with the ten's slot(s) lit: one centre for 4-2-3-1, both inside slots for
 * 3-4-2-1, the centre and a flank for the wing (the side the article names, when it does).
 */
export const Glyph: React.FC<{ shape: string; side?: string | null; accent: string; width: number }> = ({ shape, side, accent, width }) => {
  const back = shape === "3-4-2-1" ? [25, 50, 75] : [15, 38, 62, 85];
  const mid = shape === "3-4-2-1" ? [12, 38, 62, 88] : [36, 64];
  const tens = shape === "3-4-2-1" ? [34, 66] : [18, 50, 82];
  const lit = (x: number) => (shape === "3-4-2-1" ? true : x === 50 || (shape === "wing" && ((side === "right" && x === 82) || (side === "left" && x === 18))));
  const line = `color-mix(in oklch, ${color.ink} 22%, transparent)`;
  const dot = (x: number, y: number, on = false, k = `${x}-${y}`) => (
    <g key={k}>
      {on ? <circle cx={x} cy={y} r={9} fill={`color-mix(in oklch, ${accent} 28%, transparent)`} /> : null}
      <circle cx={x} cy={y} r={on ? 5.2 : 3.6} fill={on ? accent : "none"} stroke={on ? accent : `color-mix(in oklch, ${color.ink} 45%, transparent)`} strokeWidth={1.2} />
    </g>
  );
  return (
    <svg width={width} height={width * 1.4} viewBox="-4 -4 108 148" style={{ display: "block" }}>
      <rect x={0} y={0} width={100} height={140} rx={4} fill={`color-mix(in oklch, ${accent} 6%, transparent)`} stroke={line} strokeWidth={1.2} />
      <line x1={0} y1={70} x2={100} y2={70} stroke={line} strokeWidth={1.2} />
      <circle cx={50} cy={70} r={12} fill="none" stroke={line} strokeWidth={1.2} />
      <rect x={22} y={0} width={56} height={22} fill="none" stroke={line} strokeWidth={1.2} />
      <rect x={22} y={118} width={56} height={22} fill="none" stroke={line} strokeWidth={1.2} />
      {shape === "wing" && side ? <path d={side === "right" ? "M 78 64 Q 66 58 56 60" : "M 22 64 Q 34 58 44 60"} fill="none" stroke={accent} strokeWidth={1.6} strokeDasharray="3 3" /> : null}
      {dot(50, 131)}
      {back.map((x) => dot(x, 110))}
      {mid.map((x) => dot(x, 88))}
      {tens.map((x) => dot(x, 60, lit(x)))}
      {dot(50, 34)}
    </svg>
  );
};

/** Small mono label in a pill. */
export const Chip: React.FC<{ text: string; accent: string; size?: number; outline?: boolean }> = ({ text, accent, size = 22, outline }) => (
  <span style={{ display: "inline-block", fontFamily: fonts.mono, fontSize: size, letterSpacing: "0.18em", lineHeight: 1.2, color: accent, padding: `${size * 0.36}px ${size * 0.7}px`, borderRadius: 999, border: `1.5px solid color-mix(in oklch, ${accent} ${outline ? 80 : 45}%, transparent)`, background: outline ? "transparent" : `color-mix(in oklch, ${accent} 12%, transparent)`, whiteSpace: "nowrap" }}>{text}</span>
);

/**
 * The card's FC row: its number counting up while the bar fills, or "NO FC 27 CARD" on an
 * empty hatched bar; "CARDED RM" beside the label when the game files him elsewhere.
 * The number sits flush right in a panel that clips (`at`), and negative tracking pulls its
 * last glyph past its own box: the padding keeps the right edge of "77" or "78" whole.
 */
export const FcRow: React.FC<{ item: RosterItem; edition: string; accent: string; number: number; delay?: number }> = ({ item, edition, accent, number, delay = 12 }) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame - delay, [0, 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (x) => 1 - Math.pow(1 - x, 3) });
  const floor = 60;
  const value = item.rating ?? floor;
  const shown = Math.round(floor + (value - floor) * t);
  const width = ((value - floor) / (99 - floor)) * 100 * t;
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 14, height: number * 0.9 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <span style={{ fontFamily: fonts.mono, fontSize: 24, letterSpacing: "0.2em", color: color.muted }}>EA FC {edition}</span>
          {item.cardNote ? <Chip text={item.cardNote.toUpperCase()} accent={color.rose} size={20} /> : null}
        </div>
        {item.noCard
          ? <Chip text={`NO FC ${edition} CARD`} accent={color.rose} size={24} outline />
          : <span style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: number, lineHeight: 0.9, letterSpacing: "-0.04em", paddingRight: "0.08em", color: accent }}>{shown}</span>}
      </div>
      {item.noCard ? (
        <div style={{ height: 10, borderRadius: 999, border: `1.5px dashed color-mix(in oklch, ${color.rose} 60%, transparent)`, backgroundImage: `repeating-linear-gradient(-45deg, color-mix(in oklch, ${color.rose} 22%, transparent) 0 2px, transparent 2px 9px)` }} />
      ) : (
        <div style={{ height: 10, borderRadius: 999, background: color.surfaceLow, overflow: "hidden" }}>
          <div style={{ width: `${width}%`, height: "100%", borderRadius: 999, background: `linear-gradient(90deg, color-mix(in oklch, ${accent} 50%, transparent), ${accent})` }} />
        </div>
      )}
    </div>
  );
};

/** Ten segments, each in its player's shape colour once reached. */
export const ShapeProgress: React.FC<{ items: RosterItem[]; shapes?: RosterShape[]; index: number; r: Rect; gap: number }> = ({ items, shapes, index, r, gap }) => (
  <div style={{ position: "absolute", left: r[0], top: r[1], width: r[2] - r[0], display: "flex", gap }}>
    {items.map((it, i) => (
      <div key={it.name} style={{ flex: 1, height: 6, borderRadius: 999, background: i <= index ? shapeColor(shapes, it.shape) : color.surface }} />
    ))}
  </div>
);

/** Fade the scene's own text out over its last frames (the picture has its own fade). */
export const useExit = (frames = 8) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return interpolate(frame, [durationInFrames - frames, durationInFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
};

/** Which colour a scene glows in on the Stage. */
export const accentOf = (props: RundownProps, scene: string, kind: string) => {
  const items = props.items as unknown as RosterItem[];
  if (kind === "card") return shapeColor(props.shapes, items[Number(scene.slice(5))]?.shape ?? "");
  return kind === "misses" ? color.rose : kind === "quote" ? color.amber : color.emerald;
};

// ── scenes (9:16) ──────────────────────────────────────────────────────────────────

const V = {
  brandTop: 130,
  progress: [84, 208, 996, 214] as Rect,
  hook: layoutFor("vertical", "hook"),
  card: layoutFor("vertical", "card"),
  verdict: layoutFor("vertical", "verdict"),
};

const RosterHook: React.FC<RundownProps> = ({ kicker, items, countLabel, asOf }) => {
  const exit = useExit(10);
  const r = V.hook.panels.title!;
  const w = r[2] - r[0];
  const size = fitSize(kicker, w, r[3] - r[1] - 120, 120, 56, 0.98);
  return (
    <AbsoluteFill style={{ opacity: 1 - exit }}>
      <div style={{ ...at(r), display: "flex", flexDirection: "column" }}>
        <Rise delay={IN_PLACE}><div style={{ fontFamily: fonts.mono, fontSize: 28, letterSpacing: "0.24em", color: color.emerald, marginBottom: 22 }}>{items.length} {countLabel ?? "PLAYERS"}</div></Rise>
        <Rise delay={IN_PLACE}>
          <div style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: size, lineHeight: 0.98, letterSpacing: "-0.05em", color: color.text, textWrap: "balance" }}>{keepTogether(kicker)}</div>
        </Rise>
        {asOf ? <Rise delay={IN_PLACE}><div style={{ fontFamily: fonts.mono, fontSize: 22, letterSpacing: "0.2em", color: color.muted, marginTop: 24 }}>FIGURES AS OF {asOf.toUpperCase()}</div></Rise> : null}
      </div>
    </AbsoluteFill>
  );
};

const Shapes: React.FC<{ shapes: RosterShape[]; items: RosterItem[] }> = ({ shapes, items }) => {
  const exit = useExit();
  return (
    <AbsoluteFill style={{ opacity: 1 - exit }}>
      <div style={{ position: "absolute", left: safe.x, right: safe.x + safe.rail, top: 300, bottom: 1920 - 1370, display: "flex", flexDirection: "column", justifyContent: "center", gap: 54 }}>
        <Rise><div style={{ fontFamily: fonts.mono, fontSize: 30, letterSpacing: "0.24em", color: color.emerald }}>{countWord(shapes.length)} SHAPES</div></Rise>
        {shapes.map((s, i) => {
          const accent = shapeColor(shapes, s.key);
          const who = items.filter((it) => it.shape === s.key).map((it) => surname(it.name));
          return (
            <Rise key={s.key} delay={10 + i * 16} distance={50}>
              <div style={{ display: "flex", gap: 36, alignItems: "center", borderLeft: `6px solid ${accent}`, paddingLeft: 30 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: 92, lineHeight: 0.95, letterSpacing: "-0.04em", color: accent }}>{capFirst(shapeLabel(s))}</div>
                  <div style={{ fontFamily: fonts.body, fontWeight: 500, fontSize: 40, lineHeight: 1.2, color: color.text, marginTop: 10 }}>{capFirst(shapeWords(s))}</div>
                  <div style={{ fontFamily: fonts.body, fontSize: 32, lineHeight: 1.3, color: color.muted, marginTop: 10 }}>{who.join(" · ")}</div>
                </div>
                <Glyph shape={s.key} accent={accent} width={130} />
              </div>
            </Rise>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const RosterCard: React.FC<{ props: RundownProps; index: number; portrait: boolean }> = ({ props, index, portrait }) => {
  const items = props.items as unknown as RosterItem[];
  const item = items[index];
  const shape = props.shapes?.find((s) => s.key === item.shape);
  const accent = shapeColor(props.shapes, item.shape);
  const exit = useExit();
  const enter = useIn(0, 16);
  const r = V.card.panels.card!;
  const w = r[2] - r[0];
  const z = V.card.zone;
  return (
    <AbsoluteFill style={{ opacity: 1 - exit, transform: `translateY(${-exit * 40}px)` }}>
      <ShapeProgress items={items} shapes={props.shapes} index={index} r={V.progress} gap={10} />
      {/* No image of this player: his initials and his shape where the picture would be. */}
      {portrait ? null : (
        <div style={{ position: "absolute", left: z[0], top: z[1], width: z[2] - z[0], height: z[3] - z[1], display: "flex", alignItems: "center", justifyContent: "center", gap: 70, opacity: enter, transform: `scale(${0.94 + enter * 0.06})` }}>
          <Monogram name={item.name} size={300} accent={accent} />
          <Glyph shape={item.shape} side={item.side} accent={accent} width={214} />
        </div>
      )}
      <div style={{ ...at(r), display: "flex", flexDirection: "column" }}>
        <Rise delay={2} distance={24}><Chip text={shapeChip(shape, item.shape)} accent={accent} /></Rise>
        <Rise delay={5} distance={24}>
          <div style={{ height: 96 * 0.95, marginTop: 18, display: "flex", alignItems: "flex-end", fontFamily: fonts.display, fontWeight: 700, fontSize: Math.min(96, w / (item.name.length * 0.56)), lineHeight: 0.95, whiteSpace: "nowrap", letterSpacing: "-0.045em", color: color.text }}>{item.name}</div>
        </Rise>
        <Rise delay={8} distance={24}>
          <div style={{ fontFamily: fonts.mono, fontSize: 26, letterSpacing: "0.2em", color: accent, marginTop: 16, whiteSpace: "nowrap" }}>{item.club.toUpperCase()} · AGE {item.age}</div>
        </Rise>
        <Rise delay={11} distance={24}>
          <div style={{ fontFamily: fonts.body, fontWeight: 500, fontSize: 40, lineHeight: 1.2, color: color.textSecondary, marginTop: 20, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden", textWrap: "pretty" }}>{capFirst(item.real)}</div>
        </Rise>
        <Rise delay={12} distance={24} style={{ marginTop: "auto" }}>
          <FcRow item={item} edition={props.edition} accent={accent} number={84} delay={14} />
        </Rise>
      </div>
    </AbsoluteFill>
  );
};

const Misses: React.FC<{ misses: RosterMiss[]; items: RosterItem[]; edition: string }> = ({ misses, items, edition }) => {
  const exit = useExit();
  return (
    <AbsoluteFill style={{ opacity: 1 - exit }}>
      <div style={{ position: "absolute", left: safe.x, right: safe.x + safe.rail, top: 300, bottom: 1920 - 1370, display: "flex", flexDirection: "column", justifyContent: "center", gap: 46 }}>
        <Rise><div style={{ fontFamily: fonts.mono, fontSize: 30, letterSpacing: "0.24em", color: color.rose }}>WHERE THE CARD MISSES</div></Rise>
        {misses.map((x, i) => {
          const it = items.find((y) => y.name === x.name);
          return (
            <Rise key={x.name} delay={10 + i * 14} distance={40}>
              <div style={{ borderTop: `1px solid ${color.border}`, paddingTop: 26 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24 }}>
                  <div style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: Math.min(76, 560 / (x.name.length * 0.56)), lineHeight: 1, letterSpacing: "-0.04em", color: color.text, whiteSpace: "nowrap" }}>{x.name}</div>
                  <Chip text={x.note ? x.note.toUpperCase() : `NO FC ${edition} CARD`} accent={color.rose} size={22} outline={!x.note} />
                </div>
                {it ? <div style={{ fontFamily: fonts.body, fontSize: 36, lineHeight: 1.25, color: color.muted, marginTop: 14 }}>{capFirst(it.real)}</div> : null}
              </div>
            </Rise>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Verdict: React.FC<{ props: RundownProps }> = ({ props }) => {
  const v = props.verdict!;
  const it = (props.items as unknown as RosterItem[]).find((x) => x.name === v.name);
  const shape = props.shapes?.find((s) => s.key === it?.shape);
  const exit = useExit();
  const r = V.verdict.panels.card!;
  const w = r[2] - r[0];
  return (
    <AbsoluteFill style={{ opacity: 1 - exit }}>
      <div style={{ ...at(r), display: "flex", flexDirection: "column", paddingTop: 40 }}>
        <Rise><div style={{ fontFamily: fonts.mono, fontSize: 28, letterSpacing: "0.24em", color: color.amber }}>{v.eyebrow.toUpperCase()}</div></Rise>
        <Rise delay={6}>
          <div style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: Math.min(124, w / (v.name.length * 0.56)), lineHeight: 0.95, letterSpacing: "-0.05em", whiteSpace: "nowrap", marginTop: 22, ...gradientText() }}>{v.name}</div>
        </Rise>
        {it ? (
          <>
            <Rise delay={10}><div style={{ fontFamily: fonts.mono, fontSize: 26, letterSpacing: "0.2em", color: color.textSecondary, marginTop: 24 }}>{it.club.toUpperCase()} · AGE {it.age}</div></Rise>
            {shape ? <Rise delay={13}><div style={{ marginTop: 22 }}><Chip text={shapeChip(shape, it.shape)} accent={shapeColor(props.shapes, it.shape)} /></div></Rise> : null}
            <Rise delay={16}><div style={{ fontFamily: fonts.body, fontWeight: 500, fontSize: 44, lineHeight: 1.2, color: color.text, marginTop: 26, textWrap: "balance" }}>{capFirst(it.real)}</div></Rise>
          </>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

/** The end card over the verdict's still-running shot: where to read the piece. */
const RosterClose: React.FC<{ url: string; kicker: string }> = ({ url, kicker }) => {
  const frame = useCurrentFrame();
  const underline = interpolate(frame, [14, 38], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (x) => 1 - Math.pow(1 - x, 3) });
  const glow = `color-mix(in oklch, ${color.emerald} 40%, transparent)`;
  const r = V.verdict.panels.card!;
  return (
    <AbsoluteFill>
      <div style={{ ...at(r), display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", paddingTop: 40 }}>
        <Rise delay={4}><div style={{ fontFamily: fonts.mono, fontSize: 28, letterSpacing: "0.3em", color: color.emerald }}>THE FULL READ</div></Rise>
        <Rise delay={8}><div style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: 116, lineHeight: 1, letterSpacing: "-0.045em", ...gradientText(), marginTop: 18, whiteSpace: "nowrap" }}>scoutgamer.com</div></Rise>
        <div style={{ width: `${underline * 100}%`, maxWidth: 820, height: 6, borderRadius: 999, background: gradient, boxShadow: `0 0 30px ${glow}`, marginTop: 22 }} />
        <Rise delay={16}>
          <div style={{ marginTop: 36, display: "inline-flex", flexDirection: "column", alignItems: "center", gap: 10, padding: "20px 36px", borderRadius: 32, maxWidth: 880, background: `color-mix(in oklch, ${color.bg} 70%, transparent)`, border: `1px solid ${color.border}` }}>
            <span style={{ fontFamily: fonts.mono, fontSize: 24, letterSpacing: "0.2em", color: color.emerald }}>{section(url)}</span>
            <span style={{ fontFamily: fonts.body, fontWeight: 600, fontSize: 32, lineHeight: 1.25, color: color.text, textWrap: "balance" }}>{keepTogether(kicker)}</span>
          </div>
        </Rise>
      </div>
    </AbsoluteFill>
  );
};

// ── the composition ─────────────────────────────────────────────────────────────────

export const Roster: React.FC<RundownProps> = (props) => {
  const scenes = useMemo(() => timeline(props), [props]);
  const plan = usePlan(props, "vertical", scenes);
  const pictured = new Set(plan.flatMap((r) => r.scenes));
  const items = props.items as unknown as RosterItem[];
  const has = (scene: string) => scenes.some((t) => t.scene === scene);
  const seq = (scene: string) => { const t = scenes.find((x) => x.scene === scene)!; return { from: t.from, durationInFrames: t.frames }; };
  const asOf = props.asOf ? `FIGURES AS OF ${props.asOf.toUpperCase()}` : undefined;
  return (
    <Look.Provider value={{ theme: props.theme ?? "dark", band: props.captions?.length ? CAPTION_BAND : 0 }}>
    <AbsoluteFill style={{ ...themeVars(props.theme ?? "dark"), background: color.bg, color: color.text }}>
      {scenes.map((t) => <Sequence key={`stage-${t.scene}`} from={t.from} durationInFrames={t.frames}><Stage accent={accentOf(props, t.scene, t.kind)} /></Sequence>)}
      <Portraits plan={plan} qa={props.qa} />
      <Sequence {...seq("hook")}><Brand tag={section(props.url)} top={V.brandTop} /><RosterHook {...props} /></Sequence>
      {has("shapes") ? <Sequence {...seq("shapes")}><Brand top={V.brandTop} /><Shapes shapes={props.shapes!} items={items} /></Sequence> : null}
      {items.map((item, i) => {
        const id = `item-${String(i).padStart(2, "0")}`;
        return (
          <Sequence key={item.name} {...seq(id)}>
            <Brand tag={asOf} top={V.brandTop} />
            <RosterCard props={props} index={i} portrait={pictured.has(id)} />
          </Sequence>
        );
      })}
      {has("misses") ? <Sequence {...seq("misses")}><Brand tag={asOf} top={V.brandTop} /><Misses misses={props.misses!} items={items} edition={props.edition} /></Sequence> : null}
      {props.quote ? <Sequence {...seq("quote")}><Brand top={V.brandTop} /><Quote quote={props.quote} turn={props.turn} /></Sequence> : null}
      {has("verdict") ? <Sequence {...seq("verdict")}><Brand tag={asOf} top={V.brandTop} /><Verdict props={props} /></Sequence> : null}
      <Sequence {...seq("close")}><Brand top={V.brandTop} /><RosterClose url={props.url} kicker={props.kicker} /></Sequence>
      <Captions cues={props.captions} left={safe.x} right={safe.x + safe.rail} bottom={safe.bottom + 16} size={42} />
      <Grain />
    </AbsoluteFill>
    </Look.Provider>
  );
};
