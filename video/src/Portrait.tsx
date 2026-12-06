import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { color, fonts, useLook } from "./theme";
import { Hatch } from "./parts";
import { AI_LABEL, FEATHER, HEAD_MARGIN, LAYOUTS, gradientRect, labelRect, rectsAt, topScrimRect, transformAt, type Box, type PortraitRun } from "./portrait.mjs";

/**
 * Likeness mode (src/portrait.mjs): a named player's own image in his own scene, drawn
 * exactly where render.mjs proved it fits: at scale s with its top-left at (L, T), pushed
 * in 4 % about the head and risen 10 px over the run, sharp, with soft edges only where
 * an edge of the picture lies inside the frame, and a scrim between it and the text panel.
 * Every portrait carries a small "ILLUSTRATION: AI-GENERATED" tag (labelRect, kept off the face).
 * Every other scene stands on the plain brand Stage: no image, so no one's face.
 */

export type Rect = [number, number, number, number];
export type Layout = {
  W: number; H: number; zone: Rect; anchor: [number, number]; head: [number, number, number];
  cover: (number | null)[]; gradient: "below" | "left"; panels: Record<string, Rect | null>;
};
export type Format = "vertical" | "x";
export type { Box, PortraitRun };
/** An owner-made image of a named player (data/<slug>.json "likeness"). */
export type Likeness = { cover?: boolean; src: string; url?: string; width?: number; height?: number; face?: Box | null; head?: Box | null; marked?: string };

/** The layout rects for a format and layout kind: the same rects the check proved and the scenes position their panels from. */
export const layoutFor = (format: Format, kind: string): Layout => (LAYOUTS as unknown as Record<Format, Record<string, Layout>>)[format][kind];

/** Sharp and nearly untouched: the dark palette takes the highlights down a little. */
const FILTER = { dark: "brightness(0.94) saturate(1.05)", light: "none" };

const dim = (pct: number) => `color-mix(in oklch, ${color.bg} ${pct}%, transparent)`;

/** A soft edge on each side of the picture that comes inside the frame, none elsewhere. */
const ramp = (dir: string, a: boolean, b: boolean) =>
  `linear-gradient(${dir}, ${a ? `transparent 0px, black ${FEATHER}px` : "black 0px"}, ${b ? `black calc(100% - ${FEATHER}px), transparent 100%` : "black 100%"})`;

const Outline: React.FC<{ r: number[]; stroke: string; dashed?: boolean; label?: string }> = ({ r, stroke, dashed, label }) => (
  <div style={{ position: "absolute", left: r[0], top: r[1], width: r[2] - r[0], height: r[3] - r[1], border: `3px ${dashed ? "dashed" : "solid"} ${stroke}`, boxSizing: "border-box" }}>
    {label ? <div style={{ position: "absolute", left: 4, top: 2, fontFamily: "monospace", fontSize: 18, color: stroke }}>{label}</div> : null}
  </div>
);

