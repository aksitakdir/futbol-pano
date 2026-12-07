// v3: a 30 s perfect loop on a 128 bpm bed (bar = 1.875 s). Generates every scene from one spec.
// node build.mjs   -> compositions/*.html + compositions/captions.html
import fs from "node:fs";

const BAR = 1.875;
const css = fs.readFileSync("src/flap.css", "utf8");
const js = fs.readFileSync("src/flap.js", "utf8");
const FONTS = `@font-face { font-family: "Space Grotesk"; src: url("assets/fonts/space-grotesk.ttf"); font-weight: 300 700; }`;
const J = (o) => JSON.stringify(o);

// Shared by every scene: full-bleed picture, flaps behind or in front of the cut-out player, scrims for type.
function scene({ id, dur, body, style = "", script }) {
  return `<template>
  <style>
    ${FONTS}
    ${css}
    #${id} { position: absolute; inset: 0; overflow: hidden; font-family: "Space Grotesk", sans-serif; }
    #${id} .pl-img { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; object-fit: cover; transform-origin: 50% 18%; }
    #${id} .pl-top { position: absolute; left: 0; top: 0; width: 1080px; height: 760px;
      background: linear-gradient(180deg, rgba(8,11,15,0.78) 0%, rgba(8,11,15,0.45) 55%, rgba(8,11,15,0) 100%); }
    #${id} .pl-bot { position: absolute; left: 0; top: 860px; width: 1080px; height: 1060px;
      background: linear-gradient(180deg, rgba(8,11,15,0) 0%, rgba(8,11,15,0.72) 30%, rgba(8,11,15,0.9) 100%); }
    #${id} .pl-rows { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; }
    #${id} .pl-rows .fl-row { position: absolute; }
    ${style}
  </style>
  <div id="${id}" data-composition-id="${id}" data-width="1080" data-height="1920">
    <div id="${id}-stage" class="clip" data-start="0" data-duration="${dur}" style="position:absolute;inset:0">
${body}
    </div>
  </div>
  <script>
    ${js}
    (function () {
      var tl = gsap.timeline({ paused: true });
      ${script}
      window.__timelines["${id}"] = tl;
    })();
  </script>
</template>
`;
}

// rows: [{ key, layer: "back"|"front", top, left, cells, w, h, gap, size, initial, steps, align, cls }]
function rowsJs(id, rows) {
  return rows.map((r) => `
      var ${r.key} = FLAP.row(document.getElementById("${id}-${r.layer || "back"}"), ${J({ cells: r.cells, w: r.w, h: r.h, gap: r.gap ?? 6, size: r.size, id: `${id}-${r.key}`, cls: r.cls || "" })});
      ${r.key}.el.style.left = "${r.left ?? Math.round(504 - (r.cells * r.w + (r.cells - 1) * (r.gap ?? 6)) / 2)}px"; ${r.key}.el.style.top = "${r.top}px";
      FLAP.set(${r.key}, ${J(r.initial || "")}, ${J(r.steps || [])}, ${J(r.align || "left")});`).join("");
}

function plate({ id, dur, img, cut, bg, fg, rows, extraBody = "", extraStyle = "", extraJs = "", paint = "" }) {
  const body = `      <img id="${id}-bg" class="pl-img" src="assets/img/${img}" alt="" />
      <div class="pl-top"></div>
      <div id="${id}-back" class="pl-rows"></div>
      <img id="${id}-cut" class="pl-img" src="assets/img/${cut}" alt="" />
      <div class="pl-bot"></div>
      <div id="${id}-front" class="pl-rows"></div>
${extraBody}`;
  const script = `${rowsJs(id, rows)}
      FLAP.drive(tl, [${rows.map((r) => r.key).join(", ")}], ${dur}, function (t) { ${paint} });
      // two-plane parallax: the cut-out player moves further than the picture behind him
      tl.fromTo("#${id}-bg", ${J({ scale: bg[0], y: bg[2] || 0 })}, ${J({ scale: bg[1], y: bg[3] || 0, duration: dur, ease: "none" })}, 0);
      tl.fromTo("#${id}-cut", ${J({ scale: fg[0], y: fg[2] || 0 })}, ${J({ scale: fg[1], y: fg[3] || 0, duration: dur, ease: "none" })}, 0);
      ${extraJs}`;
  return scene({ id, dur, body, style: extraStyle, script });
}

