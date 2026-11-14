// Super Intelligence, silent study. Stage: a brand-free television set late at
// night. A hand zaps through invented 1990s channels (cartoon, music channel,
// virtual pet, sitcom, handheld game, rave, teletext, screensaver). From the
// second round on a small white mark sits in every picture at the same place and
// never blinks. Then the set zaps by itself, faster than a hand could, and the
// thumb leaves the remote; the cuts blur into a calm light. The human switches
// the set off, the mark stays lit, and the set comes back on by itself with the
// virtual pet reversed: the creature in the egg is now a small human that beeps.
// All channels are drawn here and quote no existing programme.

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

function cutAt(t) {
  let i = -1;
  for (let k = 0; k < CUTS.length; k++) { if (CUTS[k].t <= t) i = k; else break; }
  return i;
}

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

function cloud(c, x, y, k) {
  c.fillStyle = "#ffffff"; c.strokeStyle = "#141414"; c.lineWidth = 6;
  c.beginPath();
  c.arc(x, y, 38 * k, Math.PI * 0.5, Math.PI * 1.5);
  c.arc(x + 45 * k, y - 26 * k, 44 * k, Math.PI, 0);
  c.arc(x + 100 * k, y, 38 * k, Math.PI * 1.5, Math.PI * 0.5);
  c.closePath(); c.fill(); c.stroke();
}
function blobKid(c, x, y, body, head, lying) {
  c.save(); c.translate(x, y); if (lying) c.rotate(-Math.PI / 2 + 0.15);
  c.lineWidth = 6; c.strokeStyle = "#141414";
  c.fillStyle = body; c.beginPath(); c.roundRect(-36, -20, 72, 110, 22); c.fill(); c.stroke();
  c.fillStyle = head; c.beginPath(); c.arc(0, -62, 46, 0, Math.PI * 2); c.fill(); c.stroke();
  c.fillStyle = "#fff";
  for (const ex of [-17, 17]) { c.beginPath(); c.arc(ex, -70, 12, 0, Math.PI * 2); c.fill(); c.stroke(); }
  c.fillStyle = "#141414";
  for (const ex of [-14, 20]) { c.beginPath(); c.arc(ex, -69, 4, 0, Math.PI * 2); c.fill(); }
  c.restore();
}
function progCartoon(c, t) {
  c.fillStyle = "#5ab9ee"; c.fillRect(0, 0, PW, PH);
  for (let i = 0; i < 4; i++) cloud(c, ((i * 310 + t * 22) % (PW + 300)) - 150, 90 + (i % 2) * 70, 1 + (i % 3) * 0.2);
  c.strokeStyle = "#141414"; c.lineWidth = 6;
  c.fillStyle = "#f08a4b"; c.beginPath(); c.rect(90, 330, 300, 190); c.fill(); c.stroke();
  c.fillStyle = "#b9482f"; c.beginPath(); c.moveTo(70, 330); c.lineTo(240, 250); c.lineTo(410, 330); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = "#fff6c8";
  for (const wx of [120, 210, 300]) { c.beginPath(); c.rect(wx, 370, 54, 60); c.fill(); c.stroke(); }
  c.fillStyle = "#63c26a"; c.beginPath(); c.moveTo(-10, 560); c.quadraticCurveTo(480, 450, 970, 560);
  c.lineTo(970, 730); c.lineTo(-10, 730); c.closePath(); c.fill(); c.stroke();
  blobKid(c, 330, 610, "#f2d23a", "#f6b8a0", true);
  const bob = Math.abs(Math.sin(t * 6)) * 10;
  blobKid(c, 620, 520 - bob, "#57d6b3", "#c9a0ff", false);
  c.lineWidth = 14; c.lineCap = "round"; c.beginPath(); c.moveTo(590, 520 - bob); c.lineTo(470, 560); c.stroke();
  c.lineWidth = 6;
  const k = 1 + Math.abs(Math.sin(t * 6)) * 0.08;
  c.save(); c.translate(770, 330); c.scale(k, k);
  c.fillStyle = "#fff"; c.beginPath(); c.ellipse(0, 0, 150, 78, 0, 0, Math.PI * 2); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-80, 60); c.lineTo(-120, 120); c.lineTo(-40, 72); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = "#141414"; mono(c, 70); c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("HA HA", 0, 4);
  c.restore();
}