/** One run: one image on one or more consecutive scenes, drawn in its own Sequence (local frames). */
const Run: React.FC<{ run: PortraitRun; qa?: boolean }> = ({ run, qa }) => {
  const frame = useCurrentFrame();
  const { theme } = useLook();
  const spec = run.spec!, img = run.img!, edges = run.edges!;
  const lay = layoutFor(run.format, run.layout);
  const t = run.frames > 1 ? Math.min(1, Math.max(0, frame / (run.frames - 1))) : 0;
  const { z, dy } = transformAt(spec, t);
  const fadeIn = run.fadeIn ? interpolate(frame, [0, run.fadeIn], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;
  const fadeOut = run.fadeOut ? interpolate(frame, [run.frames - 1 - run.fadeOut, run.frames - 1], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;
  const g = gradientRect(lay);
  const top = topScrimRect(lay);
  const label = labelRect(lay);
  const vMask = ramp("to bottom", edges.top, edges.bottom);
  const hMask = ramp("to right", edges.left, edges.right);
  const boxes = qa ? rectsAt(spec, img, t) : null;
  const grow = (r: number[], d: number) => [r[0] - d, r[1] - d, r[2] + d, r[3] + d];
  return (
    <AbsoluteFill style={{ opacity: Math.min(fadeIn, fadeOut) }}>
      <div
        style={{
          position: "absolute", left: spec.L, top: spec.T, width: img.width * spec.s, height: img.height * spec.s,
          transform: `translateY(${dy}px) scale(${z})`, transformOrigin: `${spec.origin[0] - spec.L}px ${spec.origin[1] - spec.T}px`,
          WebkitMaskImage: vMask, maskImage: vMask,
        }}
      >
        <Img src={staticFile(run.src)} style={{ display: "block", width: "100%", height: "100%", filter: FILTER[theme], WebkitMaskImage: hMask, maskImage: hMask }} />
      </div>
      {lay.gradient === "below" ? (
        <>
          {/* The brand row and the progress bar read on any picture: solid to the brand row's foot, clear by the zone's top, so never on the face (topScrimRect, checked). */}
          {top ? <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: top[3], background: `linear-gradient(to bottom, ${dim(92)} 0px, ${dim(92)} ${lay.panels.brand![3]}px, transparent 100%)` }} /> : null}
          {/* Into the text panel: clear above it, 94 % from just inside it down. */}
          <div style={{ position: "absolute", left: 0, right: 0, top: g[1], bottom: 0, background: `linear-gradient(to bottom, transparent 0px, ${dim(94)} ${g[3] - g[1]}px, ${dim(94)} 100%)` }} />
        </>
      ) : (
        // The left column's text runs to x 960: solid to just short of it, clear by 1020 (inside the rect the check keeps the face out of).
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: g[2], background: `linear-gradient(to right, ${dim(94)} 0px, ${dim(94)} ${g[0] + 40}px, ${dim(60)} ${g[0] + 80}px, transparent ${g[2]}px)` }} />
      )}
      {/* Still, not drifting with the picture: the AI label, on a dark pill so it reads on any paint. */}
      <div style={{ position: "absolute", left: label[0], top: label[1], width: label[2] - label[0], height: label[3] - label[1], display: "flex", justifyContent: "flex-end", alignItems: "center" }}>
        <span style={{ fontFamily: fonts.mono, fontSize: 18, lineHeight: 1, letterSpacing: "0.16em", whiteSpace: "nowrap", color: color.textSecondary, padding: "7px 14px", borderRadius: 999, background: dim(72) }}>{AI_LABEL.toUpperCase()}</span>
      </div>
      {boxes ? (
        <AbsoluteFill>
          <Outline r={lay.zone} stroke="#3ddc84" label="zone" />
          {Object.entries(lay.panels).map(([k, r]) => (r ? <Outline key={k} r={r} stroke="#ffffff" label={k} /> : null))}
          <Outline r={g} stroke="#ffd400" dashed label="scrim" />
          {top ? <Outline r={top} stroke="#ffd400" dashed label="top scrim" /> : null}
          <Outline r={label} stroke="#ffd400" label="ai label" />
          <Outline r={grow(boxes.head, (boxes.head[3] - boxes.head[1]) * HEAD_MARGIN)} stroke="#ff3df2" label="head+margin" />
          <Outline r={boxes.face} stroke="#3d8bff" label="face" />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

/** Every portrait run of the video, each in its own Sequence. */
export const Portraits: React.FC<{ plan: PortraitRun[]; qa?: boolean }> = ({ plan, qa }) => (
  <>
    {plan.map((run) => (
      <Sequence key={`${run.from}-${run.name}`} from={run.from} durationInFrames={run.frames}>
        <Run run={run} qa={qa} />
      </Sequence>
    ))}
  </>
);

/**
 * The neutral brand ground for a scene with no player's image: the background, a soft
 * glow in the scene's colour where the picture would be, faint hatching. No image of any
 * kind, so nobody's face behind somebody else's name.
 */
export const Stage: React.FC<{ accent?: string }> = ({ accent = color.emerald }) => {
  const { width, height } = useVideoConfig();
  const glow = width > height ? "ellipse 46% 70% at 75% 48%" : "ellipse 80% 34% at 50% 30%";
  return (
    <AbsoluteFill style={{ background: color.bg }}>
      <AbsoluteFill style={{ background: `radial-gradient(${glow}, color-mix(in oklch, ${accent} 16%, transparent) 0%, transparent 72%)` }} />
      <Hatch opacity={0.035} />
    </AbsoluteFill>
  );
};