// the big two-row hook board, identical in the hook and the seam so the loop has no seam
const HOOK_ROW = { layer: "front", cells: 10, w: 68, h: 112, gap: 6, size: 94 };
const HOOK_CAM = { bg: [1.1, 1.0], fg: [1.16, 1.0] };

const scenes = {};

// 1. HOOK, bars 1-3 (0 - 5.625): the rule, on the board, over Smit
scenes.hook = plate({
  id: "hook", dur: 3 * BAR, img: "smit-v.jpg", cut: "smit-cut.png", bg: HOOK_CAM.bg, fg: HOOK_CAM.fg,
  rows: [
    { key: "r1", ...HOOK_ROW, top: 290, initial: "PRODUCE", steps: [{ at: 0.45, text: "DUTCH" }, { at: 2.05, text: "ONE" }, { at: 2.95, text: "PRODUCE" }] },
    { key: "r2", ...HOOK_ROW, top: 412, initial: "SELL AT 19", steps: [{ at: 0.55, text: "FOOTBALL" }, { at: 2.15, text: "RULE" }, { at: 3.05, text: "", flips: 3 }, { at: 4.3, text: "SELL" }, { at: 4.95, text: "SELL AT 19" }] },
  ],
});

// 2/4. THE BOARD: a full-frame departures board on the blurred stadium
const ROWS = [
  ["HATO", "20", "CHELSEA", 11.0], ["STEUR", "18", "NEWCASTLE", 11.88], ["ROTS", "20", "HOFFENHEIM", 13.12], ["MILAMBO", "21", "BRENTFORD", 13.96],
  ["READ", "20", "STAYING", 15.4], ["SMIT", "20", "STAYING", 15.4], ["BLOKZIJL", "21", "STAYING", 15.4], ["NIJSTAD", "18", "STAYING", 15.4],
  ["MARTES", "18", "STAYING", 15.4], ["VAN DEN ELSHOUT", "19", "STAYING", 15.4],
];
function board({ id, start, dur, rollCall }) {
  const L = (film) => +(film - start).toFixed(3);
  const lines = ROWS.map((r, i) => {
    const on = 0.55 + i * 0.27; // "Here are ten…" roll call, one row a beat
    const name = rollCall ? { initial: "", steps: [{ at: on, text: r[0], flips: 5, dur: 0.045, stagger: 0.018 }] } : { initial: r[0], steps: [] };
    const age = rollCall ? { initial: "", steps: [{ at: on + 0.18, text: r[1], flips: 4, dur: 0.045 }] } : { initial: r[1], steps: [] };
    const landed = r[3] <= start;
    const dest = landed ? { initial: r[2], steps: [] } : { initial: "", steps: L(r[3]) < dur ? [{ at: L(r[3]) - (r[2] === "STAYING" ? 0.42 : 0.6), text: r[2], flips: 6, dur: 0.05, stagger: 0.022 }] : [] };
    return { i, name, age, dest, at: L(r[3]), stay: r[2] === "STAYING" };
  });
  const body = `      <img id="${id}-bg" class="pl-img" src="assets/img/board-bg.jpg" alt="" />
      <div id="${id}-cam" class="bd-cam">
        <div class="bd-frame"></div>
        <div id="${id}-head" class="bd-head"></div>
        <div class="bd-cols"><span style="width:448px;padding-left:30px">PLAYER</span><span style="width:70px">AGE</span><span>DESTINATION</span></div>
        <div id="${id}-lines"></div>
      </div>`;
  const style = `
    #${id} .bd-cam { position: absolute; left: 0; top: 296px; width: 1080px; transform-origin: 504px 0; }
    #${id} .bd-frame { position: absolute; left: 40px; top: -26px; width: 1000px; height: 830px; border-radius: 20px;
      background: linear-gradient(180deg, rgba(20,22,27,0.94) 0%, rgba(13,14,18,0.94) 100%); box-shadow: 0 40px 90px rgba(0,0,0,0.6), inset 0 0 0 2px #262a31; }
    #${id} .bd-head { position: relative; margin-left: 124px; height: 84px; margin-bottom: 20px; }
    #${id} .bd-cols { position: relative; display: flex; margin-left: 124px; color: #8b939c; font-weight: 600; font-size: 28px; letter-spacing: 0.08em; margin-bottom: 14px; }
    #${id} .bd-line { position: relative; display: flex; align-items: center; gap: 12px; margin-left: 124px; height: 50px; margin-bottom: 10px; }
    #${id} .bd-lamp { width: 16px; height: 16px; border-radius: 50%; background: #2a2e35; flex: none; }`;
  const script = `
      var head = FLAP.row(document.getElementById("${id}-head"), ${J({ cells: 10, w: 56, h: 84, gap: 5, size: 70, id: `${id}-title` })});
      FLAP.set(head, ${J(rollCall ? "" : "DEPARTURES")}, ${J(rollCall ? [{ at: 0.05, text: "DEPARTURES", flips: 6 }] : [])});
      var all = [head], lines = [];
      var host = document.getElementById("${id}-lines");
      ${J(lines)}.forEach(function (l) {
        var line = document.createElement("div"); line.className = "bd-line";
        var lamp = document.createElement("i"); lamp.className = "bd-lamp"; line.appendChild(lamp); host.appendChild(line);
        var o = function (n, k) { return { cells: n, w: 26, h: 50, gap: 2, size: 42, id: "${id}-" + k + "-" + l.i }; };
        var name = FLAP.row(line, o(15, "n")), age = FLAP.row(line, o(2, "a")), dest = FLAP.row(line, o(10, "d"));
        FLAP.set(name, l.name.initial, l.name.steps); FLAP.set(age, l.age.initial, l.age.steps); FLAP.set(dest, l.dest.initial, l.dest.steps);
        all.push(name, age, dest); lines.push({ lamp: lamp, name: name, age: age, dest: dest, at: l.at, stay: l.stay });
      });
      FLAP.drive(tl, all, ${dur}, function (t) {
        lines.forEach(function (l) {
          var landed = t >= l.at;
          l.lamp.style.background = !landed ? "#2a2e35" : l.stay ? "#ff8a2a" : "#6b2b22";
          l.dest.el.classList.toggle("orange", landed && l.stay);
          [l.name, l.age, l.dest].forEach(function (r) { r.el.classList.toggle("dim", landed && !l.stay); });
        });
      });
      tl.fromTo("#${id}-bg", { scale: 1.08 }, { scale: 1.0, duration: ${dur}, ease: "none" }, 0);
      ${rollCall
        ? `tl.fromTo("#${id}-cam", { scale: 1.35, y: -40 }, { scale: 1.0, y: 0, duration: 1.1, ease: "power3.out" }, 0);`
        : `tl.fromTo("#${id}-cam", { scale: 1.0, y: 0 }, { scale: 1.05, y: 10, duration: ${L(15.0)}, ease: "power1.in" }, 0);
      tl.to("#${id}-cam", { scale: 0.97, y: 0, duration: 0.35, ease: "power4.out" }, ${L(15.0)});`}`;
  return scene({ id, dur, body, style, script });
}
scenes.board1 = board({ id: "board1", start: 3 * BAR, dur: 2 * BAR, rollCall: true });

