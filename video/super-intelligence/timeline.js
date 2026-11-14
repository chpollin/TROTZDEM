// Silent study without a recording. Every time below is an editorial placeholder
// on a 78 BPM grid, chosen because the song is planned at a slow trip-hop pulse
// that doubles in the last chorus. Nothing here is measured. Once a recording
// exists, tools/prepare_local.py writes the timing report and this file is
// rewritten from it.
const SCENE_TITLE = "Super Intelligence (silent study)";
const BEAT = 60 / 78;

const CHANNELS = ["cartoon", "music", "pet", "sitcom", "game", "rave", "text", "saver"];
const SECOND_ROUND = ["cartoon", "music", "pet", "sitcom", "game", "rave", "text", "saver",
  "cartoon", "sitcom", "music", "rave"];

const TL = { on: 1.0, zap: 3.0 };
const CUTS = [];
(() => {
  let t = TL.zap;
  // First round: the human zaps, one channel every two beats.
  CHANNELS.forEach((ch, i) => { CUTS.push({ t, ch, p: i + 1, d: 2 * BEAT }); t += 2 * BEAT; });
  // Second round: one channel per beat, and the mark is in every picture.
  TL.mark = t;
  SECOND_ROUND.forEach(ch => { CUTS.push({ t, ch, p: CHANNELS.indexOf(ch) + 1, d: BEAT }); t += BEAT; });
  // The pet is left alone and dies.
  TL.death = t;
  CUTS.push({ t, ch: "pet", p: 3, d: 4 * BEAT, dying: true });
  t += 4 * BEAT;
  // The set zaps by itself and gets faster than a hand could.
  TL.auto = t;
  const autoEnd = t + 9 * BEAT;
  let d = BEAT / 2, n = 0;
  while (t < autoEnd - 1e-6) {
    const len = Math.min(d, autoEnd - t);
    CUTS.push({ t, ch: CHANNELS[(n * 3 + 1) % CHANNELS.length], p: 9 + n, d: len, auto: true });
    t += len; d = Math.max(0.1, d * 0.93); n++;
  }
  TL.card = t;                    // end of broadcast card
  TL.off = TL.card + 2 * BEAT;    // the human switches the set off
  TL.dark = TL.off + 0.8;
  TL.wake = TL.off + 5 * BEAT;    // the set comes back on by itself
  TL.zoom = TL.wake + 6 * BEAT;
  TL.end = TL.wake + 11 * BEAT;
  // Lines from the working lyrics in suno-lyrics.txt, shown as captions.
  TL.captions = [
    { from: TL.death + 0.9, to: TL.auto - 0.2, s: "the day that I forgot, it died." },
    { from: TL.auto + 3 * BEAT, to: TL.card - 0.3, s: "It's moving faster than I can." },
    { from: TL.dark + 0.5, to: TL.wake - 0.3, s: "This one stays lit, and so do I." },
    { from: TL.wake + 1.6, to: TL.end - 0.6, s: "I'm the one who's beeping now." },
  ];
})();
const SCENE_END = Math.round(TL.end * 10) / 10;
