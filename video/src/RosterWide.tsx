import React, { useMemo } from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { Look, color, fonts, gradient, gradientText, themeVars } from "./theme";
import { Brand, Grain, Monogram, Rise, useIn, IN_PLACE } from "./parts";
import { Captions } from "./Captions";
import { keepTogether, section } from "./labels";
import { timeline } from "./timeline.mjs";
import { Portraits, Stage, layoutFor, type Rect } from "./Portrait";
// RundownWide imports this file: only use its exports inside components (an import cycle), never at the top level.
import { Quote } from "./RundownWide";
import type { RundownProps } from "./Rundown";
import {
  Chip, FcRow, Glyph, ShapeProgress, accentOf, at, capFirst, countWord, fitSize, shapeChip, shapeColor, shapeLabel, shapeWords, surname, usePlan, useExit,
  type RosterItem, type RosterMiss, type RosterShape,
} from "./Roster";

/**
 * The roster at 16:9 (1920×1080), for X: same data, timeline and voice-over as the
 * vertical reel (src/Roster.tsx). The text runs down the left column (x 120–960) and a
 * player's own image, when he has one, sits in the right half with his face clear of
 * the column; the brand row, the progress bar and the captions stay in the left column.
 */

const CAPTION_BAND = 100;
/** RundownWide's `wide` (X's player chrome): top 64, bottom 110, sides 120. */
const WIDE = { top: 64, bottom: 110, x: 120 };
const H = {
  progress: [120, 140, 960, 146] as Rect,
  hook: layoutFor("x", "hook"),
  card: layoutFor("x", "card"),
  verdict: layoutFor("x", "verdict"),
  /** Shapes and misses name several players and have no picture: they take the full width. */
  full: [WIDE.x, 180, 1920 - WIDE.x, 1080 - WIDE.bottom - 20] as Rect,
};

/** The brand row in the left column only, so its tag never crosses the portrait. */
const LeftBrand: React.FC<{ tag?: string }> = ({ tag }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 200 }}><Brand tag={tag} top={WIDE.top} x={WIDE.x} /></div>
);

const RosterHook: React.FC<RundownProps> = ({ kicker, items, countLabel, asOf }) => {
  const exit = useExit(10);
  const r = H.hook.panels.title!;
  const size = fitSize(kicker, r[2] - r[0], r[3] - r[1] - 140, 112, 56, 0.98);
  return (
    <AbsoluteFill style={{ opacity: 1 - exit }}>
      <div style={{ ...at(r), display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <Rise delay={IN_PLACE}><div style={{ fontFamily: fonts.mono, fontSize: 26, letterSpacing: "0.24em", color: color.emerald, marginBottom: 22 }}>{items.length} {countLabel ?? "PLAYERS"}</div></Rise>
        <Rise delay={IN_PLACE}>
          <div style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: size, lineHeight: 0.98, letterSpacing: "-0.05em", color: color.text, textWrap: "balance" }}>{keepTogether(kicker)}</div>
        </Rise>
        {asOf ? <Rise delay={IN_PLACE}><div style={{ fontFamily: fonts.mono, fontSize: 20, letterSpacing: "0.2em", color: color.muted, marginTop: 26 }}>FIGURES AS OF {asOf.toUpperCase()}</div></Rise> : null}
      </div>
    </AbsoluteFill>
  );
};