// 3. HATO, bar 6 (9.375 - 11.25): the one who left; "Chelsea" lands on the word (11.0)
scenes.hato = plate({
  id: "hato", dur: BAR, img: "hato-v.jpg", cut: "hato-cut.png", bg: [1.0, 1.05], fg: [1.0, 1.09],
  rows: [
    { key: "a", layer: "front", cells: 8, w: 60, h: 92, size: 76, top: 900, initial: "", steps: [{ at: 0.2, text: "LEFT FOR", flips: 5 }] },
    { key: "b", layer: "front", cells: 8, w: 60, h: 92, size: 76, top: 1002, initial: "", steps: [{ at: 11.0 - 9.375 - 0.55, text: "CHELSEA", flips: 6 }] },
  ],
  paint: `b.el.classList.toggle("dimwarm", true);`,
});

scenes.board2 = board({ id: "board2", start: 6 * BAR, dur: 3 * BAR, rollCall: false });

// 6. SMIT, bars 10-11 (16.875 - 20.625): STAYING lands on "met" (19.72)
scenes.smit = plate({
  id: "smit", dur: 2 * BAR, img: "smit-v.jpg", cut: "smit-cut.png", bg: [1.02, 1.12, 0, -20], fg: [1.04, 1.2, 0, -30],
  rows: [
    { key: "a", layer: "front", cells: 10, w: 68, h: 112, gap: 6, size: 94, top: 290, initial: "", steps: [{ at: 0.05, text: "KEES SMIT", flips: 6 }] },
    { key: "b", layer: "front", cells: 10, w: 68, h: 112, gap: 6, size: 94, top: 412, initial: "AZ", steps: [{ at: 19.72 - 16.875 - 0.55, text: "STAYING", flips: 6 }] },
  ],
  paint: `b.el.classList.toggle("orange", t >= ${(19.72 - 16.875).toFixed(2)});`,
});

