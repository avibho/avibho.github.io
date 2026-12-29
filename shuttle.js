/* A small Space Shuttle orbiter, drawn from above, that waits at the side of the page.
   Click it and it flies one loop around the window, then returns to its place. */
(() => {
const half = m => `<g${m ? ' transform="matrix(-1 0 0 1 60 0)"' : ""}>
  <path d="M35 24 39.6 43 55.5 60.5V66.5L36 69Z" fill="url(#sw)" stroke="#39424c" stroke-width=".7" stroke-linejoin="round"/>
  <path d="M35.6 26 39.6 43 55.5 60.5" fill="none" stroke="#2b3138" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M37 63.2 55.5 61.6M46.4 62.5V67.6" fill="none" stroke="#7d8892" stroke-width=".6"/>
  <path d="M32.2 58.5C32.4 55.4 36.6 55.4 36.9 58.5L37.3 69.5H31.9Z" fill="#dfe4e8" stroke="#39424c" stroke-width=".6"/>
  <path d="M33 69.5h3.2l.7 3h-4.6Z" fill="#4a535d"/></g>`;
const ART = `<svg viewBox="0 0 60 80" aria-hidden="true"><defs>
  <linearGradient id="sf" x1="0" x2="1"><stop offset="0" stop-color="#b9c1c9"/><stop offset=".35" stop-color="#fff"/><stop offset=".7" stop-color="#eef1f3"/><stop offset="1" stop-color="#a9b2bb"/></linearGradient>
  <linearGradient id="sw" x1="0" x2="1"><stop offset="0" stop-color="#cfd6dc"/><stop offset="1" stop-color="#fafbfc"/></linearGradient></defs>
  ${half(0)}${half(1)}
  <path d="M28 70h4l.9 4.4h-5.8Z" fill="#3c444d"/>
  <path d="M30 3C33.6 5.2 35.7 10.5 36 18V69H24V18C24.3 10.5 26.4 5.2 30 3Z" fill="url(#sf)" stroke="#39424c" stroke-width=".8"/>
  <path d="M30 3C32 4.2 33.2 6 34 8.4 31.6 7.3 28.4 7.3 26 8.4 26.8 6 28 4.2 30 3Z" fill="#59626c"/>
  <path d="M26.6 13.2 29.5 12v3l-3.3 1.1ZM33.4 13.2 30.5 12v3l3.3 1.1Z" fill="#161c23"/>
  <path d="M25.6 21h8.8v32h-8.8ZM30 21v32M25.6 29h8.8M25.6 37h8.8M25.6 45h8.8" fill="none" stroke="#8b959e" stroke-width=".6"/>
  <path d="M30 54 31 60V73.5H29V60Z" fill="#fff" stroke="#39424c" stroke-width=".7" stroke-linejoin="round"/></svg>`;
const pad = document.createElement("button");
pad.type = "button"; pad.id = "shuttle"; pad.title = "Launch me"; pad.setAttribute("aria-label", "Fly the Space Shuttle around the page"); pad.innerHTML = ART;
/* The tag under the Shuttle. To change the words, edit them here. It goes away after the first flight. */
const TAG = matchMedia("(pointer:coarse)").matches ? "Tap me" : "Click me";
const tag = document.createElement("span"); tag.className = "tag"; tag.textContent = TAG; tag.setAttribute("aria-hidden", "true"); pad.append(tag);
const look = document.createElement("style");
look.textContent = `#shuttle .tag{position:absolute;left:50%;top:calc(100% + 5px);transform:translateX(-50%);white-space:nowrap;font-size:10.5px;font-weight:700;line-height:1;padding:4px 5px;border-radius:3px;background:#eba36c;color:#1d130c}
@media(prefers-reduced-motion:no-preference){#shuttle{animation:nudge 1.1s ease-in-out 2.5s 3}}
#shuttle:hover{animation:none}
@keyframes nudge{50%{translate:0 -6px}}`;
document.head.append(look);
document.body.append(pad);

let flying = false;
pad.onclick = () => {
  if (flying) return; flying = true; tag.remove(); pad.style.animation = "none";
  const W = document.documentElement.clientWidth, H = innerHeight, box = pad.getBoundingClientRect(), x0 = box.left + box.width / 2, y0 = box.top + box.height / 2;
  const sky = document.createElement("canvas"), d = Math.min(devicePixelRatio || 1, 2), g = sky.getContext("2d");
  sky.className = "sky"; sky.width = W * d; sky.height = H * d; g.scale(d, d);
  const ship = document.createElement("div"); ship.className = "ship"; ship.style.width = box.width + "px"; ship.innerHTML = ART.replaceAll("sf\"", "sf2\"").replaceAll("sw\"", "sw2\"").replaceAll("#sf)", "#sf2)").replaceAll("#sw)", "#sw2)");
  document.body.append(sky, ship); pad.style.visibility = "hidden";
  /* a closed loop: up from the pad, across the top, a turn inside the page, back up to the pad */
  const m = Math.min(W, H) * .14, P = [[x0, y0], [x0 - W * .015, y0 - H * .2], [W * .72, m], [W * .34, m * 1.15], [W * .13, H * .34], [W * .3, H * .6], [W * .52, H * .42], [W * .42, H * .2], [W * .22, H * .42], [W * .3, H * .82], [W * .62, H - m], [x0 - W * .03, H - m * .55], [x0, Math.min(H - 8, y0 + H * .16)], [x0, y0]];
  const spline = u => {          /* Catmull-Rom */
    const k = Math.min(P.length - 2, Math.floor(u)), t = u - k, p = [P[k - 1] || [2 * P[0][0] - P[1][0], 2 * P[0][1] - P[1][1]], P[k], P[k + 1], P[k + 2] || [x0, y0 - H * .16]];
    return [0, 1].map(i => .5 * (2 * p[1][i] + (p[2][i] - p[0][i]) * t + (2 * p[0][i] - 5 * p[1][i] + 4 * p[2][i] - p[3][i]) * t * t + (3 * p[1][i] - p[0][i] - 3 * p[2][i] + p[3][i]) * t ** 3));
  };
  /* equal steps along the curve, so the speed is ours to set */
  const pts = [], len = [0]; for (let i = 0; i <= 900; i++) { pts.push(spline(i / 900 * (P.length - 1))); if (i) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); }
  const total = len[900], place = s => { let a = 0, b = 900; while (b - a > 1) { const c = (a + b) >> 1; len[c] <= s ? a = c : b = c; } const f = (s - len[a]) / (len[b] - len[a] || 1); return [pts[a][0] + (pts[b][0] - pts[a][0]) * f, pts[a][1] + (pts[b][1] - pts[a][1]) * f]; };
  const time = Math.max(7000, Math.min(11000, total * 2.6)), trail = []; let t0, bank = 0;
  const angle = s => { const [a, b] = place(Math.max(0, s - 6)), [c, e] = place(Math.min(total, s + 6)); return Math.atan2(c - a, b - e); };
  const step = now => {
    t0 ??= now; const t = Math.min(1, (now - t0) / time), v = .16, e = t < v ? t * t / (2 * v) : t > 1 - v ? 1 - v - (1 - t) ** 2 / (2 * v) : t - v / 2, s = e / (1 - v) * total;
    const [x, y] = place(s), a = angle(s), turn = Math.atan2(Math.sin(angle(s + 14) - angle(s - 14)), Math.cos(angle(s + 14) - angle(s - 14)));
    bank += (Math.max(-1, Math.min(1, turn * 3.4)) - bank) * .08;
    const up = Math.min(1, t / .12, (1 - t) / .12), size = 1 + .55 * up;
    ship.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%) rotate(${a}rad) scale(${size * (1 - .42 * Math.abs(bank))},${size})`;
    ship.style.filter = `drop-shadow(${3 + 9 * up}px ${4 + 14 * up}px ${2 + 5 * up}px rgb(0 0 0/.34))`;
    const back = box.height * .42 * size; if (t < .93) trail.push([x - Math.sin(a) * back, y + Math.cos(a) * back, now]);
    while (trail.length && now - trail[0][2] > 1100) trail.shift();
    g.clearRect(0, 0, W, H); g.lineCap = "round";
    for (let i = 1; i < trail.length; i++) { const age = 1 - (now - trail[i][2]) / 1100; for (const [w, c, o] of [[9 - 5 * age, "224 132 70", .3], [2.6 * age + .4, "240 160 98", .95]]) { g.strokeStyle = `rgb(${c}/${o * age * age})`; g.lineWidth = w; g.beginPath(); g.moveTo(trail[i - 1][0], trail[i - 1][1]); g.lineTo(trail[i][0], trail[i][1]); g.stroke(); } }
    if (t < 1) return requestAnimationFrame(step);
    ship.remove(); sky.remove(); pad.style.visibility = ""; flying = false;
  };
  requestAnimationFrame(step);
};
})();