const Shapes: React.FC<{ shapes: RosterShape[]; items: RosterItem[] }> = ({ shapes, items }) => {
  const exit = useExit();
  return (
    <AbsoluteFill style={{ opacity: 1 - exit }}>
      <div style={{ ...at(H.full), overflow: "visible", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <Rise><div style={{ fontFamily: fonts.mono, fontSize: 28, letterSpacing: "0.24em", color: color.emerald }}>{countWord(shapes.length)} SHAPES</div></Rise>
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${shapes.length}, 1fr)`, gap: 60, marginTop: 50 }}>
          {shapes.map((s, i) => {
            const accent = shapeColor(shapes, s.key);
            const who = items.filter((it) => it.shape === s.key).map((it) => surname(it.name));
            return (
              <Rise key={s.key} delay={10 + i * 14} distance={40}>
                <div style={{ borderTop: `5px solid ${accent}`, paddingTop: 30, display: "flex", gap: 30 }}>
                  <Glyph shape={s.key} accent={accent} width={120} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: 76, lineHeight: 0.95, letterSpacing: "-0.04em", color: accent, whiteSpace: "nowrap" }}>{capFirst(shapeLabel(s))}</div>
                    <div style={{ fontFamily: fonts.body, fontWeight: 500, fontSize: 34, lineHeight: 1.2, color: color.text, marginTop: 12 }}>{capFirst(shapeWords(s))}</div>
                    <div style={{ fontFamily: fonts.body, fontSize: 28, lineHeight: 1.3, color: color.muted, marginTop: 12 }}>{who.join(" · ")}</div>
                  </div>
                </div>
              </Rise>
            );
          })}
        </div>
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
  const r = H.card.panels.card!;
  const w = r[2] - r[0];
  const z = H.card.zone;
  return (
    <AbsoluteFill style={{ opacity: 1 - exit, transform: `translateY(${-exit * 30}px)` }}>
      <ShapeProgress items={items} shapes={props.shapes} index={index} r={H.progress} gap={12} />
      {portrait ? null : (
        <div style={{ position: "absolute", left: z[0], top: z[1], width: z[2] - z[0], height: z[3] - z[1], display: "flex", alignItems: "center", justifyContent: "center", gap: 70, opacity: enter, transform: `scale(${0.94 + enter * 0.06})` }}>
          <Monogram name={item.name} size={330} accent={accent} />
          <Glyph shape={item.shape} side={item.side} accent={accent} width={236} />
        </div>
      )}
      <div style={{ ...at(r), display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <Rise delay={2} distance={24}><Chip text={shapeChip(shape, item.shape)} accent={accent} /></Rise>
        <Rise delay={5} distance={24}>
          <div style={{ height: 112 * 0.95, marginTop: 22, display: "flex", alignItems: "flex-end", fontFamily: fonts.display, fontWeight: 700, fontSize: Math.min(112, w / (item.name.length * 0.56)), lineHeight: 0.95, whiteSpace: "nowrap", letterSpacing: "-0.045em", color: color.text }}>{item.name}</div>
        </Rise>
        <Rise delay={8} distance={24}>
          <div style={{ fontFamily: fonts.mono, fontSize: 26, letterSpacing: "0.2em", color: accent, marginTop: 18, whiteSpace: "nowrap" }}>{item.club.toUpperCase()} · AGE {item.age}</div>
        </Rise>
        <Rise delay={11} distance={24}>
          <div style={{ fontFamily: fonts.body, fontWeight: 500, fontSize: 42, lineHeight: 1.2, color: color.textSecondary, marginTop: 24, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden", textWrap: "pretty" }}>{capFirst(item.real)}</div>
        </Rise>
        <Rise delay={12} distance={24} style={{ marginTop: 48 }}>
          <FcRow item={item} edition={props.edition} accent={accent} number={100} delay={14} />
        </Rise>
      </div>
    </AbsoluteFill>
  );
};

const Misses: React.FC<{ misses: RosterMiss[]; items: RosterItem[]; edition: string }> = ({ misses, items, edition }) => {
  const exit = useExit();
  return (
    <AbsoluteFill style={{ opacity: 1 - exit }}>
      <div style={{ ...at(H.full), overflow: "visible", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <Rise><div style={{ fontFamily: fonts.mono, fontSize: 28, letterSpacing: "0.24em", color: color.rose }}>WHERE THE CARD MISSES</div></Rise>
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${misses.length}, 1fr)`, gap: 60, marginTop: 50 }}>
          {misses.map((x, i) => {
            const it = items.find((y) => y.name === x.name);
            return (
              <Rise key={x.name} delay={10 + i * 14} distance={40}>
                <div style={{ borderTop: `1px solid ${color.border}`, paddingTop: 26 }}>
                  <Chip text={x.note ? x.note.toUpperCase() : `NO FC ${edition} CARD`} accent={color.rose} size={22} outline={!x.note} />
                  <div style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: Math.min(68, 480 / (x.name.length * 0.56)), lineHeight: 1, letterSpacing: "-0.04em", color: color.text, whiteSpace: "nowrap", marginTop: 24 }}>{x.name}</div>
                  {it ? <div style={{ fontFamily: fonts.body, fontSize: 32, lineHeight: 1.25, color: color.muted, marginTop: 14 }}>{capFirst(it.real)}</div> : null}
                </div>
              </Rise>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Verdict: React.FC<{ props: RundownProps }> = ({ props }) => {
  const v = props.verdict!;
  const it = (props.items as unknown as RosterItem[]).find((x) => x.name === v.name);
  const shape = props.shapes?.find((s) => s.key === it?.shape);
  const exit = useExit();
  const r = H.verdict.panels.card!;
  const w = r[2] - r[0];
  return (
    <AbsoluteFill style={{ opacity: 1 - exit }}>
      <div style={{ ...at(r), display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <Rise><div style={{ fontFamily: fonts.mono, fontSize: 26, letterSpacing: "0.24em", color: color.amber }}>{v.eyebrow.toUpperCase()}</div></Rise>
        <Rise delay={6}>
          <div style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: Math.min(124, w / (v.name.length * 0.56)), lineHeight: 0.95, letterSpacing: "-0.05em", whiteSpace: "nowrap", marginTop: 22, ...gradientText() }}>{v.name}</div>
        </Rise>
        {it ? (
          <>
            <Rise delay={10}><div style={{ fontFamily: fonts.mono, fontSize: 26, letterSpacing: "0.2em", color: color.textSecondary, marginTop: 24 }}>{it.club.toUpperCase()} · AGE {it.age}</div></Rise>
            {shape ? <Rise delay={13}><div style={{ marginTop: 22 }}><Chip text={shapeChip(shape, it.shape)} accent={shapeColor(props.shapes, it.shape)} /></div></Rise> : null}
            <Rise delay={16}><div style={{ fontFamily: fonts.body, fontWeight: 500, fontSize: 44, lineHeight: 1.2, color: color.text, marginTop: 28, textWrap: "balance" }}>{capFirst(it.real)}</div></Rise>
          </>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

const RosterClose: React.FC<{ url: string; kicker: string }> = ({ url, kicker }) => {
  const frame = useCurrentFrame();
  const underline = interpolate(frame, [14, 38], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (x) => 1 - Math.pow(1 - x, 3) });
  const glow = `color-mix(in oklch, ${color.emerald} 40%, transparent)`;
  const r = H.verdict.panels.card!;
  return (
    <AbsoluteFill>
      <div style={{ ...at(r), display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <Rise delay={4}><div style={{ fontFamily: fonts.mono, fontSize: 26, letterSpacing: "0.3em", color: color.emerald }}>THE FULL READ</div></Rise>
        <Rise delay={8}><div style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: 104, lineHeight: 1, letterSpacing: "-0.045em", ...gradientText(), marginTop: 14, whiteSpace: "nowrap" }}>scoutgamer.com</div></Rise>
        <div style={{ width: `${underline * 100}%`, maxWidth: 760, height: 6, borderRadius: 999, background: gradient, boxShadow: `0 0 30px ${glow}`, marginTop: 20 }} />
        <Rise delay={16}>
          <div style={{ marginTop: 36, display: "inline-flex", flexDirection: "column", gap: 10, padding: "20px 32px", borderRadius: 28, maxWidth: 820, background: `color-mix(in oklch, ${color.bg} 70%, transparent)`, border: `1px solid ${color.border}` }}>
            <span style={{ fontFamily: fonts.mono, fontSize: 22, letterSpacing: "0.2em", color: color.emerald }}>{section(url)}</span>
            <span style={{ fontFamily: fonts.body, fontWeight: 600, fontSize: 30, lineHeight: 1.25, color: color.text, textWrap: "balance" }}>{keepTogether(kicker)}</span>
          </div>
        </Rise>
      </div>
    </AbsoluteFill>
  );
};

export const RosterWide: React.FC<RundownProps> = (props) => {
  const scenes = useMemo(() => timeline(props), [props]);
  const plan = usePlan(props, "x", scenes);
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
      <Sequence {...seq("hook")}><LeftBrand tag={section(props.url)} /><RosterHook {...props} /></Sequence>
      {has("shapes") ? <Sequence {...seq("shapes")}><LeftBrand /><Shapes shapes={props.shapes!} items={items} /></Sequence> : null}
      {items.map((item, i) => {
        const id = `item-${String(i).padStart(2, "0")}`;
        return (
          <Sequence key={item.name} {...seq(id)}>
            <LeftBrand tag={asOf} />
            <RosterCard props={props} index={i} portrait={pictured.has(id)} />
          </Sequence>
        );
      })}
      {has("misses") ? <Sequence {...seq("misses")}><LeftBrand tag={asOf} /><Misses misses={props.misses!} items={items} edition={props.edition} /></Sequence> : null}
      {props.quote ? <Sequence {...seq("quote")}><LeftBrand /><Quote quote={props.quote} turn={props.turn} /></Sequence> : null}
      {has("verdict") ? <Sequence {...seq("verdict")}><LeftBrand tag={asOf} /><Verdict props={props} /></Sequence> : null}
      <Sequence {...seq("close")}><LeftBrand /><RosterClose url={props.url} kicker={props.kicker} /></Sequence>
      <Captions cues={props.captions} left={WIDE.x} right={1920 - 960} bottom={WIDE.bottom + 6} size={40} />
      <Grain />
    </AbsoluteFill>
    </Look.Provider>
  );
};