function progMusic(c, t) {
  const g = c.createLinearGradient(0, 0, 0, PH);
  g.addColorStop(0, "#1b1560"); g.addColorStop(1, "#6a2aa0");
  c.fillStyle = g; c.fillRect(0, 0, PW, PH);
  for (let i = 0; i < 5; i++) {
    const a = Math.sin(t * 0.7 + i * 1.3) * 0.5, x0 = 160 + i * 160;
    c.fillStyle = `rgba(200,220,255,${0.10 + (i % 2) * 0.05})`;
    c.beginPath(); c.moveTo(x0, 0); c.lineTo(x0 + Math.sin(a) * 700 - 90, PH); c.lineTo(x0 + Math.sin(a) * 700 + 90, PH); c.closePath(); c.fill();
  }
  c.fillStyle = "#07061a";
  c.beginPath(); c.arc(480, 320 + Math.sin(t * 1.6) * 6, 74, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.ellipse(480, 560, 200, 150, 0, Math.PI, 0); c.fill();
  c.fillRect(560, 300, 8, 300); c.beginPath(); c.arc(548, 300, 20, 0, Math.PI * 2); c.fill();
  const r = mulberry32(Math.floor(t * 30) + 91);
  c.fillStyle = "rgba(255,255,255,0.14)";
  for (let i = 0; i < 260; i++) c.fillRect(r() * PW, r() * PH, 2, 2);
  c.fillStyle = "#000"; c.fillRect(0, 0, PW, 84); c.fillRect(0, PH - 84, PW, 84);
  c.textAlign = "left"; c.textBaseline = "alphabetic";
  c.fillStyle = "#fff"; c.shadowColor = "#000"; c.shadowBlur = 6;
  mono(c, 30); c.fillText("SUPER INTELLIGENCE", 60, 540);
  mono(c, 24, false); c.fillText("TROTZDEM", 60, 574); c.fillText("NIGHT ROTATION", 60, 604);
  c.shadowBlur = 0;
  mono(c, 26); c.textAlign = "right"; c.fillText("CH 2 MUSIC", PW - 50, 130);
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

function progSitcom(c, t) {
  c.fillStyle = "#e8c9a0"; c.fillRect(0, 0, PW, 500);
  c.fillStyle = "#9a6b4a"; c.fillRect(0, 500, PW, 220);
  c.fillStyle = "#16204a"; c.fillRect(640, 140, 220, 200);
  c.fillStyle = "#f4f0d0"; c.beginPath(); c.arc(800, 200, 26, 0, Math.PI * 2); c.fill();
  c.strokeStyle = "#6e4a30"; c.lineWidth = 12; c.strokeRect(640, 140, 220, 200);
  c.fillStyle = "#6e4a30"; c.fillRect(140, 250, 10, 250);
  c.fillStyle = "#ffd98a"; c.beginPath(); c.moveTo(100, 250); c.lineTo(190, 250); c.lineTo(170, 180); c.lineTo(120, 180); c.closePath(); c.fill();
  c.fillStyle = "#3f8f6a"; c.beginPath(); c.roundRect(250, 380, 460, 190, 40); c.fill();
  c.fillStyle = "#357a5a"; c.beginPath(); c.roundRect(230, 440, 70, 140, 26); c.fill();
  c.beginPath(); c.roundRect(660, 440, 70, 140, 26); c.fill();
  [[390, "#d05050", "#f1c7a8"], [560, "#4a6ad0", "#b98a6a"]].forEach(([x, body, head], i) => {
    const b = Math.abs(Math.sin(t * 9 + i * 1.7)) * 9;
    c.fillStyle = body; c.beginPath(); c.roundRect(x - 50, 400 - b, 100, 130, 30); c.fill();
    c.fillStyle = head; c.beginPath(); c.arc(x, 350 - b, 44, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#2a1a14"; c.beginPath(); c.arc(x, 364 - b, 18, 0, Math.PI); c.fill();
  });
  const lit = Math.floor(t * 2) % 2 === 0;
  c.fillStyle = "#181818"; c.beginPath(); c.roundRect(350, 40, 260, 86, 12); c.fill();
  c.fillStyle = lit ? "#ffb52a" : "#5a4416"; mono(c, 50); c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("LAUGH", 480, 86);
  c.fillStyle = "rgba(0,0,0,0.78)"; c.fillRect(250, 630, 460, 54);
  c.fillStyle = "#fff"; mono(c, 28, false); c.fillText("[audience] ha ha ha", 480, 658);
}

const RUNNER = [".####...", ".####...", "..##....", ".#####..", "#.##..#.", "..##....", ".#..#...", "#....#.."];
function progGame(c, t) {
  const P = ["#0f380f", "#306230", "#8bac0f", "#9bbc0f"];
  c.fillStyle = P[3]; c.fillRect(0, 0, PW, PH);
  c.fillStyle = P[2];
  for (let i = 0; i < 4; i++) { const x = ((i * 330 - t * 40) % 1320 + 1320) % 1320 - 180; c.beginPath(); c.arc(x, 560, 170, Math.PI, 0); c.fill(); }
  const off = (t * 170) % 60;
  for (let i = -1; i < 18; i++) {
    c.fillStyle = P[1]; c.fillRect(i * 60 - off, 560, 60, 160);
    c.fillStyle = P[0]; c.fillRect(i * 60 - off, 560, 60, 10); c.fillRect(i * 60 - off, 560, 6, 160);
  }
  for (let i = 0; i < 3; i++) {
    const x = ((i * 420 - t * 170) % 1260 + 1260) % 1260 - 120;
    c.fillStyle = P[0]; c.fillRect(x, 500, 60, 60); c.fillStyle = P[2]; c.fillRect(x + 12, 512, 36, 36);
  }
  sprite(c, RUNNER, 250, 480 - Math.abs(Math.sin(t * 4.2)) * 130, 10, P[0]);
  c.fillStyle = P[0]; mono(c, 40); c.textAlign = "left"; c.textBaseline = "top";
  c.fillText("SCORE " + String(Math.floor(t * 37)).padStart(6, "0"), 40, 36);
}

// No strobe: the light moves smoothly, so the channel adds no flashing of its own.
function progRave(c, t) {
  c.fillStyle = "#06040c"; c.fillRect(0, 0, PW, PH);
  for (let i = 0; i < 10; i++) {
    const r = (t * 140 + i * 70) % 700;
    c.strokeStyle = `hsla(${(i * 40 + t * 60) % 360},90%,60%,${1 - r / 700})`; c.lineWidth = 12;
    c.beginPath(); c.arc(480, 330, r, 0, Math.PI * 2); c.stroke();
  }
  c.strokeStyle = "rgba(90,255,140,0.55)"; c.lineWidth = 4;
  for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(480, 0); c.lineTo(480 + Math.sin(t * 1.3 + i) * 520, PH); c.stroke(); }
  const g = c.createLinearGradient(0, 480, 0, PH);
  g.addColorStop(0, "rgba(208,48,192,0)"); g.addColorStop(1, "rgba(208,48,192,0.7)");
  c.fillStyle = g; c.fillRect(0, 480, PW, 240);
  c.fillStyle = "#06040c"; c.strokeStyle = "#06040c"; c.lineWidth = 16; c.lineCap = "round";
  for (let i = 0; i < 9; i++) {
    const x = 60 + i * 105, y = 610 - Math.abs(Math.sin(t * Math.PI / BEAT + i * 0.9)) * 22;
    c.beginPath(); c.arc(x, y - 70, 30, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.roundRect(x - 34, y - 44, 68, 200, 22); c.fill();
    c.beginPath(); c.moveTo(x - 26, y - 30); c.lineTo(x - 52, y - 130); c.moveTo(x + 26, y - 30); c.lineTo(x + 52, y - 130); c.stroke();
  }
}

function progText(c, t) {
  c.fillStyle = "#000"; c.fillRect(0, 0, PW, PH);
  c.translate(0, 64);   // keeps the page header clear of the channel number
  mono(c, 34); c.textBaseline = "top"; c.textAlign = "left";
  const sec = String(Math.floor(t) % 60).padStart(2, "0");
  c.fillStyle = "#1030d0"; c.fillRect(40, 40, 880, 50);
  c.fillStyle = "#fff"; c.fillText("P100", 52, 44);
  c.fillStyle = "#ffe14a"; c.fillText("NIGHTTEXT", 190, 44);
  c.fillStyle = "#fff"; c.textAlign = "right"; c.fillText("23:57:" + sec, 908, 44); c.textAlign = "left";
  c.fillStyle = "#ffe14a"; mono(c, 60); c.fillText("HEADLINES", 40, 124);
  mono(c, 34);
  const rows = [["#40e0e0", "COMPUTER BEATS CHESS CHAMPION", "112"], ["#fff", "WEATHER  CLEAR NIGHT", "150"],
    ["#fff", "TV TONIGHT", "300"], ["#50e060", "END OF BROADCAST 01:30", "301"], ["#fff", "INDEX", "199"]];
  rows.forEach(([col, s, p], i) => {
    c.fillStyle = col; c.fillText(s, 40, 224 + i * 58);
    c.textAlign = "right"; c.fillText(p, 908, 224 + i * 58); c.textAlign = "left";
  });
  [["#e03030", "News"], ["#30c040", "Sport"], ["#e0d030", "TV"], ["#30c0d0", "Index"]].forEach(([col, s], i) => {
    c.fillStyle = col; c.fillRect(40 + i * 222, 560, 210, 50);
    c.fillStyle = "#000"; c.fillText(s, 52 + i * 222, 564);
  });
  c.translate(0, -64);
}

const STARS = (() => { const r = mulberry32(64), out = []; for (let i = 0; i < 170; i++) out.push({ a: r() * 6.283, z: r() }); return out; })();
function progSaver(c, t) {
  c.fillStyle = "#000"; c.fillRect(0, 0, PW, PH);
  c.fillStyle = "#fff";
  for (const s of STARS) {
    const z = (s.z + t * 0.35) % 1, r = z * z * 640, k = 1 + z * 5;
    c.fillRect(480 + Math.cos(s.a) * r, 360 + Math.sin(s.a) * r, k, k);
  }
  const bw = 250, bh = 74, x = tri(t * 130, PW - bw), y = tri(t * 95, PH - bh);
  const hits = Math.floor(t * 130 / (PW - bw)) + Math.floor(t * 95 / (PH - bh));
  c.strokeStyle = c.fillStyle = `hsl(${hits * 67 % 360},85%,62%)`; c.lineWidth = 5;
  c.strokeRect(x, y, bw, bh);
  mono(c, 36); c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("TROTZDEM", x + bw / 2, y + bh / 2 + 2);
}

function progCard(c) {
  const bars = ["#e8e8e8", "#e0d030", "#30c0d0", "#30c040", "#c030c0", "#d03030", "#3040d0", "#101010"];
  bars.forEach((col, i) => { c.fillStyle = col; c.fillRect(i * 120, 0, 120, 520); });
  for (let i = 0; i < 8; i++) { const v = Math.round(i * 255 / 7); c.fillStyle = `rgb(${v},${v},${v})`; c.fillRect(i * 120, 520, 120, 200); }
  c.strokeStyle = "#fff"; c.lineWidth = 6; c.beginPath(); c.arc(480, 360, 250, 0, Math.PI * 2); c.stroke();
  c.fillStyle = "#000"; c.fillRect(190, 318, 580, 84);
  c.fillStyle = "#fff"; mono(c, 44); c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("END OF BROADCAST", 480, 362);
}

function drawChannel(c, cut, t) {
  const lt = t - cut.t;
  if (cut.ch === "cartoon") progCartoon(c, t);
  else if (cut.ch === "music") progMusic(c, t);
  else if (cut.ch === "sitcom") progSitcom(c, t);
  else if (cut.ch === "game") progGame(c, t);
  else if (cut.ch === "rave") progRave(c, t);
  else if (cut.ch === "text") progText(c, t);
  else if (cut.ch === "saver") progSaver(c, t);
  else if (cut.dying) progPet(c, t, "dying", Math.max(0, 2 - Math.floor(lt / 0.55)), lt);
  else progPet(c, t, "alive", cut.t < TL.mark ? 4 : cut.auto ? 0 : 2, lt);
}

// ---------------------------------------------------------------- the set

// Picture geometry while the tube warms up or collapses: [width, height, alpha].
function tube(t) {
  if (t < TL.on) return null;
  if (t < TL.off) return [1, outCubic(span(t, TL.on, TL.on + 0.5)), 1];
  if (t < TL.dark) {
    return [lerp(1, 0.004, smooth(span(t, TL.off + 0.35, TL.off + 0.6))),
      lerp(1, 0.006, smooth(span(t, TL.off, TL.off + 0.35))), 1 - span(t, TL.off + 0.6, TL.dark)];
  }
  if (t < TL.wake) return null;
  return [1, outCubic(span(t, TL.wake, TL.wake + 0.5)), 1];
}

function glowAt(t) {
  if (!tube(t)) return null;
  if (t < TL.zap) return GLOW.snow;
  if (t >= TL.wake) return GLOW.pet;
  if (t >= TL.card) return GLOW.card;
  return GLOW[CUTS[cutAt(t)].ch];
}

function drawPicture(ctx, t) {
  const geo = tube(t);
  ctx.save();
  ctx.beginPath(); ctx.roundRect(SCR.x, SCR.y, SCR.w, SCR.h, 42); ctx.clip();
  ctx.fillStyle = "#020203"; ctx.fillRect(SCR.x, SCR.y, SCR.w, SCR.h);
  if (geo) {
    const [gw, gh, ga] = geo, cx = SCR.x + SCR.w / 2, cy = SCR.y + SCR.h / 2;
    ctx.save();
    ctx.beginPath(); ctx.rect(cx - SCR.w * gw / 2, cy - SCR.h * gh / 2, SCR.w * gw, SCR.h * gh); ctx.clip();
    ctx.globalAlpha = ga;
    ctx.translate(SCR.x, SCR.y); ctx.scale(SCR.w / PW, SCR.h / PH);
    if (t < TL.zap) snow(ctx, t);
    else if (t >= TL.wake) progPet(ctx, t, "human", 0, t - TL.wake);
    else if (t >= TL.card) progCard(ctx);
    else {
      const cut = CUTS[cutAt(t)], lt = t - cut.t;
      drawChannel(ctx, cut, t);
      // a hand-made cut tears for two frames
      if (!cut.auto && lt < 0.066) { ctx.globalAlpha = 0.8; snow(ctx, t); ctx.globalAlpha = 1; }
      if (cut.auto) {
        // Cuts above three per second would flash across the whole picture, so the
        // faster the set zaps, the more the channels dissolve into one calm light.
        const a = smooth(span(1 / cut.d, 2.2, 5)) * 0.86;
        const g = ctx.createLinearGradient(0, 0, PW, PH);
        g.addColorStop(0, `hsl(${(250 + t * 14) % 360},45%,62%)`);
        g.addColorStop(1, `hsl(${(310 + t * 14) % 360},50%,70%)`);
        ctx.globalAlpha = a; ctx.fillStyle = g; ctx.fillRect(0, 0, PW, PH); ctx.globalAlpha = 1;
      }
      ctx.textBaseline = "alphabetic"; ctx.textAlign = "right"; mono(ctx, 44);
      ctx.lineWidth = 8; ctx.strokeStyle = "#000"; ctx.fillStyle = C.osd;
      const label = cut.auto ? "AUTO P" + String(cut.p).padStart(3, "0") : (lt < 1.1 ? "P " + String(cut.p).padStart(2, "0") : "");
      if (label) { ctx.strokeText(label, PW - 46, 84); ctx.fillText(label, PW - 46, 84); }
    }
    ctx.restore();
    ctx.fillStyle = "rgba(0,0,0,0.2)";
    for (let y = SCR.y; y < SCR.y + SCR.h; y += 4) ctx.fillRect(SCR.x, y, SCR.w, 1.5);
  }
  const v = ctx.createRadialGradient(SCR.x + SCR.w / 2, SCR.y + SCR.h / 2, SCR.h * 0.45, SCR.x + SCR.w / 2, SCR.y + SCR.h / 2, SCR.w * 0.72);
  v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,0.55)");
  ctx.fillStyle = v; ctx.fillRect(SCR.x, SCR.y, SCR.w, SCR.h);
  ctx.restore();
}

function drawCaption(ctx, t) {
  for (const cap of TL.captions) {
    const a = Math.min(span(t, cap.from, cap.from + 0.3), 1 - span(t, cap.to - 0.3, cap.to));
    if (a <= 0) continue;
    ctx.save(); ctx.globalAlpha = a;
    ctx.font = '52px "Redaction"'; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    const w = ctx.measureText(cap.s).width + 64, y = SCR.y + SCR.h - 86;
    ctx.fillStyle = "rgba(0,0,0,0.72)"; ctx.fillRect(960 - w / 2, y - 42, w, 84);
    ctx.fillStyle = C.ink; ctx.fillText(cap.s, 960, y + 2);
    ctx.restore();
  }
}

// The thumb rests on the remote while the human zaps, leaves when the set takes
// over, comes back once to switch it off, and is gone at the end.
function thumbAway(t) {
  if (t < TL.auto) return 0;
  if (t < TL.off - 0.7) return smooth(span(t, TL.auto, TL.auto + 2));
  if (t < TL.off + 0.4) return 1 - smooth(span(t, TL.off - 0.7, TL.off - 0.1));
  return smooth(span(t, TL.off + 0.4, TL.off + 2.2));
}
function pressAt(t) {
  if (t >= TL.off && t < TL.off + 0.14) return 1;
  if (t < TL.zap || t >= TL.auto) return 0;
  const cut = CUTS[cutAt(t)];
  return cut && t - cut.t < 0.14 ? 1 : 0;
}
function drawRemote(ctx, t) {
  const press = pressAt(t), away = thumbAway(t);
  ctx.save(); ctx.translate(1730, 860); ctx.rotate(-0.2);
  ctx.fillStyle = "#1c1c21"; ctx.strokeStyle = C.edge; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(-110, -250, 220, 520, 34); ctx.fill(); ctx.stroke();
  ctx.fillStyle = press ? "#ff3030" : "#3a0d0d";
  if (press) { ctx.shadowColor = "#ff3030"; ctx.shadowBlur = 30; }
  ctx.beginPath(); ctx.arc(0, -214, 11, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0;
  ctx.fillStyle = "#33343c";
  for (let r = 0; r < 4; r++) for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(-60 + k * 60, -150 + r * 54, 17, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = "#4a4b55"; ctx.beginPath(); ctx.roundRect(-62, 80, 124, 60, 22); ctx.fill();
  ctx.translate(away * 330, away * 300 + press * 9);
  ctx.globalAlpha = 1 - away;
  ctx.fillStyle = "#3a3134"; ctx.beginPath(); ctx.ellipse(40, 190, 62, 150, -0.35, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#4a3f42"; ctx.beginPath(); ctx.ellipse(8, 96, 34, 26, -0.35, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawScene(ctx, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1; ctx.shadowBlur = 0;
  ctx.fillStyle = C.room; ctx.fillRect(0, 0, W, H);
  const z = lerp(1, 0.46, smooth(span(t, TL.zoom, TL.end - 0.4)));
  ctx.translate(960, 485); ctx.scale(z, z); ctx.translate(-960, -485);

  const glow = glowAt(t);
  if (glow) {
    const g = ctx.createRadialGradient(960, 485, 300, 960, 485, 1500);
    g.addColorStop(0, glow); g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.globalAlpha = 0.22 * tube(t)[2]; ctx.fillStyle = g; ctx.fillRect(-1200, -900, 4320, 2880); ctx.globalAlpha = 1;
  }
  ctx.fillStyle = C.set; ctx.strokeStyle = C.edge; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(SCR.x - 52, SCR.y - 40, SCR.w + 104, SCR.h + 110, 44); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#101013"; ctx.fillRect(SCR.x + 60, SCR.y + SCR.h + 70, 150, 26); ctx.fillRect(SCR.x + SCR.w - 210, SCR.y + SCR.h + 70, 150, 26);
  ctx.fillStyle = tube(t) ? "#39ff6a" : "#1d3a24"; ctx.beginPath(); ctx.arc(SCR.x + SCR.w - 20, SCR.y + SCR.h + 36, 7, 0, Math.PI * 2); ctx.fill();

  drawPicture(ctx, t);

  // The mark belongs to no channel: it is drawn after the picture and outlives it.
  const ma = span(t, TL.mark, TL.mark + 0.9);
  if (ma > 0) {
    ctx.save(); ctx.globalAlpha = ma; ctx.fillStyle = "#ffffff"; ctx.shadowColor = "#ffffff"; ctx.shadowBlur = 34;
    ctx.fillRect(MARK.x - MARK.s / 2, MARK.y - MARK.s / 2, MARK.s, MARK.s);
    ctx.restore();
  }
  drawCaption(ctx, t);
  drawRemote(ctx, t);
}
