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
  phone: "phone.jpg", mars: "mars.jpg", deepblue: "deepblue.jpg", board: "board.png", pillars: "pillars.jpg", testcard: "testcard.png" };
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
    c.drawImage(img, (PW - w) / 2, (PH - h) / 2, w, h);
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
const INTRO_ORDER = ["livingroom", "gameboy", "loveparade", "phone", "comet", "mars", "livingroom"];
const V1_ORDER = ["loveparade", "pet", "comet", "pet", "gameboy", "pet", "phone", "pet", "mars", "pet", "livingroom", "pet"];
const V1B_ITEMS = ["web", "deepblue", "board"];
const CH_ITEMS = ["comet", "mars", "pillars", "loveparade", "board", "comet"];   // one per chorus line
const AUTO_ORDER = ["pillars", "board", "mars", "deepblue", "loveparade", "web", "comet", "gameboy", "phone", "livingroom"];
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
  if (s === "ch1") { const i = lineIndex("ch1", t); return { ch: CH_ITEMS[i], cutT: i ? L.ch1[i].t : S.ch1, torn: 0.7 }; }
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
const FLIGHT = ["loveparade", "pillars", "mars", "comet", "deepblue", "board", "gameboy", "livingroom", "phone", "web"];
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
const THREADS = (() => {
  const r = mulberry32(5150), out = [], step = 14;
  for (let i = 0; i < 18; i++) {
    const toRemote = i === 0;
    const base = toRemote ? Math.atan2(REMOTE.y - 240 - MARK.y, REMOTE.x - 40 - MARK.x) : (i / 18) * Math.PI * 2 + r() * 0.3;
    const f1 = r() * 6.28, f2 = r() * 6.28, l1 = 150 + r() * 170, l2 = 50 + r() * 60, amp = toRemote ? 0.28 : 0.9;
    const pts = [[MARK.x, MARK.y]];
    let x = MARK.x, y = MARK.y;
    for (let s = 0; s < 2600; s += step) {
      const a = base + amp * Math.sin(s / l1 + f1) + 0.35 * amp * Math.sin(s / l2 + f2);
      x += Math.cos(a) * step; y += Math.sin(a) * step; pts.push([x, y]);
    }
    out.push({ pts, lag: toRemote ? 0 : r() * 0.4, w: 1.6 + r() * 2.2, ph: r() * 6.28 });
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
function drawThreads(ctx, t) {
  const len = threadLen(t);
  if (len <= 0) return;
  const calm = smooth(span(t, S.outro + 0.5, S.outro + 5));        // in the morning they are wiring
  const speed = t >= S.ch3 && t < S.outro ? 300 : 80;
  ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round";
  THREADS.forEach((th, i) => {
    const mine = len * (1 - th.lag), n = Math.min(th.pts.length - 1, Math.floor(mine / 14));
    if (n < 2) return;
    const at = k => {
      const [x, y] = th.pts[k], sway = Math.sin(t * 0.8 + k * 0.16 + th.ph) * Math.min(k / 5, 1) * 6 * (1 - calm);
      const [x2, y2] = th.pts[Math.min(k + 1, th.pts.length - 1)], d = Math.hypot(x2 - x, y2 - y) || 1;
      return [x - (y2 - y) / d * sway, y + (x2 - x) / d * sway];
    };
    ctx.strokeStyle = "#ffffff"; ctx.globalAlpha = lerp(0.8, 0.22, calm); ctx.lineWidth = th.w;
    ctx.shadowColor = "#ffffff"; ctx.shadowBlur = lerp(10, 0, calm);
    ctx.beginPath();
    for (let k = 0; k <= n; k++) { const [x, y] = at(k); if (k) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
    ctx.stroke();
    // agents: small copies of the mark moving outwards
    ctx.shadowBlur = 0; ctx.fillStyle = "#ffffff"; ctx.globalAlpha = lerp(0.95, 0, calm);
    for (let a = 0; a * 190 < mine; a++) {
      const s = (t * speed + a * 190 + i * 41) % mine, [x, y] = at(Math.min(n, Math.floor(s / 14)));
      ctx.fillRect(x - 4, y - 4, 8, 8);
    }
  });
  ctx.restore();
}

// ---------------------------------------------------------------- camera, hand, ant, child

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
  keys.push([S.ch3, ...home], [S.ch3 + 1.2, 960, 485, 1.12], [S.outro, 960, 485, 1.12], [S.outro + 2.5, 960, 520, 0.8]);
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
// The ant crosses the remote from left to right during the second verse.
function antX(t) { return lerp(-135, 135, span(t, S.v2a + 1.2, L.v2b[2].t)); }
function drawAnt(ctx, x, y, t) {
  ctx.save(); ctx.translate(x, y);
  ctx.strokeStyle = "#d8d2c4"; ctx.lineWidth = 1.6; ctx.lineCap = "round";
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
function drawRemote(ctx, t) {
  const press = pressAt(t), away = thumbAway(t), s = secAt(t);
  // "Hands off the wheel": in the final chorus the remote drifts out of the frame.
  const drift = s === "ch3" || s === "outro" ? smooth(span(t, S.ch3, S.ch3 + 5)) : 0;
  ctx.save(); ctx.translate(REMOTE.x + drift * 420, REMOTE.y - drift * 160); ctx.rotate(-0.2 + drift * 1.4);
  ctx.globalAlpha = 1 - drift;
  ctx.fillStyle = "#1c1c21"; ctx.strokeStyle = C.edge; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(-110, -250, 220, 520, 34); ctx.fill(); ctx.stroke();
  ctx.fillStyle = press ? "#ff3030" : "#3a0d0d";
  if (press) { ctx.shadowColor = "#ff3030"; ctx.shadowBlur = 30; }
  ctx.beginPath(); ctx.arc(0, -214, 11, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0;
  ctx.fillStyle = "#33343c";
  for (let r = 0; r < 4; r++) for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(-60 + k * 60, -150 + r * 54, 17, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = "#4a4b55"; ctx.beginPath(); ctx.roundRect(-62, 80, 124, 60, 22); ctx.fill();
  const antOn = t >= S.v2a + 1.2 && t < L.v2b[2].t;
  if (antOn) drawAnt(ctx, antX(t), -69, t);
  // "I lift my hand and hold it still": the thumb hangs above the ant and does not come down.
  const hover = antOn ? smooth(span(t, L.v2b[0].t, L.v2b[0].t + 0.9)) * (1 - smooth(span(t, L.v2b[1].t + 0.6, L.v2b[2].t))) : 0;
  ctx.translate(away * 330 + hover * (antX(t) - 8), away * 300 + press * 9 - hover * 150);
  ctx.globalAlpha = (1 - away) * (1 - drift) * (1 - hover * 0.25);
  ctx.fillStyle = "#3a3134"; ctx.beginPath(); ctx.ellipse(40, 190, 62, 150, -0.35, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#4a3f42"; ctx.beginPath(); ctx.ellipse(8, 96, 34, 26, -0.35, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

// Outro: a child stands on tiptoe in the morning light and brushes their teeth.
function drawKid(ctx, t) {
  const a = span(t, S.outro + 0.6, S.outro + 2);
  if (a <= 0) return;
  // in from the left, a stop at the sink, and off to the right when the band returns
  const x = lerp(-260, 250, smooth(span(t, S.outro + 0.6, L.outro[1].t + 0.5))) + 2300 * smooth(span(t, REVEAL, REVEAL + 7.5));
  const tip = smooth(span(t, L.outro[1].t, L.outro[1].t + 0.8)) * 22;
  ctx.save(); ctx.translate(x, 1010 - tip); ctx.globalAlpha = a; ctx.fillStyle = "#0a0a0d";
  ctx.beginPath(); ctx.roundRect(-52, -210, 104, 230, 40); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -262, 58, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(-34, 10, 24, 40 + tip); ctx.fillRect(10, 10, 24, 40 + tip);
  const b = Math.sin(t * 16) * 9;
  ctx.strokeStyle = "#0a0a0d"; ctx.lineWidth = 20; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(40, -170); ctx.lineTo(74, -226); ctx.stroke();
  ctx.strokeStyle = "#d8d2c4"; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(74, -230); ctx.lineTo(40 + b, -246); ctx.stroke();
  ctx.restore();
}

// ---------------------------------------------------------------- lyrics

const CHORUS_FACE = { ch1: "Redaction20", ch2: "Redaction35", ch3: "Redaction" };
function drawLyrics(ctx, t) {
  const l = lineAt(t);
  if (!l) return;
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
    ctx.fillStyle = "rgba(0,0,0,0.78)"; ctx.fillRect(960 - w / 2, 868, w, 84);
    ctx.textAlign = "left"; ctx.fillStyle = C.osd;
    ctx.fillText(l.machine.slice(0, n) + (n < l.machine.length || Math.floor(t * 3) % 2 ? "_" : ""), x0, 912);
    ctx.font = '52px "Redaction"'; ctx.fillStyle = C.ink; ctx.fillText(rest, x0 + wm, 912);
  } else {
    ctx.font = '52px "Redaction"';
    const w = ctx.measureText(l.text).width + 64;
    ctx.fillStyle = "rgba(0,0,0,0.78)"; ctx.fillRect(960 - w / 2, 868, w, 84);
    ctx.fillStyle = C.ink; ctx.fillText(l.text, 960, 912);
  }
  ctx.restore();
}

// ---------------------------------------------------------------- frame

function drawFrame(ctx, t) {
  const dawn = smooth(span(t, S.outro + 0.5, S.outro + 5));
  ctx.fillStyle = dawn > 0 ? `rgb(${Math.round(5 + dawn * 44)},${Math.round(5 + dawn * 46)},${Math.round(7 + dawn * 56)})` : C.room;
  ctx.fillRect(0, 0, W, H);
  if (dawn > 0) {
    // window light falling across the wall
    ctx.fillStyle = `rgba(255,236,200,${0.13 * dawn})`;
    ctx.beginPath(); ctx.moveTo(0, 120); ctx.lineTo(760, 0); ctx.lineTo(1180, 0); ctx.lineTo(0, 560); ctx.closePath(); ctx.fill();
  }
  const [cx, cy, z] = cam(t);
  ctx.save();
  ctx.translate(960, 485); ctx.scale(z, z); ctx.translate(-cx, -cy);
  const glow = glowAt(t);
  if (glow) {
    const g = ctx.createRadialGradient(960, 485, 300, 960, 485, 1500);
    g.addColorStop(0, glow); g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.globalAlpha = 0.22 * tube(t)[2]; ctx.fillStyle = g; ctx.fillRect(-2400, -1800, 6720, 4680); ctx.globalAlpha = 1;
  }
  ctx.fillStyle = C.set; ctx.strokeStyle = C.edge; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(SCR.x - 52, SCR.y - 40, SCR.w + 104, SCR.h + 110, 44); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#101013"; ctx.fillRect(SCR.x + 60, SCR.y + SCR.h + 70, 150, 26); ctx.fillRect(SCR.x + SCR.w - 210, SCR.y + SCR.h + 70, 150, 26);
  const LED = { x: SCR.x + SCR.w - 20, y: SCR.y + SCR.h + 36 };
  ctx.fillStyle = tube(t) ? "#39ff6a" : "#1d3a24"; ctx.beginPath(); ctx.arc(LED.x, LED.y, 7, 0, Math.PI * 2); ctx.fill();

  drawPicture(ctx, t);
  drawRemote(ctx, t);
  drawThreads(ctx, t);

  // The mark belongs to no channel: it is drawn after the picture and outlives it.
  // In the morning it settles where the standby light sits and is an ordinary lamp.
  const ma = span(t, S.v1b, S.v1b + 0.9);
  if (ma > 0) {
    const k = smooth(span(t, S.outro + 1, S.outro + 4.5)), size = lerp(MARK.s, 12, k);
    ctx.save(); ctx.globalAlpha = ma; ctx.fillStyle = "#ffffff"; ctx.shadowColor = "#ffffff"; ctx.shadowBlur = lerp(34, 10, k);
    ctx.fillRect(lerp(MARK.x, LED.x, k) - size / 2, lerp(MARK.y, LED.y, k) - size / 2, size, size);
    ctx.restore();
  }
  drawKid(ctx, t);
  ctx.restore();

  // "And maybe something I can't see": the same mark, huge and faint, over the whole room.
  const over = Math.min(span(t, L.v2b[2].t, L.v2b[3].t + 0.6), 1 - span(t, S.pre2 - 1, S.pre2));
  if (over > 0) {
    ctx.save(); ctx.globalAlpha = 0.5 * smooth(over); ctx.fillStyle = "#fff"; ctx.shadowColor = "#fff"; ctx.shadowBlur = 120;
    ctx.fillRect(960 - 130, 36, 260, 260); ctx.restore();
  }
  drawLyrics(ctx, t);
}

// The ending shows what the picture is: a program running in an editor, with the
// people and machines that made it. The operator approved this end credit for
// this song as an exception to the album's rule against end cards.
const CODE = ["export function drawScene(ctx, t) {", "  const [cx, cy, z] = cam(t);", "  drawPicture(ctx, t);", "  drawRemote(ctx, t);",
  "  drawThreads(ctx, t);", "  drawKid(ctx, t);", "  drawLyrics(ctx, t);", "}"];
const CREDITS = ["Lyrics, picture and edit: Claude Fable 5.2 in Claude Code", "Music: Suno v6", "Choices and decisions: Christopher Pollin",
  "Made with context engineering and agentic engineering."];
const IMAGE_CREDITS = ["Images: NASA. ESO/E. Slawik (CC BY 4.0). Erik Pitti (CC BY 2.0).", "Infrogmation of New Orleans (CC BY 2.0). Ago76. Evan-Amos.",
  "Michael Brandtner. Morn. Zacabeb. Text of the first website: CERN."];
function drawEditor(ctx, t, k) {
  ctx.save(); ctx.globalAlpha = k; ctx.textAlign = "left"; ctx.textBaseline = "middle";
  ctx.fillStyle = "#17181d"; ctx.fillRect(60, 60, 700, 54);
  mono(ctx, 24); ctx.fillStyle = "#8b8d95"; ctx.fillText("super-intelligence / scene.js", 84, 88);
  mono(ctx, 23, false);
  CODE.forEach((s, i) => {
    ctx.fillStyle = "#4c4e55"; ctx.fillText(String(i + 1).padStart(2, " "), 70, 150 + i * 38);
    ctx.fillStyle = i === 0 || i === CODE.length - 1 ? "#b9a7ff" : "#c8cad2"; ctx.fillText(s, 124, 150 + i * 38);
  });
  ctx.fillStyle = C.osd; ctx.fillText(`> renderFrame(${t.toFixed(2)})`, 70, 480);
  CREDITS.forEach((s, i) => {
    const n = Math.round(span(t, REVEAL + 2.2 + i * 0.9, REVEAL + 3.0 + i * 0.9) * s.length);
    mono(ctx, 30, false); ctx.fillStyle = C.ink; ctx.fillText(s.slice(0, n), 70, 700 + i * 50);
  });
  mono(ctx, 20, false); ctx.fillStyle = "#a6a8b0"; ctx.globalAlpha = k * span(t, REVEAL + 5.6, REVEAL + 6.2);
  IMAGE_CREDITS.forEach((s, i) => ctx.fillText(s, 70, 920 + i * 30));
  ctx.restore();
}

export function drawScene(ctx, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1; ctx.shadowBlur = 0;
  const k = smooth(span(t, REVEAL, REVEAL + 2.2));
  if (k > 0) {
    // the finished frame shrinks into a preview pane beside its own source
    ctx.fillStyle = "#0b0c10"; ctx.fillRect(0, 0, W, H);
    const w = lerp(W, 1010, k), x = lerp(0, 850, k), y = lerp(0, 70, k);
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, w * 9 / 16); ctx.clip();
    ctx.translate(x, y); ctx.scale(w / W, w / W);
    drawFrame(ctx, t);
    ctx.restore();
    ctx.strokeStyle = "#2b2b32"; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, w * 9 / 16);
    drawEditor(ctx, t, k);
  } else drawFrame(ctx, t);
  const out = span(t, SCENE_END - 1.2, SCENE_END - 0.15);
  if (out > 0) { ctx.fillStyle = `rgba(0,0,0,${smooth(out)})`; ctx.fillRect(0, 0, W, H); }
}
