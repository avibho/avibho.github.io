/* The two animations. */
(() => {
const $ = id => document.getElementById(id);
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches, copper = "#eba36c", FONT = '500 13px "Schibsted Grotesk",system-ui,sans-serif';

/* ---------- shared player: play, pause and scrub ---------- */
function player(button, strip, label, seconds, seek, start) {
  let at = start, frame = 0;
  const go = f => { at = Math.max(0, Math.min(1, f)); seek(at); };
  const stop = () => { cancelAnimationFrame(frame); frame = 0; button.textContent = label; };
  const play = () => {
    const t0 = performance.now(), from = at >= .999 ? 0 : at;
    button.textContent = "Pause";
    const step = now => { go(from + (now - t0) / 1000 / seconds); at < 1 ? frame = requestAnimationFrame(step) : stop(); };
    frame = requestAnimationFrame(step);
  };
  button.onclick = () => frame ? stop() : play();
  const scrub = e => { if (e.type === "pointermove" && frame) return; stop(); const b = strip.getBoundingClientRect(); go((e.clientX - b.left) / b.width); };
  if (strip) for (const e of ["pointermove", "pointerdown"]) strip.addEventListener(e, scrub);
  return { redraw: () => seek(at), playFrom(f) { at = f; if (!frame) play(); } };
}

/* ---------- launch, deployment and debris detection ----------
   Drawn with one scale for altitude and downrange distance: Earth's radius is
   6371 km and the target orbit is 500 km. Time runs 0 to 1: ascent until
   DEPLOY, then five debris passes. Pulses use sech squared, the shape of a
   Korteweg-de Vries soliton; taller ones are narrower and lead. */
const cv = $("leo"), DEPLOY = .36, SEP = .36, ALT = 500, RE = 6371, SPEED = .115;
const fit = c => { const d = Math.min(devicePixelRatio || 1, 2), w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } const g = c.getContext("2d"); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return [g, w, h]; };
const rnd = k => { const x = Math.sin(k * 127.1 + 3.7) * 43758.5; return x - Math.floor(x); };
const clamp = x => Math.max(0, Math.min(1, x));
const debris = [[.52, .9, -70], [.62, .6, 52], [.715, 1, -118], [.81, .7, 78], [.905, .85, -52]].map(([t, size, off], k) => ({ t, size, off, hear: t - .04, turn: k * 1.7, k }));
const signal = t => { let y = 0; for (const p of debris) for (let i = 0; i < 3; i++) { const a = p.size * (1 - .27 * i), x = (t - p.hear - i * .013) * 250 * Math.sqrt(a); if (Math.abs(x) < 12) y += a / Math.cosh(x) ** 2; } return y; };

function leo(t) {
  const [g, w, h] = fit(cv); if (!w) return;
  const px = h * .62 / ALT, R = RE * px, cx = w / 2, ground = h * .92, cy = ground + R;
  const at = (alt, a) => [cx + (R + alt * px) * Math.sin(a), cy - (R + alt * px) * Math.cos(a)];
  const say = (s, x, y, align = "left", o = 1) => { g.font = FONT; g.textAlign = align; g.fillStyle = "#fff"; g.globalAlpha = o; g.fillText(s, x, y); g.globalAlpha = 1; };
  const arc = alt => { g.beginPath(); g.arc(cx, cy, R + alt * px, -Math.PI / 2 - .5, -Math.PI / 2 + .5); };
  const edge = (w / 2) / R, satAngle = s => edge * (.02 + .3 * (s - DEPLOY) / (1 - DEPLOY));
  g.lineCap = "round"; g.lineJoin = "round";

  /* sky, thinning atmosphere, Earth's limb */
  const sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, "#04080f"); sky.addColorStop(.7, "#081426"); sky.addColorStop(1, "#0d2440"); g.fillStyle = sky; g.fillRect(0, 0, w, h);
  for (let k = 0; k < 120; k++) { g.fillStyle = "#fff"; g.globalAlpha = .12 + .5 * rnd(k + 200) ** 3; const s = .7 + .7 * rnd(k + 500); g.fillRect(rnd(k + 100) * w, rnd(k + 300) * h * .8, s, s); }
  g.globalAlpha = 1;
  const air = g.createRadialGradient(cx, cy, R, cx, cy, R + 130 * px); air.addColorStop(0, "rgb(126 196 255/.75)"); air.addColorStop(.18, "rgb(70 140 220/.38)"); air.addColorStop(.6, "rgb(50 110 190/.1)"); air.addColorStop(1, "rgb(40 90 170/0)");
  g.fillStyle = air; g.beginPath(); g.arc(cx, cy, R + 130 * px, 0, 7); g.arc(cx, cy, R, 0, 7, true); g.fill();
  const land = g.createLinearGradient(0, ground - 4, 0, h); land.addColorStop(0, "#1b4a63"); land.addColorStop(1, "#071925"); g.fillStyle = land; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
  g.strokeStyle = "rgb(190 228 255/.85)"; g.lineWidth = 1; arc(0); g.stroke();

  /* altitude scale */
  const x0 = 34;
  g.strokeStyle = "#fff"; g.lineWidth = 1;
  for (let a = 0; a <= 700; a += 100) { const y = ground - a * px; if (y < 24) break; g.globalAlpha = .55; g.beginPath(); g.moveTo(x0, y); g.lineTo(x0 + 6, y); g.stroke(); say(String(a), x0 - 5, y + 4, "right", .8); }
  g.globalAlpha = .55; g.beginPath(); g.moveTo(x0, ground); g.lineTo(x0, 24); g.stroke(); g.globalAlpha = 1;
  say("Altitude, km", 2, 13, "left", .8);
  g.setLineDash([2, 5]); g.globalAlpha = .4; arc(100); g.stroke(); g.globalAlpha = .6; g.setLineDash([5, 5]); arc(ALT); g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
  const slim = w < 440, low = at(100, edge * .45);
  say(slim ? "Kármán line" : "Kármán line, 100 km", w - 4, low[1] - 7, "right", .75); 

  /* ascent: slow and vertical first, then a gravity turn */
  const u = clamp(t / DEPLOY), ease = s => s ** 1.9, A0 = -edge * .62, A1 = satAngle(DEPLOY);
  const climb = s => { const v = ease(s); return at(ALT * (1 - (1 - v) ** 2), A0 + (A1 - A0) * v ** 1.7); };
  const heading = s => { const [a, b] = climb(Math.max(0, s - .01)), [c, d] = climb(s + .01); return Math.atan2(d - b, c - a); };
  const path = (a, b) => { g.beginPath(); for (let i = 0; i <= 80; i++) { const q = climb(a + (b - a) * i / 80); i ? g.lineTo(...q) : g.moveTo(...q); } g.stroke(); };
  g.strokeStyle = copper; g.lineWidth = 1; g.globalAlpha = .3; g.setLineDash([2, 4]); path(0, 1); g.setLineDash([]);
  g.globalAlpha = t > DEPLOY ? .55 : 1; g.lineWidth = 1.5; if (u > 0) path(0, u); g.globalAlpha = 1;
  const body = (x, y, dir, stages, burn, fade = 1) => {
    g.save(); g.translate(x, y); g.rotate(dir); g.globalAlpha = fade;
    const len = stages === 2 ? 30 : 13, front = stages === 0 ? 0 : 12, hull = g.createLinearGradient(0, -3, 0, 3); hull.addColorStop(0, "#fff"); hull.addColorStop(.55, "#cfd6dd"); hull.addColorStop(1, "#737d88");
    if (burn) { const f = (stages === 2 ? 26 : 34) + 5 * Math.sin(t * 1700), wide = stages === 2 ? 3 : 6, pl = g.createLinearGradient(-len, 0, -len - f, 0); pl.addColorStop(0, "rgb(255 244 220/.95)"); pl.addColorStop(.25, "rgb(255 178 104/.7)"); pl.addColorStop(1, "rgb(235 130 70/0)"); g.fillStyle = pl; g.beginPath(); g.moveTo(-len, -1.6); g.quadraticCurveTo(-len - f * .5, -wide, -len - f, 0); g.quadraticCurveTo(-len - f * .5, wide, -len, 1.6); g.fill(); }
    g.fillStyle = hull; g.fillRect(-len, -2, len, 4);
    if (front) { g.beginPath(); g.moveTo(0, -2); g.lineTo(1.5, -2.8); g.lineTo(front - 5, -2.8); g.quadraticCurveTo(front - 1, -1.8, front, 0); g.quadraticCurveTo(front - 1, 1.8, front - 5, 2.8); g.lineTo(1.5, 2.8); g.lineTo(0, 2); g.fill(); }
    g.strokeStyle = "#2b333c"; g.lineWidth = .8; for (const x of stages === 2 ? [-13, 0] : [0]) { g.beginPath(); g.moveTo(x, -2); g.lineTo(x, 2); g.stroke(); }
    g.restore(); g.globalAlpha = 1;
  };
  if (u >= SEP) {
    const [x, y] = climb(SEP), d = (u - SEP) * 1.7;
        if (d < 1) body(x + d * w * .07, y - (d * .35 - d * d * .75) * h * .3, heading(SEP) + d * 2, 0, false, 1 - d);
  }
  if (t < DEPLOY) body(...climb(u), heading(u), u < SEP ? 2 : 1, t > 0);
  else { const [x, y] = climb(1), d = (t - DEPLOY) / .22; if (d < 1) body(x - d * 16, y + d * d * 12, heading(.99) + d * .3, 0, false, 1 - d); }

  /* satellite, debris and the pulses that run ahead of it */
  if (t >= DEPLOY) {
    const a = satAngle(t), [sx, sy] = at(ALT, a), open = clamp((t - DEPLOY) / .07), live = clamp((t - DEPLOY - .05) / .05);
    for (const p of debris) {
      const gap = (p.t - t) / SPEED * edge * .5, da = a + gap, [x, y] = at(ALT + p.off + gap / edge * p.off * .25, da), heard = t >= p.hear;
      if (x < x0 + 14 || x > w + 40) continue;
      const vis = live * clamp((x - x0 - 14) / 40);
      for (let i = 0; i < 3; i++) {      /* density pulses, strongest in front */
        const lead = 30 - i * 9, b = 9 + 3.4 * lead / 9;
        for (const [o, k] of [[-1.6, .3], [0, 1], [1.6, .3]]) { g.strokeStyle = copper; g.globalAlpha = vis * k * (.95 - .25 * i); g.lineWidth = 1.5; g.beginPath(); g.ellipse(x - lead + o + 9, y, 9, b, 0, Math.PI - .85, Math.PI + .85); g.stroke(); }
      }
      g.globalAlpha = vis; g.save(); g.translate(x, y); g.rotate(p.turn + t * 8); const s = 2.6 + 2.2 * p.size;
      g.fillStyle = "#e3e6ea"; g.beginPath(); g.moveTo(-s, -s * .3); g.lineTo(-s * .1, -s); g.lineTo(s * .9, -s * .4); g.lineTo(s * .2, s * .2); g.fill();
      g.fillStyle = "#7c868f"; g.beginPath(); g.moveTo(-s, -s * .3); g.lineTo(s * .2, s * .2); g.lineTo(s * .9, -s * .4); g.lineTo(s * .5, s * .8); g.lineTo(-s * .6, s * .6); g.fill(); g.restore();
      if (heard) {
        const age = t - p.hear;
        g.strokeStyle = "#fff"; g.lineWidth = 1; g.globalAlpha = vis * .9; g.beginPath(); g.arc(x, y, 11 + 16 * (1 - clamp(age / .02)), 0, 7); g.stroke();
        if (age < .07) { g.globalAlpha = vis * (1 - age / .07); g.setLineDash([2, 4]); g.beginPath(); g.moveTo(sx, sy); g.lineTo(x, y); g.stroke(); g.setLineDash([]); }
      }
      g.globalAlpha = 1;
    }
    const ping = signal(t);
    if (ping > .05) { g.strokeStyle = copper; g.lineWidth = 1.2; for (const k of [0, 6]) { g.globalAlpha = Math.min(1, ping) * (k ? .4 : .9); g.beginPath(); g.arc(sx, sy, 24 + k + 3 * ping, 0, 7); g.stroke(); } g.globalAlpha = 1; }
    g.save(); g.translate(sx, sy); g.rotate(a);
    for (const m of [-1, 1]) { const L = 18 * open; g.fillStyle = "#23406e"; g.fillRect(m > 0 ? 5 : -5 - L, -4, L, 8); g.strokeStyle = "#a9c4ee"; g.lineWidth = .6; for (let i = 0; i <= 3; i++) { const x = m * (5 + L * i / 3); g.beginPath(); g.moveTo(x, -4); g.lineTo(x, 4); g.stroke(); } g.beginPath(); g.moveTo(m * 5, 0); g.lineTo(m * (5 + L), 0); g.stroke(); }
    const box = g.createLinearGradient(-5, 0, 5, 0); box.addColorStop(0, "#f7f8fa"); box.addColorStop(1, "#99a2ac"); g.fillStyle = box; g.fillRect(-5, -7, 10, 14);
    g.strokeStyle = "#e8ecf0"; g.lineWidth = 1; g.beginPath(); g.moveTo(0, 7); g.lineTo(0, 7 + 10 * open); g.stroke(); g.fillStyle = copper; g.beginPath(); g.arc(0, 7 + 10 * open, 1.8, 0, 7); g.fill();
    g.restore();
  }
}
const one = player($("launch"), null, "Play the launch", 20, leo, .74);
/* Plays once when it first comes into view, unless the visitor prefers less motion. */
if (!calm) { const seen = new IntersectionObserver(e => { if (e[0].isIntersecting) { seen.disconnect(); one.playFrom(0); } }, { threshold: .6 }); seen.observe(cv); }

