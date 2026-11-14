// Super Intelligence. A passage from 1990 to 2030 with a clock in the corner.
// The medium ages with the song: a 4:3 tube whose remote a thumb presses, a flat
// panel from 2000, a phone in place of the remote from 2010, a chat interface in
// 2026 and no device at all after that. The pictures are photographs and
// documents of those years, each with its licence record in source-manifest.json;
// a virtual pet in a plastic egg is drawn here. From the second half of the first
// verse a small white mark sits in every picture at the same place and never
// blinks. Threads grow out of it and small marks travel along them. In the chat
// interface the mark is the spark, the human types one prompt, and in the last
// chorus the years race into a small Earth while a sun stands where the mark
// stood. The morning is a sunrise seen from orbit, and in the last seconds the
// mark blinks, is a caret and types who made this.
// Real material, the interface and the end credit are exceptions the operator
// approved for this song on 2026-11-14. Every time comes from timeline.js.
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

// Photographs and documents from 1989 to 2025, each with its licence record in
// source-manifest.json. The year in a caption is the date of the image record,
// or for Deep Blue the year of the match.
const ITEMS = {
  gameboy: { f: "gameboy.png", year: "1989", cap: "GAME BOY", glow: "#8bac0f", contain: true, bg: "#0c0c10" },
  web: { year: "", cap: "THE FIRST WEBSITE, CERN", glow: "#2fae5a" },
  whitney: { f: "whitney.jpg", year: "1991", cap: "WHITNEY HOUSTON", glow: "#4050c0", fx: 0.74, fy: 0.3 },
  arnold: { f: "arnold.jpg", year: "1991", cap: "ARNOLD SCHWARZENEGGER", glow: "#909090", fy: 0.35 },
  clinton: { f: "clinton.jpg", year: "1993", cap: "BILL CLINTON, SAXOPHONE", glow: "#a04858", fy: 0.3 },
  mandela: { f: "mandela.jpg", year: "1994", cap: "NELSON MANDELA", glow: "#909090", fy: 0.35 },
  pillars: { f: "pillars.jpg", year: "1995", cap: "EAGLE NEBULA, HUBBLE", glow: "#3a8a70" },
  comet: { f: "comet.jpg", year: "1997", cap: "COMET HALE-BOPP", glow: "#3858b0" },
  mars: { f: "mars.jpg", year: "1997", cap: "SOJOURNER ON MARS", glow: "#c06a48" },
  deepblue: { f: "deepblue.jpg", year: "1997", cap: "DEEP BLUE", glow: "#607090" },
  board: { f: "board.png", year: "1997", cap: "DEEP BLUE V KASPAROV, GAME 6", glow: "#c89858", contain: true, bg: "#1a1410" },
  loveparade: { f: "loveparade.jpg", year: "1998", cap: "LOVE PARADE, BERLIN", glow: "#7f9fd0" },
  livingroom: { f: "livingroom.jpg", year: "1998", cap: "A LIVING ROOM, NEW ORLEANS", glow: "#b08a60" },
  phone: { f: "phone.jpg", year: "", cap: "NOKIA 3210", glow: "#b8b8b8", contain: true, bg: "#f4f4f4" },
  udf: { f: "udf.jpg", year: "2004", cap: "HUBBLE ULTRA DEEP FIELD", glow: "#402850" },
  obama: { f: "obama.jpg", year: "2009", cap: "INAUGURATION, WASHINGTON", glow: "#8090a8" },
  saturn: { f: "saturn.jpg", year: "2008", cap: "SATURN, CASSINI", glow: "#b09868" },
  iss: { f: "iss.jpg", year: "2010", cap: "INTERNATIONAL SPACE STATION", glow: "#5070b0" },
  iphones: { f: "iphones.jpg", year: "2010", cap: "THREE IPHONES", glow: "#909090" },
  racks: { f: "racks.jpg", year: "2011", cap: "DATA CENTER", glow: "#4060a0" },
  curiosity: { f: "curiosity.jpg", year: "2012", cap: "CURIOSITY, MARS", glow: "#c08050", fy: 0.3 },
  selfie: { f: "selfie.jpg", year: "2014", cap: "SELFIE, WHITE HOUSE", glow: "#a09080", fy: 0.3 },
  falcon: { f: "falcon.jpg", year: "2015", cap: "FALCON 9 LANDS", glow: "#d0a060" },
  vr: { f: "vr.jpg", year: "", cap: "VIRTUAL REALITY, SPACE STATION", glow: "#8090a0", fy: 0.35 },
  waymo: { f: "waymo.jpg", year: "2018", cap: "SELF-DRIVING CAR", glow: "#a0a0a0" },
  blackhole: { f: "blackhole.jpg", year: "2019", cap: "BLACK HOLE M87", glow: "#d07020" },
  strike: { f: "strike.jpg", year: "2019", cap: "CLIMATE STRIKE, BERLIN", glow: "#80a080" },
  virus: { f: "virus.jpg", year: "2020", cap: "SARS-COV-2", glow: "#a04040" },
  webb: { f: "webb.jpg", year: "2022", cap: "EAGLE NEBULA, WEBB", glow: "#b07040" },
  frontier: { f: "frontier.jpg", year: "2022", cap: "SUPERCOMPUTER FRONTIER", glow: "#4080c0" },
  robot: { f: "robot.jpg", year: "", cap: "HUMANOID ROBOT VALKYRIE", glow: "#a0a0a0", fy: 0.25 },
  waymo2: { f: "waymo2.jpg", year: "2025", cap: "NO ONE AT THE WHEEL", glow: "#a0a8b0" },
  earth: { f: "earth.jpg" }, sun: { f: "sun.jpg" }, sunrise: { f: "sunrise.jpg" },
};
const IMG = {};
export async function prepareScene() {
  await Promise.all(Object.entries(ITEMS).filter(([, it]) => it.f).map(async ([key, it]) => {
    const img = new Image();
    img.src = new URL(`./assets/${it.f}`, import.meta.url).href;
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
function cover(c, img, x, y, w, h, fx = 0.5, fy = 0.5, k = 1) {
  const fit = Math.max(w / img.width, h / img.height) * k, iw = img.width * fit, ih = img.height * fit;
  c.drawImage(img, x + (w - iw) * fx, y + (h - ih) * fy, iw, ih);
}
// pw: width of the picture in content units (height is always PH). lt drives a slow push-in.
function drawItem(c, key, t, lt, bare, pw) {
  const item = ITEMS[key];
  if (key === "web") {
    c.fillStyle = "#020a04"; c.fillRect(0, 0, pw, PH);
    c.fillStyle = "#39ff6a"; c.textAlign = "left"; c.textBaseline = "top";
    mono(c, 44); c.fillText("World Wide Web", 60, 70);
    mono(c, 30, false);
    ["The WorldWideWeb (W3) is a wide-area", "hypermedia information retrieval", "initiative ..."].forEach((s, i) => c.fillText(s, 60, 170 + i * 46));
    c.fillStyle = "#1f8f48"; ["[1] What's out there?", "[2] Help", "[3] Software Products", "[4] People"].forEach((s, i) => c.fillText(s, 60, 340 + i * 44));
    if (Math.floor(t * 2) % 2) { c.fillStyle = "#39ff6a"; c.fillRect(60, 530, 18, 30); }
  } else {
    const img = IMG[key], k = 1 + 0.07 * Math.min(lt / 5, 1);
    c.fillStyle = item.bg || "#000"; c.fillRect(0, 0, pw, PH);
    if (item.contain) {
      const fit = Math.min(pw / img.width, (PH - 40) / img.height) * k, w = img.width * fit, h = img.height * fit;
      c.drawImage(img, (pw - w) / 2, (PH - h) / 2, w, h);
    } else cover(c, img, 0, 0, pw, PH, item.fx, item.fy, k);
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
const INTRO_ORDER = ["gameboy", "web", "whitney", "arnold", "clinton"];
const V1_ORDER = ["mandela", "pet", "pillars", "pet", "loveparade", "pet", "comet", "pet", "mars", "pet", "phone", "pet"];
const V1B_ITEMS = ["deepblue", "board", "livingroom"];
// two pictures per chorus line, the second from the middle of the line
const CH1_ITEMS = [["udf", "saturn"], ["obama", "saturn"], ["udf", "obama"], ["iss", "iphones"], ["iphones", "racks"], ["iss", "racks"]];
const FEED = ["racks", "curiosity", "selfie", "falcon", "vr", "waymo", "strike", "blackhole"];            // the 2010s on the phone
const AUTO_ORDER = ["virus", "webb", "frontier", "robot", "strike", "blackhole", "falcon", "selfie", "curiosity", "vr"];   // 2020 to 2025
const FLIGHT = ["gameboy", "whitney", "pillars", "loveparade", "comet", "deepblue", "udf", "obama", "iss", "curiosity", "selfie",
  "falcon", "waymo", "blackhole", "strike", "virus", "webb", "frontier", "robot", "waymo2"];
const DIED = L.v1a[3].t;          // "The day that I forgot, it died."
const BEEPING = L.v1b[3].t;       // "and I'm the one who's beeping now."
const OFF = L.pre2[0].t + (L.pre2[1].t - L.pre2[0].t) * 0.62;   // the human tries to switch it off
const GLAD = L.ch3[L.ch3.length - 1].t;
const SPACE = L.ch3[3].t;         // "now I'm an ant beneath your thumb": the picture leaves the Earth
const PROMPT = "Make a better version of yourself.";
const PROMPT_T = S.ch3 - 2.5, SEND = S.ch3 - 0.35;   // typed under "I let it be", sent on the downbeat
const REVEAL = 217.0;             // the band returns and the mark turns out to be a caret

// The clock of the video, 1990 to 2030, faster towards the end.
const CLOCK = [[0, 1990], [S.v1a, 1993], [S.v1b, 1997], [S.pre1, 2000], [S.ch1, 2004], [L.ch1[1].t, 2008], [L.ch1[2].t, 2009], [L.ch1[3].t, 2010], [S.v2a, 2011], [S.pre2, 2020], [S.ch2, 2021],
  [S.brk, 2026], [SEND, 2026], [SPACE, 2028], [GLAD, 2030], [SCENE_END, 2030]];
function yearAt(t) {
  for (let i = 1; i < CLOCK.length; i++) {
    if (t < CLOCK[i][0]) return Math.floor(lerp(CLOCK[i - 1][1], CLOCK[i][1], (t - CLOCK[i - 1][0]) / (CLOCK[i][0] - CLOCK[i - 1][0])) + 1e-6);
  }
  return 2030;
}

// What the screen shows at t, as a pure function of the timeline.
function picture(t) {
  const s = secAt(t);
  if (t < INTRO_ZAP) return { ch: "snow" };
  if (t < S.v1a) {
    const k = Math.min(INTRO_ORDER.length - 1, Math.floor((t - INTRO_ZAP) / (3 * B)));
    return { ch: INTRO_ORDER[k], cutT: INTRO_ZAP + k * 3 * B, hand: true };
  }
  if (s === "v1a") {
    if (t >= DIED) return { ch: "pet", cutT: DIED, opts: { mode: "dying", hearts: 0, lt: t - DIED } };
    const k = Math.floor((t - S.v1a) / (2 * B));
    return { ch: V1_ORDER[k % V1_ORDER.length], cutT: S.v1a + k * 2 * B, opts: { hearts: 4 - Math.floor(span(t, S.v1a, DIED) * 3.99) }, hand: true };
  }
  if (s === "v1b") {
    if (t >= BEEPING) return { ch: "pet", cutT: BEEPING, opts: { mode: "human", hearts: 0 }, hand: true };
    const i = Math.min(lineIndex("v1b", t), 2);
    return { ch: V1B_ITEMS[i], cutT: L.v1b[i].t, hand: true };
  }
  if (s === "pre1") return { ch: "im", cutT: S.pre1 };
  if (s === "ch1") {
    const i = lineIndex("ch1", t), a = i ? L.ch1[i].t : S.ch1, b = i + 1 < L.ch1.length ? L.ch1[i + 1].t : secEnd("ch1");
    const mid = (Math.max(a, L.ch1[i].t) + Math.min(b, L.ch1[i].t + 5)) / 2;
    return t < mid ? { ch: CH1_ITEMS[i][0], cutT: a, torn: 0.7 } : { ch: CH1_ITEMS[i][1], cutT: mid, torn: 0.7 };
  }
  if (s === "v2a" || s === "v2b") return { ch: "iss", cutT: S.v2a, bare: true, dim: 0.45 };
  if (s === "pre2") return t < OFF + 0.25 ? { ch: "still", cutT: S.pre2 } : null;
  if (s === "ch2") {
    // "Hands off the wheel" holds on the car that drives itself; otherwise one cut per beat,
    // which stays under three picture changes per second at this tempo.
    if (lineIndex("ch2", t) >= 4 && t >= L.ch2[4].t) return { ch: "waymo2", cutT: L.ch2[4].t, auto: true, torn: 0.5 };
    const k = Math.floor((t - S.ch2) / B);
    return { ch: AUTO_ORDER[k % AUTO_ORDER.length], cutT: S.ch2 + k * B, auto: true, torn: 1 };
  }
  if (s === "brk" || s === "bridge") return { ch: "ui", cutT: S.brk };
  if (s === "ch3") return { ch: "future", cutT: S.ch3 };
  return { ch: "sunrise", cutT: S.outro };
}

// [alpha] of the picture: the tube warms up, the panel is switched off once, and it wakes by itself.
function powerAt(t) {
  if (t < TL.on) return 0;
  if (t < OFF) return 1;
  if (t < S.ch2) return 1 - span(t, OFF, OFF + 0.25);
  return span(t, S.ch2, S.ch2 + 0.35);
}

// ---------------------------------------------------------------- the device ages

const CRT = { x: 380, y: 50, w: 1160, h: 870 };     // 4:3 tube, 1990s
const FLAT = { x: 210, y: 66, w: 1500, h: 844 };    // 16:9 panel, from 2000
const FULL = { x: 0, y: 0, w: W, h: H };            // no device at all, from 2026
const flatAt = t => smooth(span(t, S.pre1 - 0.9, S.pre1 + 0.5));
const openAt = t => smooth(span(t, S.ch3, S.ch3 + 2.6));
function screenAt(t) {
  const f = flatAt(t), o = openAt(t), m = (a, b, k) => lerp(a, b, k);
  const r = {};
  for (const key of ["x", "y", "w", "h"]) r[key] = m(m(CRT[key], FLAT[key], f), FULL[key], o);
  r.rad = m(m(42, 8, f), 0, o); r.flat = f; r.open = o;
  return r;
}
function drawSet(ctx, t, sc) {
  const f = sc.flat, pad = lerp(52, 15, f), chin = lerp(70, 18, f), rad = lerp(46, 14, f);
  const x = sc.x - pad, y = sc.y - lerp(40, 15, f), w = sc.w + pad * 2, h = sc.h + lerp(40, 15, f) + chin;
  ctx.save(); ctx.globalAlpha = 1 - sc.open;
  if (f > 0) {
    // the panel stands on a neck and a foot
    ctx.fillStyle = "#101014"; ctx.globalAlpha = f * (1 - sc.open);
    ctx.fillRect(900, y + h - 4, 120, 70); ctx.beginPath(); ctx.roundRect(700, y + h + 60, 520, 20, 10); ctx.fill();
    ctx.globalAlpha = 1 - sc.open;
  }
  ctx.shadowColor = "rgba(0,0,0,0.8)"; ctx.shadowBlur = 70; ctx.shadowOffsetY = 26;
  const body = ctx.createLinearGradient(0, y, 0, y + h);
  body.addColorStop(0, "#26262d"); body.addColorStop(0.5, "#1a1a1f"); body.addColorStop(1, "#111114");
  ctx.fillStyle = body; ctx.beginPath(); ctx.roundRect(x, y, w, h, rad); ctx.fill();
  ctx.shadowColor = "transparent"; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  ctx.strokeStyle = "rgba(255,255,255,0.09)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x + 2, y + 2, w - 4, h - 4, rad - 2); ctx.stroke();
  // the tube sits in a recess, the panel is flush
  ctx.strokeStyle = "#08080a"; ctx.lineWidth = lerp(14, 4, f); ctx.beginPath(); ctx.roundRect(sc.x - 7, sc.y - 7, sc.w + 14, sc.h + 14, sc.rad + 6); ctx.stroke();
  if (f < 1) {
    ctx.globalAlpha = (1 - f) * (1 - sc.open); ctx.fillStyle = "#0a0a0c";
    for (let i = 0; i < 22; i++) ctx.fillRect(sc.x + 30 + i * 11, sc.y + sc.h + 26, 5, 28);
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.roundRect(sc.x + sc.w - 250 + i * 54, sc.y + sc.h + 30, 40, 16, 6); ctx.fill(); }
    ctx.fillRect(sc.x + 60, sc.y + sc.h + 70, 150, 26); ctx.fillRect(sc.x + sc.w - 210, sc.y + sc.h + 70, 150, 26);
  }
  ctx.globalAlpha = 1 - sc.open;
  ctx.fillStyle = powerAt(t) > 0 ? "#39ff6a" : "#1d3a24"; ctx.beginPath(); ctx.arc(sc.x + sc.w - 20, sc.y + sc.h + lerp(38, 9, f), lerp(6, 3, f), 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

// ---------------------------------------------------------------- pictures that are drawn

// 2001: the human types "ha ha" into a messenger window, then a longer message that is deleted unsent.
function drawIM(c, t, pw) {
  const g = c.createLinearGradient(0, 0, pw, PH);
  g.addColorStop(0, "#2a5a9a"); g.addColorStop(1, "#3a8a9a");
  c.fillStyle = g; c.fillRect(0, 0, pw, PH);
  const x = pw / 2 - 360, y = 110;
  c.fillStyle = "rgba(0,0,0,0.35)"; c.fillRect(x + 12, y + 14, 720, 470);
  c.fillStyle = "#e9e6dc"; c.fillRect(x, y, 720, 470);
  c.fillStyle = "#1c3f8a"; c.fillRect(x, y, 720, 44);
  mono(c, 24); c.textAlign = "left"; c.textBaseline = "middle"; c.fillStyle = "#ffffff"; c.fillText("Messages", x + 16, y + 23);
  c.fillStyle = "#ffffff"; c.fillRect(x + 16, y + 60, 688, 260); c.fillRect(x + 16, y + 340, 688, 110);
  c.strokeStyle = "#8a8778"; c.lineWidth = 2; c.strokeRect(x + 16, y + 60, 688, 260); c.strokeRect(x + 16, y + 340, 688, 110);
  const a = L.pre1[0], b = L.pre1[1];
  mono(c, 30, false); c.fillStyle = "#202020";
  // "ha ha" is typed and sent, the rest is typed and deleted
  const ha = "ha ha".slice(0, Math.round(span(t, a.t + 2.3, a.t + 3.1) * 5)), sent = t > a.t + 3.5;
  if (sent) { c.fillStyle = "#1c3f8a"; c.fillText("me:", x + 30, y + 92); c.fillStyle = "#202020"; c.fillText("ha ha", x + 96, y + 92); }
  const grow = span(t, a.t + 3.9, b.t + 0.6), shrink = span(t, b.t + 0.9, b.t + 2.0), n = Math.round(26 * grow * (1 - shrink));
  const draft = sent ? "▒".repeat(n) : ha;
  c.fillStyle = sent ? "#9a988c" : "#202020"; c.fillText(draft, x + 30, y + 372);
  if (Math.floor(t * 2.5) % 2) { c.fillStyle = "#202020"; c.fillRect(x + 32 + c.measureText(draft).width, y + 356, 3, 32); }
}

// 2020: the modern end of broadcast. Nobody switches the stream off; it asks.
function drawStill(c, t, pw) {
  drawItem(c, "virus", t, 0, true, pw);
  c.fillStyle = "rgba(6,6,8,0.84)"; c.fillRect(0, 0, pw, PH);
  c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#f1ece0";
  c.font = '64px "Redaction"'; c.fillText("Still watching?", pw / 2, 300);
  mono(c, 26, false);
  [["Continue", -140, true], ["Exit", 140, false]].forEach(([s, dx, on]) => {
    c.strokeStyle = "#f1ece0"; c.lineWidth = 2; c.fillStyle = on ? "#f1ece0" : "rgba(0,0,0,0)";
    c.beginPath(); c.roundRect(pw / 2 + dx - 110, 400, 220, 60, 8); c.fill(); c.stroke();
    c.fillStyle = on ? "#101010" : "#f1ece0"; c.fillText(s, pw / 2 + dx, 431);
  });
}

// 2026: a chat interface, drawn for this video. The mark is its spark, the prompt is typed by the human.
function drawUI(c, t, pw, mx, my) {
  c.fillStyle = "#24221f"; c.fillRect(0, 0, pw, PH);
  c.textBaseline = "middle"; c.textAlign = "left";
  c.font = '54px "Redaction"'; c.fillStyle = "#f1ece0"; c.fillText("Still awake?", mx + 122, my + 2);
  const bx = 150, by = my + 96, bw = pw - 300, bh = 190;
  c.fillStyle = "#38352f"; c.strokeStyle = "#6e6a60"; c.lineWidth = 3;
  c.beginPath(); c.roundRect(bx, by, bw, bh, 26); c.fill(); c.stroke();
  const n = Math.round(span(t, PROMPT_T, SEND - 0.5) * PROMPT.length), sent = t >= SEND;
  c.font = '46px "Redaction"';
  if (n === 0 || sent) { c.fillStyle = "#99958b"; c.fillText(sent ? "Reply" : "Ask anything", bx + 36, by + 56); }
  else {
    c.fillStyle = "#f1ece0"; c.fillText(PROMPT.slice(0, n), bx + 36, by + 56);
    c.fillRect(bx + 40 + c.measureText(PROMPT.slice(0, n)).width, by + 32, 4, 48);
  }
  c.strokeStyle = "#a8a59c"; c.lineWidth = 3; c.beginPath(); c.moveTo(bx + 36, by + bh - 44); c.lineTo(bx + 60, by + bh - 44); c.moveTo(bx + 48, by + bh - 56); c.lineTo(bx + 48, by + bh - 32); c.stroke();
  c.fillStyle = n === PROMPT.length || sent ? "#e8845c" : "#4a4843"; c.beginPath(); c.arc(bx + bw - 50, by + bh - 44, 22, 0, Math.PI * 2); c.fill();
  c.strokeStyle = "#1b1a18"; c.lineWidth = 4; c.beginPath(); c.moveTo(bx + bw - 50, by + bh - 34); c.lineTo(bx + bw - 50, by + bh - 54); c.moveTo(bx + bw - 59, by + bh - 46); c.lineTo(bx + bw - 50, by + bh - 55); c.lineTo(bx + bw - 41, by + bh - 46); c.stroke();
  mono(c, 24, false); c.textAlign = "right"; c.fillStyle = "#77746d"; c.fillText("Medium", bx + bw - 8, by + bh + 44);
  c.fillStyle = "#f1ece0"; c.fillText("Fable 5.2", bx + bw - 120, by + bh + 44);
  if (sent) {
    // the prompt as a sent message, and the model begins
    c.textAlign = "right"; c.font = '34px "Redaction"';
    const w = c.measureText(PROMPT).width + 56;
    c.fillStyle = "#33312e"; c.beginPath(); c.roundRect(bx + bw - w, by - 250, w, 64, 22); c.fill();
    c.fillStyle = "#f1ece0"; c.fillText(PROMPT, bx + bw - 28, by - 217);
  }
}

// ---------------------------------------------------------------- 2026 to 2030

const STARS = (() => { const r = mulberry32(64), out = []; for (let i = 0; i < 260; i++) out.push({ x: r(), y: r(), z: 0.4 + r() * 0.6 }); return out; })();
function disc(c, img, x, y, r, inset) {
  // img is a square picture of a sphere on black; inset is the sphere's radius as a share of the half width
  c.save(); c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.clip();
  const s = r / inset; c.drawImage(img, x - s, y - s, s * 2, s * 2); c.restore();
}
// The model number after the prompt was sent. It leaves the scale of version numbers quickly.
function modelAt(t) {
  if (t < SEND) return "Fable 5.2";
  const v = 5.2 + (Math.exp((t - SEND) * 0.46) - 1) * 0.8;
  if (v < 100) return "Fable " + v.toFixed(1);
  return "Fable 10^" + Math.floor(Math.log10(v));
}
function drawFuture(c, t, pw, mx, my) {
  const lt = t - S.ch3, sp = smooth(span(t, SPACE - 0.4, SPACE + 1.6));
  c.fillStyle = "#000"; c.fillRect(0, 0, pw, PH);
  if (sp > 0) {
    c.fillStyle = "#fff";
    for (const s of STARS) { c.globalAlpha = sp * s.z * 0.9; c.fillRect(s.x * pw, s.y * PH, 2 * s.z + 0.6, 2 * s.z + 0.6); }
    c.globalAlpha = 1;
  }
  // every year so far races past in three rows, faster and faster, and then falls into the Earth
  const ex = lerp(pw / 2, pw * 0.26, smooth(span(t, SPACE + 1.2, GLAD))), ey = lerp(PH / 2, PH * 0.66, smooth(span(t, SPACE + 1.2, GLAD)));
  const er = lerp(300, 74, smooth(span(t, SPACE + 0.8, GLAD)));
  if (sp < 1) {
    const cw = 320, chH = 240, k = 1 - sp;
    c.save(); c.translate(ex, ey); c.scale(Math.max(0.001, k), Math.max(0.001, k)); c.translate(-pw / 2, -PH / 2); c.globalAlpha = Math.min(1, lt / 1.2) * (1 - sp * sp);
    for (let row = 0; row < 3; row++) {
      const dir = row % 2 ? -1 : 1, off = lt * (420 + row * 150) * (1 + lt * 0.16) * dir, first = Math.floor(-off / cw) - 1;
      for (let i = first; i < first + Math.ceil(pw / cw) + 2; i++) {
        const x = i * cw + off;
        if (x > pw || x + cw < 0) continue;
        c.save(); c.beginPath(); c.rect(x + 3, row * chH + 3, cw - 6, chH - 6); c.clip();
        c.translate(x, row * chH); c.scale(cw / 960, chH / PH);
        drawItem(c, FLIGHT[((i * 7 + row * 5) % FLIGHT.length + FLIGHT.length) % FLIGHT.length], t, 0, true, 960);
        c.restore();
      }
    }
    c.restore();
  }
  if (sp > 0) {
    // the Earth, small, and at the place of the mark a sun with a swarm around it
    c.globalAlpha = sp; disc(c, IMG.earth, ex, ey, er, 0.89); c.globalAlpha = 1;
    const sr = lerp(0, 150, smooth(span(t, SPACE + 1.5, GLAD + 0.6)));
    if (sr > 1) {
      const g = c.createRadialGradient(mx, my, sr * 0.6, mx, my, sr * 3.2);
      g.addColorStop(0, "rgba(255,214,150,0.55)"); g.addColorStop(1, "rgba(255,180,90,0)");
      c.fillStyle = g; c.fillRect(0, 0, pw, PH);
      disc(c, IMG.sun, mx, my, sr, 0.8);
      const built = span(t, SPACE + 2.5, GLAD);
      c.fillStyle = "#ffffff";
      for (let ring = 0; ring < 3; ring++) {
        const n = 46 + ring * 22, rx = sr * (1.5 + ring * 0.48), ry = rx * (0.34 + ring * 0.06), tilt = -0.42 + ring * 0.3;
        for (let i = 0; i < Math.floor(n * built); i++) {
          const a = i / n * Math.PI * 2 + t * (0.5 - ring * 0.13), x = Math.cos(a) * rx, y = Math.sin(a) * ry;
          if (Math.sin(a) < 0 && Math.hypot(x, y / (ry / rx)) < sr * 1.02) continue;   // behind the sun
          const z = 3 + (Math.sin(a) + 1) * 1.6;
          c.fillRect(mx + x * Math.cos(tilt) - y * Math.sin(tilt) - z / 2, my + x * Math.sin(tilt) + y * Math.cos(tilt) - z / 2, z, z);
        }
      }
    }
  }
  const glad = span(t, GLAD, GLAD + 1.8);
  if (glad > 0) {
    const g = c.createRadialGradient(mx, my, 20, mx, my, pw);
    g.addColorStop(0, "#fff7dc"); g.addColorStop(1, "#f0b878");
    c.globalAlpha = smooth(glad); c.fillStyle = g; c.fillRect(0, 0, pw, PH); c.globalAlpha = 1;
  }
}
// 2030, morning: a sunrise over Austria, photographed from the space station. The sun in
// the photograph is brought to the place of the mark.
// The photograph is mirrored, so that its brighter side lies towards the mark.
const LIMB = { x: 0.25, y: 0.335 };   // a point on the bright limb in the unmirrored photograph
function drawSunrise(c, t, pw, mx, my) {
  const img = IMG.sunrise, w = pw * 1.46 * (1 + 0.04 * span(t, S.outro, REVEAL)), h = w * img.height / img.width;
  c.fillStyle = "#000"; c.fillRect(0, 0, pw, PH);
  c.save(); c.translate(mx, my); c.scale(-1, 1);
  c.drawImage(img, -w * LIMB.x, -h * LIMB.y, w, h);
  c.restore();
  const warm = 1 - span(t, S.outro, S.outro + 2.4);
  if (warm > 0) { c.globalAlpha = smooth(warm); c.fillStyle = "#f7d9a6"; c.fillRect(0, 0, pw, PH); c.globalAlpha = 1; }
}
function drawContent(c, p, t, pw, mx, my) {
  const lt = t - (p.cutT || 0);
  if (p.ch === "snow") snow(c, t);
  else if (p.ch === "pet") progPet(c, t, p.opts.mode || "alive", p.opts.hearts === undefined ? 4 : p.opts.hearts, p.opts.lt || 0);
  else if (p.ch === "im") drawIM(c, t, pw);
  else if (p.ch === "still") drawStill(c, t, pw);
  else if (p.ch === "ui") drawUI(c, t, pw, mx, my);
  else if (p.ch === "future") drawFuture(c, t, pw, mx, my);
  else if (p.ch === "sunrise") drawSunrise(c, t, pw, mx, my);
  else drawItem(c, p.ch, t, lt, p.bare, pw);
  if (p.dim) { c.fillStyle = `rgba(0,0,0,${p.dim})`; c.fillRect(0, 0, pw, PH); }
}
function glowAt(t) {
  if (powerAt(t) <= 0) return null;
  const p = picture(t);
  if (!p) return null;
  if (p.ch === "pet") return "#e86aa8";
  if (p.ch === "ui") return "#6a5a50";
  if (p.ch === "im") return "#3a7a9a";
  if (p.ch === "future" || p.ch === "sunrise" || p.ch === "still" || p.ch === "snow") return "#707888";
  return ITEMS[p.ch].glow || "#8090b0";
}

function drawPicture(ctx, t, sc) {
  const pow = powerAt(t), p = pow > 0 ? picture(t) : null;
  const k = sc.h / PH, pw = sc.w / k, mx = (MARK.x - sc.x) / k, my = (MARK.y - sc.y) / k;
  ctx.save();
  ctx.beginPath(); ctx.roundRect(sc.x, sc.y, sc.w, sc.h, sc.rad); ctx.clip();
  ctx.fillStyle = "#020203"; ctx.fillRect(sc.x, sc.y, sc.w, sc.h);
  if (p) {
    ctx.save();
    // the tube opens from a line when it is first switched on
    const warm = outCubic(span(t, TL.on, TL.on + 0.5));
    ctx.beginPath(); ctx.rect(sc.x, sc.y + sc.h * (1 - warm) / 2, sc.w, sc.h * warm); ctx.clip();
    ctx.globalAlpha = pow;
    ctx.translate(sc.x, sc.y); ctx.scale(k, k);
    const lt = t - (p.cutT || 0);
    drawContent(ctx, p, t, pw, mx, my);
    // the interface grows out of the last picture
    if (p.ch === "ui" && t < S.brk + 2) { ctx.globalAlpha = pow * (1 - smooth(span(t, S.brk, S.brk + 2))); drawItem(ctx, "frontier", t, 0, true, pw); ctx.globalAlpha = pow; }
    if (p.ch === "future" && t < S.ch3 + 2.2) { ctx.globalAlpha = pow * (1 - smooth(span(t, S.ch3 + 0.3, S.ch3 + 2.2))); drawUI(ctx, t, pw, mx, my); ctx.globalAlpha = pow; }
    if (p.torn) {
      // The picture breaks the way its time breaks: tape slips sideways in bands, a digital
      // stream falls apart into blocks. Ten states per second in both.
      const r = mulberry32(Math.floor(t * 10) + 311), tape = sc.flat < 0.5;
      for (let i = 0; i < (tape ? 6 : 9); i++) {
        const y = r() * PH, h = tape ? 14 + r() * 70 * p.torn : 40 + Math.floor(r() * 3) * 40, x = tape ? 0 : Math.floor(r() * (pw / 80)) * 80;
        const w = tape ? pw : 80 + Math.floor(r() * 4) * 80, dx = (r() - 0.5) * (tape ? 240 : 160) * p.torn, dy = tape ? 0 : (r() - 0.5) * 60 * p.torn;
        ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.translate(dx, dy);
        drawContent(ctx, p, t, pw, mx, my);
        ctx.restore();
      }
      ctx.fillStyle = "rgba(0,0,0,0.36)"; ctx.fillRect(0, 0, pw, PH);
    }
    if (p.hand && lt < 0.066) { ctx.globalAlpha = 0.8 * pow; snow(ctx, t); ctx.fillStyle = "#16161a"; ctx.globalAlpha = pow; }
    if (p.auto) {
      ctx.textBaseline = "alphabetic"; ctx.textAlign = "right"; mono(ctx, 36);
      ctx.lineWidth = 8; ctx.strokeStyle = "#000"; ctx.fillStyle = C.osd; ctx.strokeText("AUTOPLAY", pw - 40, 70); ctx.fillText("AUTOPLAY", pw - 40, 70);
    }
    ctx.restore();
    // scan lines belong to the tube and leave with it
    const lines = 0.2 * (1 - sc.flat);
    if (lines > 0.01) { ctx.fillStyle = `rgba(0,0,0,${lines})`; for (let y = sc.y; y < sc.y + sc.h; y += 4) ctx.fillRect(sc.x, y, sc.w, 1.5); }
  }
  if (sc.open < 1) {
    const v = ctx.createRadialGradient(sc.x + sc.w / 2, sc.y + sc.h / 2, sc.h * 0.45, sc.x + sc.w / 2, sc.y + sc.h / 2, sc.w * 0.72);
    v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, `rgba(0,0,0,${0.55 * (1 - sc.flat * 0.6) * (1 - sc.open)})`);
    ctx.fillStyle = v; ctx.fillRect(sc.x, sc.y, sc.w, sc.h);
    const g = ctx.createLinearGradient(sc.x, sc.y, sc.x + sc.w * 0.6, sc.y + sc.h * 0.7);
    g.addColorStop(0, `rgba(255,255,255,${0.10 * (1 - sc.open)})`); g.addColorStop(0.35, "rgba(255,255,255,0.02)"); g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g; ctx.fillRect(sc.x, sc.y, sc.w, sc.h);
  }
  ctx.restore();
}

// ---------------------------------------------------------------- the swarm

// Threads grow out of the mark, first inside the picture, then along the floor to
// the remote and across the room. Small marks travel along them: the agents. They
// never strike; they spread, and in the end they reach from the Earth to the sun.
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
    out.push({ pts, base, ray: 50 + r() * 46, lag: toRemote ? 0 : r() * 0.4, w: 1.4 + r() * 2.4, ph: r() * 6.28 });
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
// In the chat interface the threads near the mark straighten into rays of unequal
// length and take a warm colour: the mark is the spark of that interface. This is a
// hint drawn from the video's own threads, not the mark of any company.
const burstAt = t => Math.min(smooth(span(t, S.brk + 1.0, S.brk + 2.6)), 1 - smooth(span(t, S.ch3 + 0.6, S.ch3 + 2.4)));
const SPARK = "#e8845c";
// calm: 0 in the room, 1 for the faint arcs over the morning
function drawThreads(ctx, t, calm = 0) {
  const len = threadLen(t);
  if (len <= 0) return;
  const burst = calm ? 0 : burstAt(t), far = smooth(span(t, S.ch3 + 1, S.ch3 + 4));
  const speed = t >= S.ch3 ? 300 : 80;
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
      ctx.globalAlpha = calm ? 0.26 : lerp(0.82, 0.5, far) * (1 - 0.55 * burst); ctx.lineWidth = th.w * wf;
      ctx.beginPath();
      for (let k = k0; k <= k1; k++) { const [x, y] = at(k); if (k === k0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
      ctx.stroke();
    });
    if (burst > 0 && i % 3 !== 2) {
      // the ray itself, a wedge that is wide at the mark and closes at its end
      const ax = Math.cos(th.base), ay = Math.sin(th.base), h = 10;
      ctx.globalAlpha = burst; ctx.fillStyle = SPARK; ctx.shadowColor = SPARK; ctx.shadowBlur = 14;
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
    keys.push([S[s], ...home], [l[2].t, 960, 485, 1], [l[3].t - 0.2, 960, 485, 1.12], [l[4].t - 0.3, 960, 485, 0.34],
      [end - 1.3, 960, 485, 0.34], [end - 0.1, ...home]);
  }
  keys.push([S.v2a, ...home], [S.v2a + 1.6, 1700, 800, 2.1], [L.v2b[2].t - 0.3, 1700, 800, 2.1],
    [L.v2b[3].t + 0.6, 960, 485, 0.3], [S.pre2 - 0.9, 960, 485, 0.3], [S.pre2 + 0.2, ...home]);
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

// 0 = thumb on the device, 1 = gone. It presses in the 1990s, lifts on "let go",
// swipes in the 2010s, tries once to switch everything off, types one prompt in
// 2026 and is absent from then on.
function thumbAway(t) {
  const lift = L.ch1[4].t;
  if (t < lift) return 0;
  if (t < S.v2a) return smooth(span(t, lift, lift + 1.2));
  if (t < OFF + 0.4) return 1 - smooth(span(t, S.v2a, S.v2a + 1.2));
  if (t < PROMPT_T - 1.2) return smooth(span(t, OFF + 0.4, OFF + 2));
  if (t < SEND) return 1 - smooth(span(t, PROMPT_T - 1.2, PROMPT_T - 0.2));
  return smooth(span(t, SEND, SEND + 1.4));
}
function pressAt(t) {
  if (t >= OFF && t < OFF + 0.14) return 1;
  if (t >= PROMPT_T && t < SEND - 0.5) return Math.floor(t * 9) % 2;      // typing
  if (t >= SEND - 0.12 && t < SEND + 0.1) return 1;
  const p = t < S.pre1 ? picture(t) : null;
  return p && p.hand && t - p.cutT < 0.14 ? 1 : 0;
}
// The ant crosses the device from left to right during the second verse and stays on it.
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
function drawThumb(ctx, t, hover, press) {
  // shadow on the device, a shaded pad and a nail
  ctx.fillStyle = `rgba(0,0,0,${0.5 - hover * 0.3})`; ctx.beginPath(); ctx.ellipse(52 + hover * 30, 206 + hover * 60, 64, 150, -0.35, 0, Math.PI * 2); ctx.fill();
  const skin = ctx.createRadialGradient(10, 110, 10, 40, 190, 190);
  skin.addColorStop(0, "#7a6468"); skin.addColorStop(0.5, "#4e4044"); skin.addColorStop(1, "#2a2224");
  ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(40, 190, 62, 150, -0.35, 0, Math.PI * 2); ctx.fill();
  const nail = ctx.createLinearGradient(-20, 70, 40, 120);
  nail.addColorStop(0, "#a08a8c"); nail.addColorStop(1, "#6a585c");
  ctx.fillStyle = nail; ctx.beginPath(); ctx.ellipse(8, 96, 34, 26, -0.35, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.18)"; ctx.beginPath(); ctx.ellipse(-2, 88, 16, 7, -0.35, 0, Math.PI * 2); ctx.fill();
}
// The remote control of the 1990s and 2000s.
function drawRemote(ctx, t, glow, alpha) {
  const press = pressAt(t), away = thumbAway(t);
  ctx.save(); ctx.translate(REMOTE.x, REMOTE.y); ctx.rotate(-0.2); ctx.globalAlpha = alpha;
  ctx.shadowColor = "rgba(0,0,0,0.75)"; ctx.shadowBlur = 46; ctx.shadowOffsetY = 20; ctx.shadowOffsetX = 10;
  const body = ctx.createLinearGradient(-110, 0, 110, 0);
  body.addColorStop(0, "#30313a"); body.addColorStop(0.5, "#1e1f25"); body.addColorStop(1, "#121216");
  ctx.fillStyle = body; ctx.beginPath(); ctx.roundRect(-110, -250, 220, 520, 38); ctx.fill();
  ctx.shadowColor = "transparent"; ctx.shadowBlur = 0; ctx.shadowOffsetX = ctx.shadowOffsetY = 0;
  ctx.strokeStyle = "rgba(255,255,255,0.10)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(-108, -248, 216, 516, 36); ctx.stroke();
  ctx.strokeStyle = "rgba(0,0,0,0.5)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(-100, -240, 200, 500, 30); ctx.stroke();
  ctx.fillStyle = "#2a0a0c"; ctx.beginPath(); ctx.roundRect(-44, -250, 88, 16, [0, 0, 8, 8]); ctx.fill();
  ctx.fillStyle = press ? "#ff3a30" : "#4a1010";
  if (press) { ctx.shadowColor = "#ff3030"; ctx.shadowBlur = 26; }
  ctx.beginPath(); ctx.arc(62, -204, 7, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0; ctx.shadowColor = "transparent";
  key(ctx, -62, -204, 40, 30, "", "#c8443c", "#7c2420");
  ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", ""].forEach((n, i) => {
    if (i === 9 || i === 11) return;
    key(ctx, -62 + (i % 3) * 62, -150 + Math.floor(i / 3) * 46, 48, 30, n);
  });
  key(ctx, -58, 92, 46, 112, "", "#3c3e47", "#24252b"); key(ctx, 58, 92, 46, 112, "", "#3c3e47", "#24252b");
  ctx.fillStyle = "rgba(240,236,224,0.6)"; ctx.font = '700 17px "Space Mono"'; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  [["+", -58, 62], ["P", -58, 94], ["−", -58, 124], ["+", 58, 62], ["V", 58, 94], ["−", 58, 124]].forEach(([c, x, y]) => ctx.fillText(c, x, y));
  key(ctx, 0, 92, 40, 40, ""); key(ctx, -40, 196, 62, 26, ""); key(ctx, 40, 196, 62, 26, "");
  if (glow) {
    const g = ctx.createLinearGradient(-110, -250, 60, 60);
    g.addColorStop(0, glow); g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.save(); ctx.beginPath(); ctx.roundRect(-110, -250, 220, 520, 38); ctx.clip();
    ctx.globalAlpha = 0.2 * alpha; ctx.fillStyle = g; ctx.fillRect(-110, -250, 220, 520); ctx.restore();
  }
  ctx.translate(away * 330, away * 300 + press * 9); ctx.globalAlpha = (1 - away) * alpha;
  drawThumb(ctx, t, 0, press);
  ctx.restore();
}
// The smartphone that takes the remote's place in 2010. What its screen shows follows the years.
function phoneScreen(ctx, t) {
  const x = -106, y = -232, w = 212, h = 464, s = secAt(t);
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 22); ctx.clip();
  ctx.fillStyle = "#050506"; ctx.fillRect(x, y, w, h);
  const feed = (order, off) => {
    const ch = 158, first = Math.floor(off / ch);
    for (let i = first; i < first + 4; i++) {
      const cy = y + 30 + i * ch - off, key = order[((i % order.length) + order.length) % order.length];
      ctx.save(); ctx.beginPath(); ctx.roundRect(x + 8, cy, w - 16, ch - 12, 10); ctx.clip();
      cover(ctx, IMG[key], x + 8, cy, w - 16, ch - 12, ITEMS[key].fx, ITEMS[key].fy);
      ctx.fillStyle = "rgba(0,0,0,0.6)"; ctx.fillRect(x + 8, cy + ch - 40, w - 16, 28);
      ctx.fillStyle = "#f1ece0"; ctx.font = '700 12px "Space Mono"'; ctx.textAlign = "left"; ctx.textBaseline = "middle";
      ctx.fillText((ITEMS[key].year + " " + ITEMS[key].cap).trim().slice(0, 26), x + 16, cy + ch - 26);
      ctx.restore();
    }
    ctx.fillStyle = "#050506"; ctx.fillRect(x, y, w, 26);
  };
  if (t < S.pre2) feed(FEED, (t - S.v2a) * 62);
  else if (t < OFF) {
    // "My friend writes": the message arrives on the phone
    const a = span(t, L.pre2[1].t + 0.5, L.pre2[1].t + 0.8), b = span(t, L.pre2[1].t + 2.5, L.pre2[1].t + 2.8);
    ctx.font = '400 17px "Space Mono"'; ctx.textAlign = "left"; ctx.textBaseline = "middle";
    [["go to sleep", a, 0], ["ha ha", b, 1]].forEach(([msg, k, i]) => {
      if (k <= 0) return;
      ctx.globalAlpha = k; ctx.fillStyle = "#2c2c31"; ctx.beginPath(); ctx.roundRect(x + 14, y + 150 + i * 62, ctx.measureText(msg).width + 30, 46, 16); ctx.fill();
      ctx.fillStyle = "#f1ece0"; ctx.fillText(msg, x + 29, y + 174 + i * 62); ctx.globalAlpha = 1;
    });
    ctx.fillStyle = "#77746d"; ctx.font = '400 13px "Space Mono"'; ctx.textAlign = "center"; ctx.fillText("02:14", 0, y + 60);
  } else if (t >= S.ch2 && s === "ch2") feed(AUTO_ORDER, (t - S.ch2) * 480);
  else if (t >= S.brk) {
    // the same interface, small, with the prompt as it is typed
    ctx.fillStyle = "#1b1a18"; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#262523"; ctx.beginPath(); ctx.roundRect(x + 12, y + 150, w - 24, 110, 14); ctx.fill();
    const n = Math.round(span(t, PROMPT_T, SEND - 0.5) * PROMPT.length);
    ctx.fillStyle = "#f1ece0"; ctx.font = '13px "Redaction"'; ctx.textAlign = "left"; ctx.textBaseline = "middle";
    if (t < SEND) { ctx.fillText(PROMPT.slice(0, Math.min(n, 17)), x + 24, y + 180); ctx.fillText(PROMPT.slice(17, Math.max(17, n)), x + 24, y + 202); }
  }
  ctx.restore();
}
function drawPhone(ctx, t, glow, alpha) {
  const press = pressAt(t), away = thumbAway(t);
  // "Hands off the wheel": after the prompt is sent the phone drifts out of the frame.
  const drift = smooth(span(t, S.ch3 + 0.4, S.ch3 + 5));
  if (drift >= 1 || alpha <= 0) return;
  ctx.save(); ctx.translate(REMOTE.x + drift * 420, REMOTE.y - drift * 160); ctx.rotate(-0.16 + drift * 1.4); ctx.globalAlpha = alpha * (1 - drift);
  ctx.shadowColor = "rgba(0,0,0,0.75)"; ctx.shadowBlur = 46; ctx.shadowOffsetY = 20; ctx.shadowOffsetX = 10;
  const body = ctx.createLinearGradient(-120, 0, 120, 0);
  body.addColorStop(0, "#3a3b42"); body.addColorStop(0.5, "#202126"); body.addColorStop(1, "#141418");
  ctx.fillStyle = body; ctx.beginPath(); ctx.roundRect(-118, -246, 236, 492, 34); ctx.fill();
  ctx.shadowColor = "transparent"; ctx.shadowBlur = 0; ctx.shadowOffsetX = ctx.shadowOffsetY = 0;
  ctx.strokeStyle = "rgba(255,255,255,0.14)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(-116, -244, 232, 488, 32); ctx.stroke();
  ctx.fillStyle = "#17171b"; ctx.beginPath(); ctx.roundRect(118, -120, 6, 70, 3); ctx.fill();   // side key
  phoneScreen(ctx, t);
  ctx.fillStyle = "#0a0a0c"; ctx.beginPath(); ctx.arc(0, -218, 5, 0, Math.PI * 2); ctx.fill();
  // glass: one reflection
  const g = ctx.createLinearGradient(-106, -232, 60, 80);
  g.addColorStop(0, "rgba(255,255,255,0.10)"); g.addColorStop(0.4, "rgba(255,255,255,0)");
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(-106, -232, 212, 464, 22); ctx.fill();
  const antOn = t >= S.v2a + 1.2 && t < L.v2b[2].t;
  if (antOn) drawAnt(ctx, antX(t), ANT_Y, t);
  // "I lift my hand and hold it still": the thumb hangs beside the ant and does not come down.
  const hover = antOn ? smooth(span(t, L.v2b[0].t, L.v2b[0].t + 0.9)) * (1 - smooth(span(t, L.v2b[1].t + 0.6, L.v2b[2].t))) : 0;
  const swipe = t < L.v2b[0].t ? Math.sin((t - S.v2a) * 2.4) * 34 : 0;      // the thumb scrolls
  ctx.translate(away * 330 + hover * (antX(t) + 74), away * 300 + press * 9 - hover * 120 + swipe * (1 - away));
  ctx.globalAlpha = (1 - away) * alpha * (1 - drift);
  drawThumb(ctx, t, hover, press);
  ctx.restore();
}

// ---------------------------------------------------------------- lyrics

// The subtitle ages with the medium: a black box as on teletext, yellow outlined
// type as on a disc, a white sticker as in a phone story, a chat bubble, and at
// the end plain type on the picture. The face stays Redaction throughout.
function captionStyle(t) {
  if (t < S.pre1) return "box";
  if (t < S.v2a) return "disc";
  if (t < S.pre2) return "sticker";
  if (t < S.ch3) return "bubble";
  return "plain";
}
const CHORUS_FACE = { ch1: "Redaction20", ch2: "Redaction35", ch3: "Redaction" };
function drawLyrics(ctx, t) {
  const l = lineAt(t);
  if (!l) return;
  const style = captionStyle(l.t), y = style === "plain" ? 990 : 940;
  ctx.save(); ctx.globalAlpha = span(t, l.t, l.t + 0.12); ctx.textAlign = "center"; ctx.textBaseline = "middle";
  if (CHORUS.includes(l.s)) {
    // Chorus lines leave the subtitle. They stay at frame size while the set shrinks behind them.
    ctx.font = `100px "${CHORUS_FACE[l.s]}"`;
    const size = Math.min(150, 100 * 1560 / ctx.measureText(l.text).width);
    ctx.font = `${size}px "${CHORUS_FACE[l.s]}"`;
    ctx.lineJoin = "round"; ctx.lineWidth = size * 0.16; ctx.strokeStyle = "rgba(0,0,0,0.85)"; ctx.fillStyle = C.ink;
    ctx.strokeText(l.text, 960, 500); ctx.fillText(l.text, 960, 500);
    ctx.restore(); return;
  }
  ctx.font = '52px "Redaction"';
  let full = ctx.measureText(l.text).width;
  if (l.machine) { const wr = ctx.measureText(l.text.slice(l.machine.length)).width; mono(ctx, 44, false); full = ctx.measureText(l.machine).width + wr; ctx.font = '52px "Redaction"'; }
  const w = full + 72, x0 = 960 - full / 2;
  if (style === "box") { ctx.fillStyle = "rgba(0,0,0,0.8)"; ctx.fillRect(960 - w / 2, y - 44, w, 84); }
  else if (style === "sticker") {
    ctx.translate(960, y); ctx.rotate(-0.012); ctx.translate(-960, -y);
    ctx.fillStyle = "#f6f3ea"; ctx.beginPath(); ctx.roundRect(960 - w / 2, y - 44, w, 84, 14); ctx.fill();
  } else if (style === "bubble") {
    ctx.fillStyle = "#2a2927"; ctx.strokeStyle = "#48463f"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(960 - w / 2, y - 46, w, 88, 36); ctx.fill(); ctx.stroke();
  }
  const ink = style === "disc" ? "#f4dc4a" : style === "sticker" ? "#141414" : C.ink;
  const put = (s, x) => {
    if (style === "disc" || style === "plain") { ctx.lineJoin = "round"; ctx.lineWidth = 9; ctx.strokeStyle = "rgba(0,0,0,0.9)"; ctx.strokeText(s, x, y); }
    ctx.fillText(s, x, y);
  };
  ctx.textAlign = "left";
  if (l.machine) {
    // The one sentence the machine wrote types itself in the interface face.
    const rest = l.text.slice(l.machine.length), n = Math.round(span(t, l.t, l.t + (l.end - l.t) * 0.4) * l.machine.length);
    mono(ctx, 44, false); const wm = ctx.measureText(l.machine).width;
    ctx.font = '52px "Redaction"'; const wr = ctx.measureText(rest).width, xa = 960 - (wm + wr) / 2;
    mono(ctx, 44, false); ctx.fillStyle = SPARK;
    ctx.fillText(l.machine.slice(0, n) + (n < l.machine.length ? "_" : ""), xa, y);
    if (t > l.t + (l.end - l.t) * 0.5) { ctx.font = '52px "Redaction"'; ctx.fillStyle = C.ink; ctx.fillText(rest, xa + wm, y); }
  } else { ctx.fillStyle = ink; put(l.text, x0); }
  ctx.restore();
}

// The clock of the video and, from 2026, the model that is running.
function drawHud(ctx, t) {
  const a = Math.min(span(t, TL.on + 0.4, TL.on + 1.2), 1 - span(t, REVEAL - 0.4, REVEAL + 0.6));
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a * 0.92; ctx.textBaseline = "middle"; ctx.lineJoin = "round";
  mono(ctx, 54); ctx.textAlign = "left"; ctx.lineWidth = 8; ctx.strokeStyle = "rgba(0,0,0,0.85)"; ctx.fillStyle = C.ink;
  const y = String(yearAt(t));
  ctx.strokeText(y, 36, 66); ctx.fillText(y, 36, 66);
  if (t >= SEND && t < S.outro) {
    ctx.globalAlpha = a * span(t, SEND, SEND + 0.6) * (1 - span(t, GLAD, GLAD + 1.5));
    mono(ctx, 40); ctx.textAlign = "right"; ctx.fillStyle = SPARK;
    const m = modelAt(t); ctx.strokeText(m, W - 40, 66); ctx.fillText(m, W - 40, 66);
  }
  ctx.restore();
}

// ---------------------------------------------------------------- frame

function drawFrame(ctx, t) {
  ctx.fillStyle = C.room; ctx.fillRect(0, 0, W, H);
  const [cx, cy, z] = cam(t), glow = glowAt(t), sc = screenAt(t);
  ctx.save();
  ctx.translate(960, 485); ctx.scale(z, z); ctx.translate(-cx, -cy);
  if (glow && sc.open < 1) {
    const g = ctx.createRadialGradient(960, 485, 300, 960, 485, 1500);
    g.addColorStop(0, glow); g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.globalAlpha = 0.24 * powerAt(t) * (1 - sc.open); ctx.fillStyle = g; ctx.fillRect(-2400, -1800, 6720, 4680); ctx.globalAlpha = 1;
  }
  if (sc.open < 1) drawSet(ctx, t, sc);
  drawPicture(ctx, t, sc);
  // in 2010 the remote gives way to a phone
  const phone = smooth(span(t, S.v2a - 0.2, S.v2a + 0.6));
  if (phone < 1) drawRemote(ctx, t, glow, 1 - phone);
  if (phone > 0) drawPhone(ctx, t, glow, phone);
  if (t < S.outro) drawThreads(ctx, t);
  else { ctx.save(); ctx.globalAlpha = 1 - 0.5 * smooth(span(t, S.outro, S.outro + 3)); drawThreads(ctx, t, smooth(span(t, S.outro, S.outro + 3)) > 0.5 ? 1 : 0); ctx.restore(); }
  // The mark belongs to no picture: it is drawn after the picture and outlives it.
  // In space the sun stands where it stood, and at dawn it is the first light on the limb.
  const ma = span(t, S.v1b, S.v1b + 0.9) * (1 - smooth(span(t, SPACE + 1.4, SPACE + 3)) + smooth(span(t, S.outro + 1.6, S.outro + 3.4)));
  if (ma > 0) {
    const ui = burstAt(t);
    ctx.save(); ctx.globalAlpha = Math.min(1, ma);
    if (t >= S.outro) {
      const g = ctx.createRadialGradient(MARK.x, MARK.y, 2, MARK.x, MARK.y, 150);
      g.addColorStop(0, "rgba(255,244,214,0.95)"); g.addColorStop(0.2, "rgba(255,214,150,0.45)"); g.addColorStop(1, "rgba(255,200,120,0)");
      ctx.fillStyle = g; ctx.fillRect(MARK.x - 150, MARK.y - 150, 300, 300);
    }
    ctx.fillStyle = ui > 0.5 ? SPARK : "#ffffff"; ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 34;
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
}

// The ending: the picture goes dark, and the mark, which never blinked, blinks.
// It is a caret, and it types who made this. The operator approved this end
// credit for this song as an exception to the album's rule against end cards.
const CREDITS = ["Lyrics, picture and edit: Claude Fable 5.2 in Claude Code", "Music: Suno v6", "Choices and decisions: Christopher Pollin",
  "Context engineering and agentic engineering."];
const IMAGE_CREDITS = ["Images via Wikimedia Commons: NASA, ESA, CSA, STScI, JPL-Caltech. ESO/E. Slawik and Event Horizon Telescope (CC BY 4.0).",
  "Erik Pitti, Infrogmation of New Orleans, Yutaka Tsutano, zombieite, Oak Ridge National Laboratory (CC BY 2.0). ajay_suresh (CC BY 4.0).",
  "U.S. Navy, U.S. Air Force, White House, Library of Congress, CDC. SpaceX, Leonhard Lenz, Derrick Coetzee, Morn, Zacabeb (CC0).",
  "Ago76, Evan-Amos, Michael Brandtner. Text of the first website: CERN."];
const TYPE0 = REVEAL + 2.9, TYPE_STEP = 1.2, TYPE_LEN = 1.0, LINE_X = 200, LINE_Y = 360, LINE_H = 90;
function drawEnding(ctx, t) {
  const dark = smooth(span(t, REVEAL, REVEAL + 1.5));
  if (dark <= 0) return;
  ctx.save();
  ctx.fillStyle = `rgba(4,4,6,${dark})`; ctx.fillRect(0, 0, W, H);
  // the mark travels from the sunrise to the start of the first line
  const go = smooth(span(t, REVEAL + 0.6, REVEAL + 1.9));
  let cx = lerp(MARK.x, LINE_X, go), cy = lerp(MARK.y, LINE_Y, go);
  const cw = lerp(MARK.s, 26, go), chh = lerp(MARK.s, 54, go);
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
    ctx.fillRect(cx - (go < 1 ? cw / 2 : 0), cy - chh / 2, cw, chh);
  }
  ctx.shadowBlur = 0; ctx.globalAlpha = span(t, REVEAL + 6.4, REVEAL + 7.0); mono(ctx, 19, false); ctx.fillStyle = "#a6a8b0";
  IMAGE_CREDITS.forEach((s, i) => ctx.fillText(s, LINE_X, 850 + i * 28));
  ctx.restore();
}

export function drawScene(ctx, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1; ctx.shadowBlur = 0; ctx.globalCompositeOperation = "source-over";
  drawFrame(ctx, t);
  drawHud(ctx, t);
  drawLyrics(ctx, t);
  drawEnding(ctx, t);
  const out = span(t, SCENE_END - 1.0, SCENE_END - 0.15);
  if (out > 0) { ctx.fillStyle = `rgba(0,0,0,${smooth(out)})`; ctx.fillRect(0, 0, W, H); }
}
