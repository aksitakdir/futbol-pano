/* Split-flap engine shared by every scene (inlined into compositions/*.html by build.mjs).
   Pure function of composition time: paint(t) rebuilds every cell from t alone.
   Physics after the registry's split-flap-board block: a flap falls with constant angular
   acceleration, theta = 180 * p^2, top leaf until 90 degrees, bottom leaf after. */
var FLAP = (function () {
  var GLYPHS = "ABCDEFGHIJKLMNOPRSTUVWXYZ0123456789";
  function hash(a, b, c) {
    var h = (a * 374761393 + b * 668265263 + c * 2246822519) >>> 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
    return (h ^ (h >>> 16)) >>> 0;
  }
  function face(cls, h, top, size) {
    var f = document.createElement("div");
    f.className = "fl-face " + cls;
    var g = document.createElement("span");
    g.className = "fl-glyph";
    g.style.height = h + "px";
    g.style.lineHeight = h + "px";
    g.style.fontSize = size + "px";
    g.style.top = top + "px";
    f.appendChild(g);
    return f;
  }
  // opts: { cells, w, h, gap, size, id, cls }
  function row(host, opts) {
    var el = document.createElement("div");
    el.className = "fl-row " + (opts.cls || "");
    if (opts.id) el.id = opts.id;
    el.style.gap = (opts.gap == null ? 4 : opts.gap) + "px";
    var cells = [];
    for (var i = 0; i < opts.cells; i++) {
      var c = document.createElement("div");
      c.className = "fl-cell";
      c.style.width = opts.w + "px";
      c.style.height = opts.h + "px";
      c.setAttribute("data-layout-allow-overlap", "");
      c.setAttribute("data-layout-allow-occlusion", "");
      c.setAttribute("data-layout-allow-overflow", "");
      var top = face("fl-top", opts.h, 0, opts.size);
      var bot = face("fl-bot", opts.h, -Math.round(opts.h / 2), opts.size);
      var la = face("fl-la", opts.h, 0, opts.size);
      var lb = face("fl-lb", opts.h, -Math.round(opts.h / 2), opts.size);
      var seam = document.createElement("div");
      seam.className = "fl-seam";
      c.appendChild(top); c.appendChild(bot); c.appendChild(la); c.appendChild(lb); c.appendChild(seam);
      el.appendChild(c);
      cells.push({ top: top.firstChild, bot: bot.firstChild, la: la, lb: lb, ga: la.firstChild, gb: lb.firstChild });
    }
    host.appendChild(el);
    return { el: el, cells: cells, n: opts.cells, steps: [] };
  }
  function pad(s, n, align) {
    s = String(s).toUpperCase();
    if (s.length >= n) return s.slice(0, n);
    if (align === "right") return " ".repeat(n - s.length) + s;
    if (align === "center") { var l = Math.floor((n - s.length) / 2); return " ".repeat(l) + s + " ".repeat(n - s.length - l); }
    return s + " ".repeat(n - s.length);
  }
  // r.steps: [{ at, text, flips, dur, stagger }] in time order; text before the first step = r.initial
  function set(r, initial, steps, align) {
    r.initial = pad(initial || "", r.n, align);
    r.steps = steps.map(function (s, k) {
      return { at: s.at, text: pad(s.text, r.n, align), flips: s.flips || 7, dur: s.dur || 0.055, stagger: s.stagger == null ? 0.03 : s.stagger, seed: k + 1 };
    });
  }
  function clear(leaf, g) { leaf.style.opacity = "0"; leaf.style.transform = ""; leaf.style.filter = ""; g.textContent = ""; }
  function show(leaf, g, ch, ang, shade) { g.textContent = ch; leaf.style.opacity = "1"; leaf.style.transform = "rotateX(" + ang.toFixed(2) + "deg)"; leaf.style.filter = "brightness(" + shade + ")"; }
  function chAt(prev, next, step, i, k, n) {
    // k-th character of cell i during a step: 0 = prev, n = next, between = drum noise
    if (k <= 0) return prev;
    if (k >= n) return next;
    return GLYPHS.charAt(hash(i + 1, k, step.seed * 97 + Math.round(step.at * 10)) % GLYPHS.length);
  }
  function paintRow(r, t) {
    var cur = r.initial, active = null, prevText = r.initial;
    for (var s = 0; s < r.steps.length; s++) {
      if (t >= r.steps[s].at) { prevText = s ? r.steps[s - 1].text : r.initial; active = r.steps[s]; cur = active.text; }
    }
    for (var i = 0; i < r.cells.length; i++) {
      var c = r.cells[i];
      var out, inc, flipping = false, p = 0;
      if (!active) { out = r.initial.charAt(i); }
      else {
        var prev = prevText.charAt(i), next = active.text.charAt(i);
        var n = prev === next ? 0 : active.flips + (i % 3);
        var raw = (t - active.at - i * active.stagger) / active.dur;
        if (n === 0 || raw <= 0) { out = n === 0 ? next : prev; }
        else {
          var k = Math.floor(raw); p = raw - k;
          if (k >= n) { out = next; }
          else { out = chAt(prev, next, active, i, k, n); inc = chAt(prev, next, active, i, k + 1, n); flipping = p > 0; }
        }
      }
      var o = out === " " ? "" : out;
      if (!flipping) {
        if (c.top.textContent !== o) c.top.textContent = o;
        if (c.bot.textContent !== o) c.bot.textContent = o;
        clear(c.la, c.ga); clear(c.lb, c.gb);
        continue;
      }
      var nx = inc === " " ? "" : inc;
      c.top.textContent = nx; c.bot.textContent = o;
      var th = 180 * p * p, sh = (1 - 0.55 * Math.sin(th * Math.PI / 180)).toFixed(3);
      if (th < 90) { show(c.la, c.ga, o, -th, sh); clear(c.lb, c.gb); }
      else { clear(c.la, c.ga); show(c.lb, c.gb, nx, 180 - th, sh); }
    }
  }
  // drive a list of rows from a timeline; GSAP skips callbacks on seek, so a setter does the painting
  function drive(tl, rows, duration, extra) {
    var tt = 0, d = {};
    Object.defineProperty(d, "t", { configurable: true, get: function () { return tt; },
      set: function (v) { tt = v; for (var i = 0; i < rows.length; i++) paintRow(rows[i], v); if (extra) extra(v); } });
    tl.to(d, { t: duration, duration: duration, ease: "none" }, 0);
    d.t = 0;
  }
  return { row: row, set: set, drive: drive, pad: pad };
})();
