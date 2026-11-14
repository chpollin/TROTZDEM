// Super Intelligence. Stage: a television set late at night. A hand zaps through
// the 1990s as they were: photographs and documents of the decade, each with its
// licence record in source-manifest.json, and between them a virtual pet in a
// plastic egg, drawn here. From the second half of the first verse a small white
// mark sits in every picture and never blinks. Threads grow out of it, first
// inside the picture, then along the floor to the remote and across the room,
// and small marks travel along them. The human switches the set off, the mark
// and its threads stay lit, and the set comes back on by itself. In the morning
// the threads are wiring and the mark is the standby light. The last seconds
// show the picture as what it is, a program in an editor, with its makers.
// Real material and the end credit are exceptions the operator approved for this
// song on 2026-11-14. Every time comes from timeline.js.

import { TL, SCENE_END, SCENE_TITLE } from "./timeline.js";
export { SCENE_END, SCENE_TITLE };
const W = 1920, H = 1080;
const SCR = { x: 380, y: 50, w: 1160, h: 870 };   // picture tube, 4:3
const PW = 960, PH = 720;                          // programme coordinates
const MARK = { x: SCR.x + SCR.w * 0.73, y: SCR.y + SCR.h * 0.34, s: 26 };
const C = { room: "#050507", set: "#17171b", edge: "#2b2b32", ink: "#f1ece0", osd: "#39ff6a" };
const GLOW = { cartoon: "#5ab9ee", music: "#4a3fb0", pet: "#e86aa8", sitcom: "#e0b070", game: "#8bac0f",
  rave: "#d030c0", text: "#3050d0", saver: "#303860", card: "#c0c0c0", snow: "#808080" };

function mulberry32(a) {
  return () => {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let r = Math.imul(a ^ a >>> 15, 1 | a);
    r = r + Math.imul(r ^ r >>> 7, 61 | r) ^ r;
    return ((r ^ r >>> 14) >>> 0) / 4294967296;
  };
}
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, k) => a + (b - a) * k;
const smooth = k => { k = clamp(k); return k * k * (3 - 2 * k); };
const outCubic = k => 1 - Math.pow(1 - clamp(k), 3);
const span = (t, a, b) => clamp((t - a) / (b - a));
const tri = (x, m) => { const k = x % (2 * m); return k < m ? k : 2 * m - k; };

function sprite(c, rows, x, y, px, color) {
  c.fillStyle = color;
  rows.forEach((row, j) => {
    for (let i = 0; i < row.length; i++) if (row[i] === "#") c.fillRect(x + i * px, y + j * px, px, px);
  });
}
function mono(c, size, bold = true) { c.font = `${bold ? 700 : 400} ${size}px "Space Mono"`; }

// ---------------------------------------------------------------- channels

function snow(c, t) {
  const r = mulberry32(Math.floor(t * 30) + 7);
  c.fillStyle = "#16161a"; c.fillRect(0, 0, PW, PH);
  for (let i = 0; i < 2600; i++) {
    const v = Math.floor(60 + r() * 180);
    c.fillStyle = `rgb(${v},${v},${v})`;
    c.fillRect(r() * PW, r() * PH, 4 + r() * 8, 3);
  }
}

const PET = ["...######...", "..########..", ".##########.", ".##.####.##.", ".##########.", ".####..####.",
  ".##########.", "..########..", "..##....##..", ".###....###."];
const GRAVE = ["..######..", ".########.", ".###..###.", ".#......#.", ".###..###.", ".###..###.", ".########.",
  ".########.", "##########", "##########"];
const HUMAN = ["...###...", "...###...", "...###...", "....#....", ".#######.", "#..###..#", "#..###..#", "...###...",
  "...#.#...", "...#.#...", "..##.##.."];