// 7. READ, bars 12-13 (20.625 - 24.375): six assists, fifteen starts, counted on the drum
scenes.read = plate({
  id: "read", dur: 2 * BAR, img: "read-v.jpg", cut: "read-cut.png", bg: [1.12, 1.02, -30, 0], fg: [1.18, 1.02, -40, 0],
  rows: [
    { key: "n", layer: "front", cells: 12, w: 58, h: 104, gap: 5, size: 88, top: 300, initial: "GIVAIRO READ" },
    { key: "a", layer: "front", cells: 1, w: 96, h: 150, gap: 6, size: 128, left: 150, top: 900, initial: "0", steps: [{ at: 22.22 - 20.625 - 0.5, text: "6", flips: 7, dur: 0.06 }], cls: "orange" },
    { key: "s", layer: "front", cells: 2, w: 96, h: 150, gap: 6, size: 128, left: 560, top: 900, initial: "00", steps: [{ at: 23.2 - 20.625 - 0.66, text: "15", flips: 9, dur: 0.06 }] },
  ],
  extraBody: `      <div class="rd-lab" style="left:150px">ASSISTS</div><div class="rd-lab" style="left:560px">STARTS</div>`,
  extraStyle: `#read .rd-lab { position: absolute; top: 1062px; color: #eef1f4; font-weight: 700; font-size: 36px; letter-spacing: 0.1em; }`,
});

// 8. SIX OF TEN, bar 14 (24.375 - 26.25)
scenes.six = scene({
  id: "six", dur: BAR,
  body: `      <img id="six-bg" class="pl-img" src="assets/img/board-bg.jpg" alt="" />
      <div id="six-big" class="pl-rows"></div>
      <div id="six-sub">STILL AT HOME</div>`,
  style: `#six-sub { position: absolute; left: 120px; top: 1010px; width: 768px; text-align: center; color: #eef1f4; font-weight: 700; font-size: 52px; letter-spacing: 0.08em; }`,
  script: `var big = FLAP.row(document.getElementById("six-big"), ${J({ cells: 4, w: 176, h: 300, gap: 10, size: 250, id: "six-digits" })});
      big.el.style.left = "${504 - (4 * 176 + 30) / 2}px"; big.el.style.top = "560px";
      FLAP.set(big, "", [{ at: -0.05, text: "6/10", flips: 3, dur: 0.06, stagger: 0.12 }]);
      FLAP.drive(tl, [big], ${BAR}, function () { big.cells.forEach(function (c, i) { var g = i === 0 ? "#ff8a2a" : i === 1 ? "#77716a" : ""; [c.top, c.bot, c.ga, c.gb].forEach(function (x) { x.style.color = g; }); }); });
      tl.fromTo("#six-big", { scale: 1.18 }, { scale: 1.0, duration: 0.5, ease: "power3.out" }, 0);
      tl.fromTo("#six-sub", { clipPath: "inset(0 50% 0 50%)" }, { clipPath: "inset(0 0% 0 0%)", duration: 0.35, ease: "power3.out" }, 0.45);
      tl.fromTo("#six-bg", { scale: 1.0 }, { scale: 1.06, duration: ${BAR}, ease: "none" }, 0);`,
});

// 9-10. CTA + SEAM, bars 15-16 (26.25 - 30): full list, scoutgamer.com, then the board turns back into the hook
const SEAM = 2 * BAR;
scenes.seam = plate({
  id: "seam", dur: SEAM, img: "smit-v.jpg", cut: "smit-cut.png", bg: [HOOK_CAM.bg[1], HOOK_CAM.bg[0]], fg: [HOOK_CAM.fg[1], HOOK_CAM.fg[0]],
  rows: [
    { key: "r1", ...HOOK_ROW, top: 290, initial: "", steps: [{ at: 0.0, text: "FULL LIST", flips: 5 }, { at: 2.35, text: "PRODUCE", flips: 6 }] },
    { key: "r2", ...HOOK_ROW, top: 412, initial: "", steps: [{ at: 0.12, text: "6 STAYED", flips: 5 }, { at: 2.5, text: "SELL AT 19", flips: 6 }] },
    { key: "u", layer: "front", cells: 14, w: 50, h: 84, gap: 4, size: 68, top: 960, initial: "", steps: [{ at: 0.35, text: "SCOUTGAMER.COM", flips: 5, dur: 0.045, stagger: 0.02 }, { at: 2.1, text: "", flips: 3, dur: 0.04, stagger: 0.01 }] },
  ],
  paint: `r2.el.classList.toggle("orange", t < 2.5);`,
  extraBody: `      <div id="seam-lock"><div id="seam-sg"><b>SG</b></div><div id="seam-word">Scout Gamer</div></div>`,
  extraStyle: `#seam-lock { position: absolute; left: 130px; top: 806px; display: flex; align-items: center; gap: 22px; }
    #seam-sg { width: 100px; height: 100px; border-radius: 22px; background: #1c232b; box-shadow: inset 0 0 0 2px #2a323c; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 44px; }
    #seam-sg b { background: linear-gradient(135deg, #3fe0a8, #5fd8ee); -webkit-background-clip: text; background-clip: text; color: transparent; }
    #seam-word { color: #eef1f4; font-weight: 700; font-size: 72px; letter-spacing: -0.03em; }`,
  extraJs: `tl.fromTo("#seam-lock", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.4, ease: "power3.out" }, 0.2);
      tl.to("#seam-lock", { clipPath: "inset(0 0% 0 100%)", duration: 0.3, ease: "power2.in" }, 2.05);
      tl.fromTo(u.el, { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "power2.in" }, 2.3);`,
});