/* ---------- GW150914 ----------
   Signal and orbital phase come from gw150914.js. Separation follows from the
   wave frequency by Kepler's law, r = (GM)^(1/3) / (pi f)^(2/3), in the frame of
   the source. Circles are horizon radii: 2Gm/c² for each black hole, and that of
   a spin 0.69 black hole for the remnant. The last few milliseconds, where two
   circles become one, are schematic. */
const NS = "http://www.w3.org/2000/svg", M1 = 35.6, M2 = 30.6, MF = 63.1, AF = .69, Z = .09, KM = 1.4766 * (M1 + M2), SEC = 4.9255e-6 * (M1 + M2) * (1 + Z), BLEND = .005;
const R1 = 2 * 1.4766 * M1, R2 = 2 * 1.4766 * M2, RF = 1.4766 * MF * (1 + Math.sqrt(1 - AF * AF));
const el = (n, a, parent, text) => { const x = document.createElementNS(NS, n); for (const k in a) x.setAttribute(k, a[k]); if (text) x.textContent = text; parent.append(x); return x; };
const ev = GW150914, N = ev.data.length, time = i => ev.start + i / ev.rate, zero = Math.round(-ev.start * ev.rate), LAST = time(N - 1);
const sep = i => KM * (Math.PI * ev.freq[i] * SEC) ** (-2 / 3);
const orbit = $("orbit"), wave = $("wave");
let W, H, OW, OH, scale, part, two;
const X = t => (t - ev.start) / (LAST - ev.start) * W, Y = h => H / 2 + 6 - h / 1.3 * (H / 2 - 20);
/* position of a black hole at a fractional sample; share is its distance from the center of mass */
const spot = (q, share) => {
  const i = Math.min(N - 2, Math.floor(q)), k = q - i, mix = a => a[i] + (a[i + 1] - a[i]) * k, a = mix(ev.phase);
  const r = time(q) < 0 ? sep(i) + (sep(i + 1) - sep(i)) * k : sep(zero) * Math.max(0, 1 - time(q) / BLEND);
  return [OW / 2 + r * share * Math.cos(a) * scale, OH / 2 + 10 - r * share * Math.sin(a) * scale];
};
const S1 = M2 / (M1 + M2), S2 = -M1 / (M1 + M2);
const track = (share, i, j) => { let d = ""; for (let q = i; q <= j; q += .5) d += (d ? "L" : "M") + spot(q, share).map(v => v.toFixed(1)).join(" "); return d; };
const trace = (a, j) => "M" + a.slice(0, j).map((h, i) => X(time(i)).toFixed(1) + " " + Y(h).toFixed(1)).join("L");
function draw() {
  W = wave.clientWidth; H = wave.clientHeight; OW = orbit.clientWidth; OH = orbit.clientHeight;
  if (!W || !OW) return;
  scale = Math.min(OW - 20, OH - 46) / 2 / (sep(0) * -S2 + R2);
  orbit.replaceChildren(); wave.replaceChildren(); part = {};
  for (const [k, o, s] of [["a0", .2, 1], ["b0", .2, 1], ["a", 1, 1.5], ["b", .6, 1.5]]) part[k] = el("path", { opacity: o, "stroke-width": s }, orbit);
  for (const [k, r] of [["ca", R1], ["cb", R2], ["cf", RF]]) part[k] = el("circle", { r: r * scale, fill: "#000", stroke: "#ffe9d6", "stroke-width": 1.5 }, orbit);
  part.cf.setAttribute("cx", OW / 2); part.cf.setAttribute("cy", OH / 2 + 10);
  part.r1 = el("text", { x: 0, y: 12 }, orbit); part.r2 = el("text", { x: 0, y: 30 }, orbit); part.r3 = el("text", { x: OW, y: 12, "text-anchor": "end" }, orbit); part.r4 = el("text", { x: OW, y: 30, "text-anchor": "end" }, orbit);
  const bar = 500 * scale, by = OH - 6;
  el("path", { d: `M0 ${by - 4}V${by + 1}H${bar}V${by - 4}`, "stroke-width": 1 }, orbit); el("text", { x: bar + 8, y: by + 1 }, orbit, "500 km");
  el("path", { d: trace(ev.data, N), style: "stroke:#fff", opacity: .5, "stroke-width": 1 }, wave);
  part.w0 = el("path", { d: trace(ev.model, N), opacity: .45, "stroke-width": 1.2 }, wave); part.w = el("path", { "stroke-width": 2.2 }, wave); part.dot = el("circle", { r: 4, fill: "currentColor" }, wave);
  el("text", { x: 0, y: 10 }, wave, "Strain at LIGO Hanford");
  const key = el("text", { x: 0, y: 28 }, wave); el("tspan", { opacity: .7 }, key, "Recorded"); el("tspan", { dx: 12, style: "fill:var(--copper)" }, key, "Model");
  for (const s of [-.2, -.1]) el("text", { x: X(s), y: H - 1, "text-anchor": "middle" }, wave, `${String(s).replace("-", "−")} s`);
  el("text", { x: X(0), y: H - 1, "text-anchor": "middle" }, wave, "Merger");
  part.a0.setAttribute("d", track(S1, 0, zero)); part.b0.setAttribute("d", track(S2, 0, zero));
  two?.redraw();
}
function seek(at) {
  if (!W || !OW || !part) return;
  const q = at * (N - 1), t = time(q), j = Math.min(zero, q), from = Math.max(0, Math.floor(j) - 60), one = clamp(t / BLEND), i = Math.round(q);
  part.a.setAttribute("d", track(S1, from, j)); part.b.setAttribute("d", track(S2, from, j)); part.w.setAttribute("d", trace(ev.model, Math.floor(q) + 1));
  for (const k of ["a", "b"]) part[k].style.opacity = t > 0 ? 1 - one : "";
  for (const [k, s] of [["ca", S1], ["cb", S2]]) { const [x, y] = spot(q, s); part[k].setAttribute("cx", x); part[k].setAttribute("cy", y); part[k].style.opacity = one < 1 ? 1 : 0; }
  part.cf.style.opacity = one;
  part.dot.setAttribute("cx", X(t)); part.dot.setAttribute("cy", Y(ev.model[i]));
  part.r1.textContent = t < 0 ? `Separation ${Math.round(sep(i) / 10) * 10} km` : "One black hole";
  part.r2.textContent = `Wave frequency ${Math.round(ev.freq[i])} Hz`;
  part.r3.textContent = t < 0 ? "35.6 and 30.6 M☉" : "63.1 M☉, spin 0.69";
  part.r4.textContent = t < 0 ? `${(-t).toFixed(2)} s to merger` : "3.1 M☉ radiated away";
}
two = player($("play"), wave, "Play GW150914", (LAST - ev.start) * 60, seek, .74);
const redraw = () => { one.redraw(); draw(); };
const sizes = new ResizeObserver(redraw); sizes.observe(cv); sizes.observe(orbit);
document.fonts?.ready.then(redraw);
window.figures = { redraw };
redraw();
})();