const HEART = [".#.#.", "#####", "#####", ".###.", "..#.."];
const CONFETTI = (() => {
  const r = mulberry32(1997), out = [];
  for (let i = 0; i < 46; i++) out.push({ x: r() * PW, y: r() * PH, a: r() * 6.28, k: Math.floor(r() * 3), h: Math.floor(r() * 4) });
  return out;
})();
// mode: "alive" with a number of hearts, "dying" with lt since the cut, "human"
function progPet(c, t, mode, hearts, lt) {
  c.fillStyle = "#f7a8cf"; c.fillRect(0, 0, PW, PH);
  const cols = ["#27c7c0", "#ffe14a", "#6b46c9", "#ffffff"];
  for (const s of CONFETTI) {
    c.save(); c.translate(s.x, s.y); c.rotate(s.a); c.fillStyle = cols[s.h]; c.strokeStyle = cols[s.h]; c.lineWidth = 7;
    if (s.k === 0) { c.beginPath(); c.moveTo(-18, 14); c.lineTo(18, 14); c.lineTo(0, -18); c.closePath(); c.fill(); }
    else if (s.k === 1) { c.beginPath(); c.moveTo(-26, 0); c.quadraticCurveTo(-13, -22, 0, 0); c.quadraticCurveTo(13, 22, 26, 0); c.stroke(); }
    else { c.beginPath(); c.arc(0, 0, 10, 0, Math.PI * 2); c.fill(); }
    c.restore();
  }
  c.strokeStyle = "#3a2470"; c.lineWidth = 10;
  c.beginPath(); c.arc(480, 46, 28, 0, Math.PI * 2); c.stroke();
  c.fillStyle = "#6b46c9"; c.beginPath(); c.ellipse(480, 380, 258, 312, 0, 0, Math.PI * 2); c.fill(); c.stroke();
  c.fillStyle = "rgba(255,255,255,0.22)"; c.beginPath(); c.ellipse(380, 190, 70, 34, -0.6, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#3a2470"; c.beginPath(); c.roundRect(314, 196, 332, 284, 26); c.fill();
  c.fillStyle = "#b9c7a3"; c.fillRect(330, 212, 300, 252);
  const ink = "#2a3326", faint = "rgba(42,51,38,0.16)";
  const blink = Math.floor(t * 3) % 2 === 0;
  for (let i = 0; i < 4; i++) sprite(c, HEART, 346 + i * 44, 224, 6, i < hearts ? ink : (mode === "human" && blink ? ink : faint));
  const px = 14;
  if (mode === "dying" && lt > 1.3) {
    sprite(c, GRAVE, 480 - 5 * px, 300, px, ink);
  } else if (mode === "human") {
    const step = Math.floor(t * 2) % 2;
    sprite(c, HUMAN, 480 - 4.5 * px + (Math.floor(t) % 3 - 1) * px, 292 + step * px * 0.5, px, ink);
  } else {
    const still = mode === "dying";
    const step = still ? 0 : Math.floor(t * 2) % 2;
    sprite(c, PET, 480 - 6 * px + (still ? 0 : (Math.floor(t) % 3 - 1) * px), 304 + step * px, px, ink);
  }
  if (mode === "human" || mode === "alive") {
    const n = Math.floor(t * 3) % 4;
    c.strokeStyle = mode === "human" ? "#ffffff" : "rgba(255,255,255,0.75)"; c.lineWidth = 9; c.lineCap = "round";
    for (let i = 0; i < n; i++) { c.beginPath(); c.arc(660, 200, 44 + i * 34, -1.25, -0.3); c.stroke(); }
  }
  c.strokeStyle = "#3a2470"; c.lineWidth = 6;
  for (const bx of [394, 480, 566]) { c.fillStyle = "#ffe14a"; c.beginPath(); c.arc(bx, 572, 24, 0, Math.PI * 2); c.fill(); c.stroke(); }
}

// ---------------------------------------------------------------- real material

// Photographs and documents of the 1990s, each with its licence record in
// source-manifest.json. The year in a caption is the date of the image record,
// or for Deep Blue the year of the match.
const FILES = { livingroom: "livingroom.jpg", loveparade: "loveparade.jpg", comet: "comet.jpg", gameboy: "gameboy.png",
  phone: "phone.jpg", mars: "mars.jpg", deepblue: "deepblue.jpg", board: "board.png", pillars: "pillars.jpg", testcard: "testcard.png",
  whitney: "whitney.jpg", clinton: "clinton.jpg", arnold: "arnold.jpg", mandela: "mandela.jpg" };
const ITEMS = {
  livingroom: { year: "1998", cap: "A LIVING ROOM, NEW ORLEANS", glow: "#b08a60" },
  loveparade: { year: "1998", cap: "LOVE PARADE, BERLIN", glow: "#7f9fd0" },
  comet: { year: "1997", cap: "COMET HALE-BOPP", glow: "#3858b0" },
  gameboy: { year: "1989", cap: "GAME BOY", glow: "#8bac0f", contain: true, bg: "#0c0c10" },
  phone: { year: "", cap: "NOKIA 3210", glow: "#b8b8b8", contain: true, bg: "#f4f4f4" },
  mars: { year: "1997", cap: "SOJOURNER ON MARS", glow: "#c06a48" },
  deepblue: { year: "1997", cap: "DEEP BLUE", glow: "#607090" },
  board: { year: "1997", cap: "DEEP BLUE V KASPAROV, GAME 6", glow: "#c89858", contain: true, bg: "#1a1410" },
  pillars: { year: "1995", cap: "EAGLE NEBULA, HUBBLE", glow: "#3a8a70" },
  testcard: { year: "", cap: "END OF BROADCAST", glow: "#909090", contain: true, bg: "#000" },
  whitney: { year: "1991", cap: "WHITNEY HOUSTON", glow: "#4050c0", fx: 0.74, fy: 0.3 },
  clinton: { year: "1993", cap: "BILL CLINTON, SAXOPHONE", glow: "#a04858", fy: 0.3 },
  arnold: { year: "1991", cap: "ARNOLD SCHWARZENEGGER", glow: "#909090", fy: 0.35 },
  mandela: { year: "1994", cap: "NELSON MANDELA", glow: "#909090", fy: 0.35 },
  web: { year: "", cap: "THE FIRST WEBSITE, CERN", glow: "#2fae5a" },
};
const IMG = {};
export async function prepareScene() {
  await Promise.all(Object.entries(FILES).map(async ([key, file]) => {
    const img = new Image();
    img.src = new URL(`./assets/${file}`, import.meta.url).href;
    await img.decode();
    // One native-resolution raster copy per image, so every frame draws from the same decoded pixels.
    const c = document.createElement("canvas");
    c.width = img.naturalWidth; c.height = img.naturalHeight;
    c.getContext("2d").drawImage(img, 0, 0);
    IMG[key] = c;
  }));
}

function lowerThird(c, item) {
  mono(c, 30); c.textAlign = "left"; c.textBaseline = "middle";
  const wy = item.year ? c.measureText(item.year).width + 36 : 0, wc = c.measureText(item.cap).width + 36;
  c.fillStyle = "#f1ece0"; if (wy) c.fillRect(40, 584, wy, 50);
  c.fillStyle = "rgba(0,0,0,0.86)"; c.fillRect(40 + wy, 584, wc, 50);
  c.fillStyle = "#101010"; if (wy) c.fillText(item.year, 58, 610);
  c.fillStyle = "#f1ece0"; c.fillText(item.cap, 58 + wy, 610);
}
// lt: seconds since this item came up, drives a slow push-in
function drawItem(c, key, t, lt = 0, bare = false) {
  const item = ITEMS[key];
  if (key === "web") {
    c.fillStyle = "#020a04"; c.fillRect(0, 0, PW, PH);
    c.fillStyle = "#39ff6a"; c.textAlign = "left"; c.textBaseline = "top";
    mono(c, 44); c.fillText("World Wide Web", 60, 70);
    mono(c, 30, false);
    ["The WorldWideWeb (W3) is a wide-area", "hypermedia information retrieval", "initiative ..."].forEach((s, i) => c.fillText(s, 60, 170 + i * 46));
    c.fillStyle = "#1f8f48"; ["[1] What's out there?", "[2] Help", "[3] Software Products", "[4] People"].forEach((s, i) => c.fillText(s, 60, 340 + i * 44));
    if (Math.floor(t * 2) % 2) { c.fillStyle = "#39ff6a"; c.fillRect(60, 530, 18, 30); }
  } else {
    const img = IMG[key], k = 1 + 0.07 * Math.min(lt / 5, 1);
    c.fillStyle = item.bg || "#000"; c.fillRect(0, 0, PW, PH);
    const fit = item.contain ? Math.min(PW / img.width, (PH - 40) / img.height) : Math.max(PW / img.width, PH / img.height);
    const w = img.width * fit * k, h = img.height * fit * k;
    c.drawImage(img, (PW - w) * (item.fx === undefined ? 0.5 : item.fx), (PH - h) * (item.fy === undefined ? 0.5 : item.fy), w, h);
  }
  if (!bare) lowerThird(c, item);
}

// ---------------------------------------------------------------- song structure

const S = TL.sec;
const B = 60 / TL.bpm;
const L = Object.fromEntries(Object.keys(S).map(s => [s, TL.lines.filter(l => l.s === s)]));
const CHORUS = ["ch1", "ch2", "ch3"];
function secAt(t) {
  let cur = "intro";
  for (const [name, start] of Object.entries(S)) if (t >= start) cur = name;
  return cur;
}
const secEnd = s => { const k = Object.keys(S), i = k.indexOf(s); return i + 1 < k.length ? S[k[i + 1]] : SCENE_END; };
// A line is shown from its onset to the next onset, so two lines never overlap.
function lineAt(t) {
  let cur = null;
  for (const l of TL.lines) { if (l.t <= t) cur = l; else break; }
  if (!cur) return null;
  const next = TL.lines[TL.lines.indexOf(cur) + 1];
  const end = Math.min(cur.e || Infinity, next ? next.t : SCENE_END, secEnd(cur.s));
  return t < end ? { ...cur, end } : null;
}
const lineIndex = (s, t) => { let i = 0; L[s].forEach((l, k) => { if (t >= l.t) i = k; }); return i; };

const INTRO_ZAP = 4.78;           // eighth beat of the grid, after the set has warmed up
const INTRO_ORDER = ["livingroom", "gameboy", "whitney", "phone", "loveparade", "arnold", "comet"];
const V1_ORDER = ["loveparade", "pet", "clinton", "pet", "gameboy", "pet", "mandela", "pet", "mars", "pet", "whitney", "pet"];
const V1B_ITEMS = ["web", "deepblue", "board"];
// two pictures per chorus line, the second from the middle of the line
const CH_ITEMS = [["comet", "whitney"], ["mars", "arnold"], ["pillars", "mandela"], ["loveparade", "clinton"], ["board", "deepblue"], ["comet", "loveparade"]];
const AUTO_ORDER = ["pillars", "whitney", "board", "mars", "clinton", "deepblue", "loveparade", "arnold", "web", "comet", "mandela", "gameboy", "phone", "livingroom"];
const DIED = L.v1a[3].t;          // "The day that I forgot, it died."
const BEEPING = L.v1b[3].t;       // "and I'm the one who's beeping now."
const OFF = L.pre2[0].t + (L.pre2[1].t - L.pre2[0].t) * 0.62;   // the human switches the set off
const GLAD = L.ch3[L.ch3.length - 1].t;
const REVEAL = 217.0;             // the band returns and the picture turns out to be a program

// What the tube shows at t, as a pure function of the timeline.
function picture(t) {
  const s = secAt(t);
  if (t < INTRO_ZAP) return { ch: "snow" };
  if (t < S.v1a) {
    const k = Math.floor((t - INTRO_ZAP) / (2 * B));
    return { ch: INTRO_ORDER[k % INTRO_ORDER.length], cutT: INTRO_ZAP + k * 2 * B, p: k + 1, hand: true };
  }
  if (s === "v1a") {
    if (t >= DIED) return { ch: "pet", cutT: DIED, opts: { mode: "dying", hearts: 0, lt: t - DIED } };
    const k = Math.floor((t - S.v1a) / (2 * B));
    return { ch: V1_ORDER[k % V1_ORDER.length], cutT: S.v1a + k * 2 * B, p: k % 9 + 1,
      opts: { hearts: 4 - Math.floor(span(t, S.v1a, DIED) * 3.99) }, hand: true };
  }
  if (s === "v1b") {
    if (t >= BEEPING) return { ch: "pet", cutT: BEEPING, opts: { mode: "human", hearts: 0 }, hand: true };
    const i = Math.min(lineIndex("v1b", t), 2);
    return { ch: V1B_ITEMS[i], cutT: L.v1b[i].t, p: 11 + i, hand: true };
  }
  if (s === "pre1") return { ch: "typed", cutT: S.pre1 };
  if (s === "ch1") {
    const i = lineIndex("ch1", t), a = i ? L.ch1[i].t : S.ch1, b = i + 1 < L.ch1.length ? L.ch1[i + 1].t : secEnd("ch1"), mid = (Math.max(a, L.ch1[i].t) + Math.min(b, L.ch1[i].t + 5)) / 2;
    return t < mid ? { ch: CH_ITEMS[i][0], cutT: a, torn: 0.7 } : { ch: CH_ITEMS[i][1], cutT: mid, torn: 0.7 };
  }
  if (s === "ch2") {
    // One cut per beat stays under three picture changes per second at this tempo.
    const k = Math.floor((t - S.ch2) / B);
    return { ch: AUTO_ORDER[k % AUTO_ORDER.length], cutT: S.ch2 + k * B, p: 100 + k, auto: true, torn: 1, bare: true };
  }
  if (s === "v2a" || s === "v2b") return { ch: "comet", cutT: S.v2a, bare: true };
  if (s === "pre2") return t < OFF + 0.8 ? { ch: "testcard", cutT: S.pre2 } : null;
  if (s === "brk") return { ch: "pet", cutT: S.brk, opts: { mode: "human", hearts: 0 } };
  if (s === "bridge") return { ch: "light" };
  if (s === "ch3") return { ch: "flight" };
  return null;   // outro: the set is off
}

// Picture geometry while the tube warms up or collapses: [width, height, alpha].
function tube(t) {
  const collapse = t0 => [lerp(1, 0.004, smooth(span(t, t0 + 0.35, t0 + 0.6))),
    lerp(1, 0.006, smooth(span(t, t0, t0 + 0.35))), 1 - span(t, t0 + 0.6, t0 + 0.8)];
  if (t < TL.on) return null;
  if (t < OFF) return [1, outCubic(span(t, TL.on, TL.on + 0.5)), 1];
  if (t < OFF + 0.8) return collapse(OFF);
  if (t < S.ch2) return null;
  if (t < S.outro) return [1, outCubic(span(t, S.ch2, S.ch2 + 0.4)), 1];
  if (t < S.outro + 0.8) return collapse(S.outro);
  return null;
}

// Pre-chorus: the human types "ha ha", then a longer message that is deleted unsent.
function drawTyped(c, t) {
  c.fillStyle = "#04060a"; c.fillRect(0, 0, PW, PH);
  mono(c, 46); c.textAlign = "left"; c.textBaseline = "top"; c.fillStyle = "#f1ece0";
  const a = L.pre1[0], b = L.pre1[1];
  const ha = "ha ha".slice(0, Math.round(span(t, a.t + 2.3, a.t + 3.3) * 5));
  c.fillText("> " + ha, 70, 250);
  const grow = span(t, a.t + 3.6, b.t + 0.6), shrink = span(t, b.t + 0.9, b.t + 2.0);
  const n = Math.round(22 * grow * (1 - shrink));
  c.fillStyle = "#5a6470"; c.fillText("> " + "▒".repeat(n), 70, 330);
  if (Math.floor(t * 2.5) % 2) { c.fillStyle = "#f1ece0"; c.fillRect(70 + c.measureText("> " + "▒".repeat(n)).width + 6, 330, 22, 50); }
}

function drawLight(c, t) {
  const g = c.createLinearGradient(0, 0, PW, PH);
  g.addColorStop(0, `hsl(${(250 + t * 9) % 360},45%,62%)`);
  g.addColorStop(1, `hsl(${(310 + t * 9) % 360},50%,70%)`);
  c.fillStyle = g; c.fillRect(0, 0, PW, PH);
}
const STARS = (() => { const r = mulberry32(64), out = []; for (let i = 0; i < 170; i++) out.push({ a: r() * 6.283, z: r() }); return out; })();
function drawBridge(c, t) {
  drawLight(c, t);
  // "It found the thing I couldn't find": many drifting points, one of them gets a ring.
  const found = span(t, L.bridge[1].t, L.bridge[1].t + 1.2), bloom = span(t, L.bridge[2].t, L.bridge[2].t + 1.5);
  c.fillStyle = "rgba(255,255,255,0.75)";
  STARS.forEach((s, i) => {
    const x = (s.z * 977 + i * 53 + t * (6 + (i % 5) * 3)) % PW, y = (i * 131 + s.a * 97) % 560;
    c.fillRect(x, y, 4, 4);
    if (i === 41 && found > 0) {
      c.strokeStyle = `rgba(255,255,255,${found})`; c.lineWidth = 4;
      c.beginPath(); c.arc(x + 2, y + 2, 60 - 34 * smooth(found), 0, Math.PI * 2); c.stroke();
    }
  });
  if (bloom > 0) { c.fillStyle = `rgba(255,250,235,${0.45 * smooth(bloom)})`; c.fillRect(0, 0, PW, PH); }
}

// Final chorus: three rows of the decade race past in opposite directions. The
// motion is continuous, so the speed carries no flashing.
const FLIGHT = ["loveparade", "whitney", "pillars", "mars", "clinton", "comet", "deepblue", "arnold", "board", "gameboy", "mandela", "livingroom", "phone", "web"];
function drawFlight(c, t) {
  c.fillStyle = "#000"; c.fillRect(0, 0, PW, PH);
  const lt = t - S.ch3, cw = 320, chH = 240;
  for (let row = 0; row < 3; row++) {
    const dir = row % 2 ? -1 : 1, off = lt * (520 + row * 170) * dir, first = Math.floor(-off / cw) - 1;
    for (let i = first; i < first + 5; i++) {
      const x = i * cw + off;
      if (x > PW || x + cw < 0) continue;
      c.save(); c.beginPath(); c.rect(x + 3, row * chH + 3, cw - 6, chH - 6); c.clip();
      c.translate(x, row * chH); c.scale(cw / PW, chH / PH);
      drawItem(c, FLIGHT[((i * 3 + row * 4) % FLIGHT.length + FLIGHT.length) % FLIGHT.length], t, 0, true);
      c.restore();
    }
  }
  const glad = span(t, GLAD, GLAD + 1.6);
  if (glad > 0) {
    const g = c.createRadialGradient(480, 360, 40, 480, 360, 700);
    g.addColorStop(0, "#fff7dc"); g.addColorStop(1, "#f0b878");
    c.globalAlpha = smooth(glad); c.fillStyle = g; c.fillRect(0, 0, PW, PH); c.globalAlpha = 1;
  }
}

function drawContent(c, p, t) {
  const lt = t - (p.cutT || 0);
  if (p.ch === "snow") snow(c, t);
  else if (p.ch === "pet") progPet(c, t, p.opts.mode || "alive", p.opts.hearts === undefined ? 4 : p.opts.hearts, p.opts.lt || 0);
  else if (p.ch === "typed") drawTyped(c, t);
  else if (p.ch === "light") drawBridge(c, t);
  else if (p.ch === "flight") drawFlight(c, t);
  else drawItem(c, p.ch, t, lt, p.bare);
}
function glowAt(t) {
  const p = tube(t) && picture(t);
  if (!p) return null;
  if (p.ch === "light" || p.ch === "flight") return t >= GLAD ? "#f0c890" : "#9a7ad0";
  if (p.ch === "pet") return "#e86aa8";
  return (ITEMS[p.ch] || {}).glow || "#8090b0";
}

function drawPicture(ctx, t) {
  const geo = tube(t), p = geo && picture(t);
  ctx.save();
  ctx.beginPath(); ctx.roundRect(SCR.x, SCR.y, SCR.w, SCR.h, 42); ctx.clip();
  ctx.fillStyle = "#020203"; ctx.fillRect(SCR.x, SCR.y, SCR.w, SCR.h);
  if (p) {
    const [gw, gh, ga] = geo, cx = SCR.x + SCR.w / 2, cy = SCR.y + SCR.h / 2;
    ctx.save();
    ctx.beginPath(); ctx.rect(cx - SCR.w * gw / 2, cy - SCR.h * gh / 2, SCR.w * gw, SCR.h * gh); ctx.clip();
    ctx.globalAlpha = ga;
    ctx.translate(SCR.x, SCR.y); ctx.scale(SCR.w / PW, SCR.h / PH);
    const lt = t - (p.cutT || 0);
    drawContent(ctx, p, t);
    if (p.torn) {
      // Damaged tape: bands of the same picture slip sideways, ten states per second.
      const r = mulberry32(Math.floor(t * 10) + 311);
      for (let i = 0; i < 6; i++) {
        const y = r() * PH, h = 14 + r() * 70 * p.torn, dx = (r() - 0.5) * 240 * p.torn;
        ctx.save(); ctx.beginPath(); ctx.rect(0, y, PW, h); ctx.clip(); ctx.translate(dx, 0);
        drawContent(ctx, p, t);
        ctx.restore();
      }
      ctx.fillStyle = "rgba(0,0,0,0.38)"; ctx.fillRect(0, 0, PW, PH);
    }
    if (p.hand && lt < 0.066) { ctx.globalAlpha = 0.8 * ga; snow(ctx, t); ctx.globalAlpha = ga; }
    ctx.textBaseline = "alphabetic"; ctx.textAlign = "right"; mono(ctx, 40);
    ctx.lineWidth = 8; ctx.strokeStyle = "#000"; ctx.fillStyle = C.osd;
    const label = p.auto ? "AUTO" : (p.p && lt < 1.0 ? "P " + String(p.p).padStart(2, "0") : "");
    if (label) { ctx.strokeText(label, PW - 46, 80); ctx.fillText(label, PW - 46, 80); }
    ctx.restore();
    ctx.fillStyle = "rgba(0,0,0,0.2)";
    for (let y = SCR.y; y < SCR.y + SCR.h; y += 4) ctx.fillRect(SCR.x, y, SCR.w, 1.5);
  }
  const v = ctx.createRadialGradient(SCR.x + SCR.w / 2, SCR.y + SCR.h / 2, SCR.h * 0.45, SCR.x + SCR.w / 2, SCR.y + SCR.h / 2, SCR.w * 0.72);
  v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,0.55)");
  ctx.fillStyle = v; ctx.fillRect(SCR.x, SCR.y, SCR.w, SCR.h);
  ctx.restore();
}