for (const [name, html] of Object.entries(scenes)) fs.writeFileSync(`compositions/${name}.html`, html);

// ---- captions: the script's words, timed by the transcript; one fixed band, karaoke
const SCRIPT = "For years, Dutch football had one rule. | Produce the player. Sell him at nineteen. | Here are ten of the best young Dutch footballers right now. | Four left: Chelsea, Newcastle, Hoffenheim, Brentford. | Six are still at home. | AZ put a price on Kees Smit that nobody met. | Feyenoord kept Givairo Read. | Six assists in fifteen starts. | Six of ten. | The full list is on Scout Gamer.";
const tr = JSON.parse(fs.readFileSync("assets/audio/transcript.json", "utf8"));
const times = (tr.words || tr).map((w) => w.start);
const phrases = SCRIPT.split("|").map((p) => p.trim().split(/\s+/));
if (times.length !== phrases.flat().length) throw new Error(`timing ${times.length} vs script ${phrases.flat().length}`);
let k = 0;
const groups = phrases.map((ws, gi) => {
  const first = k;
  const spans = ws.map((w) => `<b data-s="${times[k++].toFixed(2)}">${w}</b>`).join(" ");
  const start = gi === 0 ? 0 : times[first] - 0.12;
  const end = gi + 1 < phrases.length ? times[k] - 0.12 : 28.4;
  return `    <div id="cap-${gi + 1}" class="clip cap" data-start="${start.toFixed(2)}" data-duration="${(end - start).toFixed(2)}"><span>${spans}</span></div>`;
});
// the loop: the first line is already waiting, unlit, in the last half second, exactly as frame 0 shows it
groups.push(`    <div id="cap-seam" class="clip cap" data-start="29.4" data-duration="0.6"><span>${phrases[0].map((w) => `<b data-s="99">${w}</b>`).join(" ")}</span></div>`);
fs.writeFileSync("compositions/captions.html", `<template>
  <style>
    ${FONTS}
    #captions { position: absolute; inset: 0; font-family: "Space Grotesk", sans-serif; }
    .cap { position: absolute; left: 120px; top: 1134px; width: 768px; text-align: center; font-weight: 700; font-size: 42px;
      line-height: 1.2; letter-spacing: -0.005em; text-shadow: 0 2px 16px rgba(0,0,0,0.55); }
    .cap b { font-weight: 700; color: rgba(238,241,244,0.42); }
  </style>
  <div id="captions" data-composition-id="captions" data-width="1080" data-height="1920">
${groups.join("\n")}
  </div>
  <script>
    (function () {
      var ws = Array.prototype.slice.call(document.querySelectorAll("#captions .cap b"));
      var tt = 0, d = {};
      Object.defineProperty(d, "t", { configurable: true, get: function () { return tt; }, set: function (v) {
        tt = v; ws.forEach(function (w) { w.style.color = v >= parseFloat(w.dataset.s) - 0.03 ? "#ffffff" : "rgba(238,241,244,0.42)"; }); } });
      var tl = gsap.timeline({ paused: true });
      tl.to(d, { t: 30, duration: 30, ease: "none" }, 0);
      d.t = 0;
      window.__timelines["captions"] = tl;
    })();
  </script>
</template>
`);
console.log("built:", Object.keys(scenes).join(", "), "+ captions");