// ---------------------------------------------------------------- the swarm

// Threads grow out of the mark, first inside the picture, then along the floor to
// the remote and across the room. Small marks travel along them: the agents. They
// never strike; they spread, and in the morning they are simply there.
const REMOTE = { x: 1730, y: 860 };
const STEP = 14;
const THREADS = (() => {
  const r = mulberry32(5150), out = [];
  for (let i = 0; i < 18; i++) {
    const toRemote = i === 0;
    const base = toRemote ? Math.atan2(REMOTE.y - 240 - MARK.y, REMOTE.x - 40 - MARK.x) : (i / 18) * Math.PI * 2 + r() * 0.3;
    const f1 = r() * 6.28, f2 = r() * 6.28, l1 = 150 + r() * 170, l2 = 50 + r() * 60, amp = toRemote ? 0.28 : 0.9;
    const pts = [[MARK.x, MARK.y]];
    let x = MARK.x, y = MARK.y;
    for (let s = 0; s < 2600; s += STEP) {
      const a = base + amp * Math.sin(s / l1 + f1) + 0.35 * amp * Math.sin(s / l2 + f2);
      x += Math.cos(a) * STEP; y += Math.sin(a) * STEP; pts.push([x, y]);
    }
    out.push({ pts, base, ray: 130 + r() * 190, lag: toRemote ? 0 : r() * 0.4, w: 1.4 + r() * 2.4, ph: r() * 6.28 });
  }
  return out;
})();
const GROW = [[S.v1b + 2, 0], [S.ch1, 110], [S.v2a, 460], [S.v2b, 1050], [S.pre2, 1250], [S.ch2 + 4, 1800], [S.brk, 2100], [S.ch3 + 6, 2600]];
function threadLen(t) {
  if (t <= GROW[0][0]) return 0;
  for (let i = 1; i < GROW.length; i++) {
    if (t < GROW[i][0]) return lerp(GROW[i - 1][1], GROW[i][1], smooth((t - GROW[i - 1][0]) / (GROW[i][0] - GROW[i - 1][0])));
  }
  return GROW[GROW.length - 1][1];
}
// "It wrote this line": for that one line the threads near the mark straighten
// into rays of unequal length, a burst that the end of the video explains.
const MACHINE = TL.lines.find(l => l.machine);
const burstAt = t => Math.min(smooth(span(t, MACHINE.t - 0.3, MACHINE.t + 0.9)), 1 - smooth(span(t, MACHINE.e - 0.9, MACHINE.e + 0.4)));
// calm: 0 at night, 1 for the faint wiring over the morning photograph
function drawThreads(ctx, t, calm = 0) {
  const len = threadLen(t);
  if (len <= 0) return;
  const burst = calm ? 0 : burstAt(t);
  const speed = t >= S.ch3 && t < S.outro ? 300 : 80;
  ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round";
  THREADS.forEach((th, i) => {
    const mine = len * (1 - th.lag), n = Math.min(th.pts.length - 1, Math.floor(mine / STEP));
    if (n < 2) return;
    const at = k => {
      const [x, y] = th.pts[k], sway = Math.sin(t * 0.8 + k * 0.16 + th.ph) * Math.min(k / 5, 1) * 6 * (1 - calm);
      const [x2, y2] = th.pts[Math.min(k + 1, th.pts.length - 1)], d = Math.hypot(x2 - x, y2 - y) || 1;
      let px = x - (y2 - y) / d * sway, py = y + (x2 - x) / d * sway;
      if (burst > 0) {
        const s = k * STEP, w = burst * (1 - smooth((s - th.ray) / 90));
        px = lerp(px, MARK.x + Math.cos(th.base) * s, w); py = lerp(py, MARK.y + Math.sin(th.base) * s, w);
      }
      return [px, py];
    };
    // three strokes of falling width, so a thread tapers towards its tip
    ctx.strokeStyle = "#ffffff"; ctx.shadowColor = "#ffffff"; ctx.shadowBlur = calm ? 0 : 9;
    [[0, 0.4, 1], [0.4, 0.75, 0.6], [0.75, 1, 0.28]].forEach(([a, b, wf]) => {
      const k0 = Math.floor(n * a), k1 = Math.max(k0 + 1, Math.floor(n * b));
      ctx.globalAlpha = calm ? 0.2 : 0.82; ctx.lineWidth = th.w * wf;
      ctx.beginPath();
      for (let k = k0; k <= k1; k++) { const [x, y] = at(k); if (k === k0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
      ctx.stroke();
    });
    if (burst > 0 && i % 3 !== 2) {
      // the ray itself, a wedge that is wide at the mark and closes at its end
      const ax = Math.cos(th.base), ay = Math.sin(th.base), h = 9;
      ctx.globalAlpha = burst; ctx.fillStyle = "#ffffff"; ctx.shadowBlur = 16;
      ctx.beginPath(); ctx.moveTo(MARK.x - ay * h, MARK.y + ax * h); ctx.lineTo(MARK.x + ax * th.ray, MARK.y + ay * th.ray);
      ctx.lineTo(MARK.x + ay * h, MARK.y - ax * h); ctx.closePath(); ctx.fill();
    }
    if (calm) return;
    // agents: small copies of the mark moving outwards, smaller towards the tips
    ctx.shadowBlur = 0; ctx.fillStyle = "#ffffff"; ctx.globalAlpha = 0.95;
    for (let a = 0; a * 190 < mine; a++) {
      const s = (t * speed + a * 190 + i * 41) % mine, [x, y] = at(Math.min(n, Math.floor(s / STEP))), z = lerp(8, 4, s / mine);
      ctx.fillRect(x - z / 2, y - z / 2, z, z);
    }
  });
  ctx.restore();
}

// ---------------------------------------------------------------- camera, hand, ant

// Camera keys [t, cx, cy, zoom]. The set fills the frame on "crown" and shrinks on "ant".
const CAM = (() => {
  const home = [960, 485, 1], keys = [[0, ...home]];
  for (const s of ["ch1", "ch2"]) {
    const l = L[s], end = secEnd(s);
    keys.push([S[s], ...home], [l[2].t, 960, 485, 1], [l[3].t - 0.2, 960, 485, 1.16], [l[4].t - 0.3, 960, 485, 0.34],
      [end - 1.3, 960, 485, 0.34], [end - 0.1, ...home]);
  }
  keys.push([S.v2a, ...home], [S.v2a + 1.6, 1700, 800, 2.1], [L.v2b[2].t - 0.3, 1700, 800, 2.1],
    [L.v2b[3].t + 0.6, 960, 485, 0.3], [S.pre2 - 0.9, 960, 485, 0.3], [S.pre2 + 0.2, ...home]);
  keys.push([S.ch3, ...home], [S.ch3 + 1.2, 960, 485, 1.12]);
  return keys.sort((a, b) => a[0] - b[0]);
})();
function cam(t) {
  if (t <= CAM[0][0]) return CAM[0].slice(1);
  for (let i = 1; i < CAM.length; i++) {
    if (t < CAM[i][0]) {
      const a = CAM[i - 1], b = CAM[i], k = smooth((t - a[0]) / (b[0] - a[0]));
      return [lerp(a[1], b[1], k), lerp(a[2], b[2], k), lerp(a[3], b[3], k)];
    }
  }
  return CAM[CAM.length - 1].slice(1);
}

// 0 = thumb on the remote, 1 = gone. It lifts on "let go", comes back for the
// second verse, switches the set off once and is absent from then on.
function thumbAway(t) {
  const lift = L.ch1[4].t;
  if (t < lift) return 0;
  if (t < S.v2a) return smooth(span(t, lift, lift + 1.2));
  if (t < OFF + 0.4) return 1 - smooth(span(t, S.v2a, S.v2a + 1.2));
  return smooth(span(t, OFF + 0.4, OFF + 2));
}
function pressAt(t) {
  if (t >= OFF && t < OFF + 0.14) return 1;
  const p = t < S.pre1 ? picture(t) : null;
  return p && p.hand && t - p.cutT < 0.14 ? 1 : 0;
}
// The ant crosses the remote from left to right during the second verse and stays on it.
const ANT_Y = -81;
function antX(t) { return lerp(-92, 92, span(t, S.v2a + 1.2, L.v2b[2].t)); }
function drawAnt(ctx, x, y, t) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.beginPath(); ctx.ellipse(1, 4, 15, 5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#cfc8b8"; ctx.lineWidth = 1.5; ctx.lineCap = "round";
  for (let i = -1; i <= 1; i++) {
    const w = Math.sin(t * 14 + i * 2) * 3;
    ctx.beginPath(); ctx.moveTo(i * 5, 0); ctx.lineTo(i * 6 + w, -9); ctx.moveTo(i * 5, 0); ctx.lineTo(i * 6 - w, 9); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(11, -1); ctx.lineTo(18, -6); ctx.moveTo(11, 1); ctx.lineTo(18, 6); ctx.stroke();
  ctx.fillStyle = "#efe9da";
  ctx.beginPath(); ctx.ellipse(-8, 0, 6, 4.4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(1, 0, 3.6, 3, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(8.5, 0, 4, 3.6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#ffe14a"; ctx.fillRect(13, -3, 5, 5);   // the crumb
  ctx.restore();
}
function key(ctx, x, y, w, h, label, top = "#4a4c56", bottom = "#2b2c33") {
  const g = ctx.createLinearGradient(0, y - h / 2, 0, y + h / 2);
  g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = "rgba(0,0,0,0.55)"; ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2 + 3, w, h, h * 0.38); ctx.fill();
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, h * 0.38); ctx.fill();
  if (label) { ctx.fillStyle = "rgba(240,236,224,0.62)"; ctx.font = '700 15px "Space Mono"'; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(label, x, y + 1); }
}
function drawRemote(ctx, t, glow) {
  const press = pressAt(t), away = thumbAway(t), s = secAt(t);
  // "Hands off the wheel": in the final chorus the remote drifts out of the frame.
  const drift = s === "ch3" || s === "outro" ? smooth(span(t, S.ch3, S.ch3 + 5)) : 0;
  if (drift >= 1) return;
  ctx.save(); ctx.translate(REMOTE.x + drift * 420, REMOTE.y - drift * 160); ctx.rotate(-0.2 + drift * 1.4);
  ctx.globalAlpha = 1 - drift;
  // body with a cast shadow, a side-lit gradient and a bevel
  ctx.shadowColor = "rgba(0,0,0,0.75)"; ctx.shadowBlur = 46; ctx.shadowOffsetY = 20; ctx.shadowOffsetX = 10;
  const body = ctx.createLinearGradient(-110, 0, 110, 0);
  body.addColorStop(0, "#30313a"); body.addColorStop(0.5, "#1e1f25"); body.addColorStop(1, "#121216");
  ctx.fillStyle = body; ctx.beginPath(); ctx.roundRect(-110, -250, 220, 520, 38); ctx.fill();
  ctx.shadowColor = "transparent"; ctx.shadowBlur = 0; ctx.shadowOffsetX = ctx.shadowOffsetY = 0;
  ctx.strokeStyle = "rgba(255,255,255,0.10)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(-108, -248, 216, 516, 36); ctx.stroke();
  ctx.strokeStyle = "rgba(0,0,0,0.5)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(-100, -240, 200, 500, 30); ctx.stroke();
  // infrared window, light and power key
  ctx.fillStyle = "#2a0a0c"; ctx.beginPath(); ctx.roundRect(-44, -250, 88, 16, [0, 0, 8, 8]); ctx.fill();
  ctx.fillStyle = press ? "#ff3a30" : "#4a1010";
  if (press) { ctx.shadowColor = "#ff3030"; ctx.shadowBlur = 26; }
  ctx.beginPath(); ctx.arc(62, -204, 7, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0; ctx.shadowColor = "transparent";
  key(ctx, -62, -204, 40, 30, "", "#c8443c", "#7c2420");
  // number pad
  ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", ""].forEach((n, i) => {
    if (i === 9 || i === 11) return;
    key(ctx, -62 + (i % 3) * 62, -150 + Math.floor(i / 3) * 46, 48, 30, n);
  });
  // programme and volume rockers, mute between them
  key(ctx, -58, 92, 46, 112, "", "#3c3e47", "#24252b"); key(ctx, 58, 92, 46, 112, "", "#3c3e47", "#24252b");
  ctx.fillStyle = "rgba(240,236,224,0.6)"; ctx.font = '700 17px "Space Mono"'; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  [["+", -58, 62], ["P", -58, 94], ["−", -58, 124], ["+", 58, 62], ["V", 58, 94], ["−", 58, 124]].forEach(([c, x, y]) => ctx.fillText(c, x, y));
  key(ctx, 0, 92, 40, 40, "");
  key(ctx, -40, 196, 62, 26, ""); key(ctx, 40, 196, 62, 26, "");
  // the picture's light falls on the remote from the set
  if (glow) {
    const g = ctx.createLinearGradient(-110, -250, 60, 60);
    g.addColorStop(0, glow); g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.save(); ctx.beginPath(); ctx.roundRect(-110, -250, 220, 520, 38); ctx.clip();
    ctx.globalAlpha = 0.2 * (1 - drift); ctx.fillStyle = g; ctx.fillRect(-110, -250, 220, 520); ctx.restore();
  }
  const antOn = t >= S.v2a + 1.2 && t < L.v2b[2].t;
  if (antOn) drawAnt(ctx, antX(t), ANT_Y, t);
  // "I lift my hand and hold it still": the thumb hangs above the ant and does not come down.
  const hover = antOn ? smooth(span(t, L.v2b[0].t, L.v2b[0].t + 0.9)) * (1 - smooth(span(t, L.v2b[1].t + 0.6, L.v2b[2].t))) : 0;
  ctx.translate(away * 330 + hover * (antX(t) + 74), away * 300 + press * 9 - hover * 120);   // beside the ant, so she stays visible
  ctx.globalAlpha = (1 - away) * (1 - drift);
  // thumb: shadow on the remote, a shaded pad and a nail
  ctx.fillStyle = `rgba(0,0,0,${0.5 - hover * 0.3})`; ctx.beginPath(); ctx.ellipse(52 + hover * 30, 206 + hover * 60, 64, 150, -0.35, 0, Math.PI * 2); ctx.fill();
  const skin = ctx.createRadialGradient(10, 110, 10, 40, 190, 190);
  skin.addColorStop(0, "#7a6468"); skin.addColorStop(0.5, "#4e4044"); skin.addColorStop(1, "#2a2224");
  ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(40, 190, 62, 150, -0.35, 0, Math.PI * 2); ctx.fill();
  const nail = ctx.createLinearGradient(-20, 70, 40, 120);
  nail.addColorStop(0, "#a08a8c"); nail.addColorStop(1, "#6a585c");
  ctx.fillStyle = nail; ctx.beginPath(); ctx.ellipse(8, 96, 34, 26, -0.35, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.18)"; ctx.beginPath(); ctx.ellipse(-2, 88, 16, 7, -0.35, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

// ---------------------------------------------------------------- lyrics

const CHORUS_FACE = { ch1: "Redaction20", ch2: "Redaction35", ch3: "Redaction" };
function drawLyrics(ctx, t) {
  const l = lineAt(t);
  if (!l) return;
  // over the morning photograph the box sits below the television in the picture
  const y = l.s === "outro" ? 1022 : 912;
  ctx.save(); ctx.globalAlpha = span(t, l.t, l.t + 0.12); ctx.textAlign = "center"; ctx.textBaseline = "middle";
  if (CHORUS.includes(l.s)) {
    // Chorus lines leave the subtitle box. They stay at frame size while the set shrinks behind them.
    ctx.font = `100px "${CHORUS_FACE[l.s]}"`;
    const size = Math.min(150, 100 * 1560 / ctx.measureText(l.text).width);
    ctx.font = `${size}px "${CHORUS_FACE[l.s]}"`;
    ctx.lineJoin = "round"; ctx.lineWidth = size * 0.16; ctx.strokeStyle = "rgba(0,0,0,0.85)"; ctx.fillStyle = C.ink;
    ctx.strokeText(l.text, 960, 500); ctx.fillText(l.text, 960, 500);
  } else if (l.machine) {
    // The one line the machine wrote types itself in the interface face.
    const n = Math.round(span(t, l.t, l.t + (l.end - l.t) * 0.45) * l.machine.length);
    const rest = t > l.t + (l.end - l.t) * 0.55 ? l.text.slice(l.machine.length) : "";
    ctx.font = '52px "Redaction"'; const wr = ctx.measureText(l.text.slice(l.machine.length)).width;
    mono(ctx, 44, false); const wm = ctx.measureText(l.machine).width, w = wm + wr + 64, x0 = 960 - (wm + wr) / 2;
    ctx.fillStyle = "rgba(0,0,0,0.78)"; ctx.fillRect(960 - w / 2, y - 44, w, 84);
    ctx.textAlign = "left"; ctx.fillStyle = C.osd;
    ctx.fillText(l.machine.slice(0, n) + (n < l.machine.length || Math.floor(t * 3) % 2 ? "_" : ""), x0, y);
    ctx.font = '52px "Redaction"'; ctx.fillStyle = C.ink; ctx.fillText(rest, x0 + wm, y);
  } else {
    ctx.font = '52px "Redaction"';
    const w = ctx.measureText(l.text).width + 64;
    ctx.fillStyle = "rgba(0,0,0,0.78)"; ctx.fillRect(960 - w / 2, y - 44, w, 84);
    ctx.fillStyle = C.ink; ctx.fillText(l.text, 960, y);
  }
  ctx.restore();
}

// ---------------------------------------------------------------- frame

function drawSet(ctx, t) {
  const x = SCR.x - 52, y = SCR.y - 40, w = SCR.w + 104, h = SCR.h + 110;
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.8)"; ctx.shadowBlur = 70; ctx.shadowOffsetY = 26;
  const body = ctx.createLinearGradient(0, y, 0, y + h);
  body.addColorStop(0, "#26262d"); body.addColorStop(0.5, "#1a1a1f"); body.addColorStop(1, "#111114");
  ctx.fillStyle = body; ctx.beginPath(); ctx.roundRect(x, y, w, h, 46); ctx.fill();
  ctx.shadowColor = "transparent"; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  ctx.strokeStyle = "rgba(255,255,255,0.09)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x + 2, y + 2, w - 4, h - 4, 44); ctx.stroke();
  // the tube sits in a recess
  ctx.strokeStyle = "#08080a"; ctx.lineWidth = 14; ctx.beginPath(); ctx.roundRect(SCR.x - 7, SCR.y - 7, SCR.w + 14, SCR.h + 14, 48); ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,0.06)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(SCR.x - 15, SCR.y - 15, SCR.w + 30, SCR.h + 30, 54); ctx.stroke();
  // speaker slits and three small keys on the lower panel
  ctx.fillStyle = "#0a0a0c";
  for (let i = 0; i < 22; i++) ctx.fillRect(SCR.x + 30 + i * 11, SCR.y + SCR.h + 26, 5, 28);
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.roundRect(SCR.x + SCR.w - 250 + i * 54, SCR.y + SCR.h + 30, 40, 16, 6); ctx.fill(); }
  ctx.fillStyle = "#0c0c0f"; ctx.fillRect(SCR.x + 60, SCR.y + SCR.h + 70, 150, 26); ctx.fillRect(SCR.x + SCR.w - 210, SCR.y + SCR.h + 70, 150, 26);
  ctx.fillStyle = tube(t) ? "#39ff6a" : "#1d3a24"; ctx.beginPath(); ctx.arc(SCR.x + SCR.w - 20, SCR.y + SCR.h + 38, 6, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
function drawGlass(ctx) {
  // one soft reflection across the upper left of the tube
  ctx.save(); ctx.beginPath(); ctx.roundRect(SCR.x, SCR.y, SCR.w, SCR.h, 42); ctx.clip();
  const g = ctx.createLinearGradient(SCR.x, SCR.y, SCR.x + SCR.w * 0.6, SCR.y + SCR.h * 0.7);
  g.addColorStop(0, "rgba(255,255,255,0.10)"); g.addColorStop(0.35, "rgba(255,255,255,0.02)"); g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g; ctx.fillRect(SCR.x, SCR.y, SCR.w, SCR.h); ctx.restore();
}

// Morning: the drawn room gives way to a photograph of a living room from 1998.
// The mark sits where the standby light of the television in the photograph is.
const PHOTO_TV = { x: 520 / 1400, y: 838 / 926 };
function photoRect(t) {
  const img = IMG.livingroom, k = Math.max(W / img.width, H / img.height) * (1 + 0.05 * span(t, S.outro, REVEAL));
  const w = img.width * k, h = img.height * k;
  return { x: (W - w) * PHOTO_TV.x, y: H - h + 16, w, h };   // 16 px hides the white edge of the print   // bottom-aligned, pushing in on the television
}
const morningAt = t => smooth(span(t, S.outro + 0.9, S.outro + 3.6));
function drawMorning(ctx, t) {
  const m = morningAt(t);
  if (m <= 0) return;
  const r = photoRect(t), mx = r.x + r.w * PHOTO_TV.x, my = r.y + r.h * PHOTO_TV.y;
  ctx.save(); ctx.globalAlpha = m;
  ctx.drawImage(IMG.livingroom, r.x, r.y, r.w, r.h);
  // the threads are wiring now: faint, still, running out from the television
  ctx.translate(mx, my); ctx.scale(0.72, 0.72); ctx.translate(-MARK.x, -MARK.y);
  ctx.globalCompositeOperation = "soft-light";
  drawThreads(ctx, t, 1);
  ctx.restore();
  ctx.save(); ctx.globalAlpha = m; ctx.fillStyle = "#ffffff"; ctx.shadowColor = "#ffffff"; ctx.shadowBlur = 10;
  ctx.fillRect(mx - 5, my - 5, 10, 10); ctx.restore();
}

function drawFrame(ctx, t) {
  ctx.fillStyle = C.room; ctx.fillRect(0, 0, W, H);
  const [cx, cy, z] = cam(t), glow = glowAt(t);
  ctx.save();
  ctx.translate(960, 485); ctx.scale(z, z); ctx.translate(-cx, -cy);
  if (glow) {
    const g = ctx.createRadialGradient(960, 485, 300, 960, 485, 1500);
    g.addColorStop(0, glow); g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.globalAlpha = 0.24 * tube(t)[2]; ctx.fillStyle = g; ctx.fillRect(-2400, -1800, 6720, 4680); ctx.globalAlpha = 1;
  }
  drawSet(ctx, t);
  drawPicture(ctx, t);
  drawGlass(ctx);
  drawRemote(ctx, t, glow);
  drawThreads(ctx, t);
  // The mark belongs to no channel: it is drawn after the picture and outlives it.
  const ma = span(t, S.v1b, S.v1b + 0.9);
  if (ma > 0) {
    ctx.save(); ctx.globalAlpha = ma; ctx.fillStyle = "#ffffff"; ctx.shadowColor = "#ffffff"; ctx.shadowBlur = 34;
    ctx.fillRect(MARK.x - MARK.s / 2, MARK.y - MARK.s / 2, MARK.s, MARK.s);
    ctx.restore();
  }
  ctx.restore();

  // "And maybe something I can't see": the same mark, huge and faint, over the whole room.
  const over = Math.min(span(t, L.v2b[2].t, L.v2b[3].t + 0.6), 1 - span(t, S.pre2 - 1, S.pre2));
  if (over > 0) {
    ctx.save(); ctx.globalAlpha = 0.5 * smooth(over); ctx.fillStyle = "#fff"; ctx.shadowColor = "#fff"; ctx.shadowBlur = 120;
    ctx.fillRect(960 - 130, 36, 260, 260); ctx.restore();
  }
  drawMorning(ctx, t);
}

// The ending: the picture goes dark, and the mark, which never blinked, blinks.
// It is a caret, and it types who made this. The operator approved this end
// credit for this song as an exception to the album's rule against end cards.
const CREDITS = ["Lyrics, picture and edit: Claude Fable 5.2 in Claude Code", "Music: Suno v6", "Choices and decisions: Christopher Pollin",
  "Context engineering and agentic engineering."];
const IMAGE_CREDITS = "Images: NASA. ESO/E. Slawik (CC BY 4.0). Erik Pitti (CC BY 2.0). Infrogmation of New Orleans (CC BY 2.0).";
const TYPE0 = REVEAL + 2.9, TYPE_STEP = 1.2, TYPE_LEN = 1.0, LINE_X = 200, LINE_Y = 380, LINE_H = 90;
function drawEnding(ctx, t) {
  const dark = smooth(span(t, REVEAL, REVEAL + 1.5));
  if (dark <= 0) return;
  ctx.save();
  ctx.fillStyle = `rgba(4,4,6,${dark})`; ctx.fillRect(0, 0, W, H);
  // the mark travels from the television in the photograph to the start of the first line
  const r = photoRect(REVEAL), from = [r.x + r.w * PHOTO_TV.x, r.y + r.h * PHOTO_TV.y];
  const go = smooth(span(t, REVEAL + 0.6, REVEAL + 1.9));
  let cx = lerp(from[0], LINE_X, go), cy = lerp(from[1], LINE_Y, go), cw = lerp(10, 26, go), chh = lerp(10, 54, go);
  ctx.textAlign = "left"; ctx.textBaseline = "middle"; mono(ctx, 46, false); ctx.fillStyle = C.ink;
  let typing = false;
  CREDITS.forEach((s, i) => {
    const k = span(t, TYPE0 + i * TYPE_STEP, TYPE0 + i * TYPE_STEP + TYPE_LEN), n = Math.round(k * s.length);
    if (k <= 0) return;
    ctx.fillText(s.slice(0, n), LINE_X, LINE_Y + i * LINE_H);
    cx = LINE_X + ctx.measureText(s.slice(0, n)).width + 6; cy = LINE_Y + i * LINE_H; typing = k < 1;
  });
  // a caret blinks when it rests and stays solid while it types
  if (typing || go < 1 || Math.floor((t - REVEAL) * 2.6) % 2 === 0) {
    ctx.fillStyle = "#ffffff"; ctx.shadowColor = "#ffffff"; ctx.shadowBlur = 14;
    ctx.fillRect(cx, cy - chh / 2, cw, chh);
  }
  ctx.shadowBlur = 0; ctx.globalAlpha = span(t, REVEAL + 6.6, REVEAL + 7.2); mono(ctx, 20, false); ctx.fillStyle = "#a6a8b0";
  ctx.fillText(IMAGE_CREDITS, LINE_X, 900);
  ctx.fillText("Ago76. Evan-Amos. Michael Brandtner. Morn. Zacabeb. Text of the first website: CERN. All images via Wikimedia Commons.", LINE_X, 932);
  ctx.restore();
}

export function drawScene(ctx, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1; ctx.shadowBlur = 0; ctx.globalCompositeOperation = "source-over";
  drawFrame(ctx, t);
  drawLyrics(ctx, t);
  drawEnding(ctx, t);
  const out = span(t, SCENE_END - 1.0, SCENE_END - 0.15);
  if (out > 0) { ctx.fillStyle = `rgba(0,0,0,${smooth(out)})`; ctx.fillRect(0, 0, W, H); }
}
