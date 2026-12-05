// Sections and line onsets in seconds of source/audio.wav (226.04 s), the official
// MP3 download of the take the operator chose on 2026-11-14.
// Onsets start from the forced alignment in source/timing-report.md (Whisper
// large-v3, English) and are checked against the free transcription and the vocal
// phrase starts. Where the aligner stretched a first word into the preceding pause,
// the phrase start wins: "a plastic egg" 14.68 -> 16.06, "It beeped" 19.56 -> 20.50,
// "I stand and watch" 206.82 -> 207.30 ("stand" at 207.42).
// The aligner failed across the instrumental break and smeared the bridge over
// 139.9-167.4. The four bridge lines are timed from the free transcription and the
// phrase starts (156.50, 160.86, 165.10, 168.54).
// "Hands off the wheel, and I let go." is one written line; "and I let go" is sung
// later (72.99, 137.68, 193.50) and the line stays up until then.
// Not timed, because nothing in the report locates them: the backing "(ha ha)" of
// the first two choruses and the whispered last "ha ha". The mix is loud again from
// 216 s to the end, so the whisper may not be audible. Both stay out of the picture
// until someone has listened.
// The free transcription hears "I typed high" for "I typed ha ha", "They found" for
// "It found" and "Oh, I know I'm glad" for "And oh, I'm glad". The written wording is
// shown; these three are listening items.
// Tempo: 111 BPM on every 16 s window of the instrumental stem except one near the
// end, first beat 0.46 s. The style prompt asked for 78.
export const SCENE_TITLE = "Super Intelligence";

export const TL = {
  bpm: 111,
  on: 0.5,
  sec: { v1a: 11.84, v1b: 29.12, pre1: 44.90, ch1: 52.80, v2a: 81.50, v2b: 99.10, pre2: 107.95,
    ch2: 116.40, brk: 144.50, bridge: 156.50, ch3: 172.60, outro: 199.20 },
  lines: [
    { s: "v1a", t: 11.84, text: "I kept a creature in my hand," },
    { s: "v1a", t: 16.06, text: "a plastic egg, three buttons wide." },
    { s: "v1a", t: 20.50, text: "It beeped. I fed it on demand." },
    { s: "v1a", t: 24.24, e: 28.0, text: "The day that I forgot, it died." },
    { s: "v1b", t: 29.12, text: "Now something reads all that I wrote" },
    { s: "v1b", t: 33.26, text: "in half a night and makes no sound." },
    { s: "v1b", t: 37.54, text: "I called it up. I ask for more," },
    { s: "v1b", t: 41.24, text: "and I'm the one who's beeping now." },
    { s: "pre1", t: 44.90, e: 49.2, text: "I told my friends, I typed “ha ha”." },
    { s: "pre1", t: 50.44, text: "The rest of it I didn't send." },
    { s: "ch1", t: 52.80, text: "Oh, superintelligence," },
    { s: "ch1", t: 55.75, text: "nobody asked me if you could come." },
    { s: "ch1", t: 60.05, text: "I was the crown of all creation," },
    { s: "ch1", t: 64.44, text: "now I'm an ant beneath your thumb." },
    { s: "ch1", t: 68.55, text: "Hands off the wheel, and I let go." },
    { s: "ch1", t: 77.38, e: 80.4, text: "And I let go." },
    { s: "v2a", t: 83.30, text: "An ant is walking on my keys," },
    { s: "v2a", t: 87.58, text: "across the space bar, left to right." },
    { s: "v2a", t: 91.68, text: "She doesn't know what words are for," },
    { s: "v2a", t: 95.40, text: "she drags one crumb into the night." },
    { s: "v2b", t: 99.10, text: "I lift my hand and hold it still," },
    { s: "v2b", t: 101.60, text: "I watch her cross and let her be." },
    { s: "v2b", t: 103.75, text: "And maybe something I can't see" },
    { s: "v2b", t: 105.88, text: "is doing just the same to me." },
    { s: "pre2", t: 107.95, e: 111.4, text: "This one stays lit, and so do I." },
    { s: "pre2", t: 112.30, e: 116.0, text: "My friend writes “go to sleep, ha ha”." },
    { s: "ch2", t: 117.50, text: "Oh, superintelligence," },
    { s: "ch2", t: 120.15, text: "NOBODY ASKED ME if you could come." },
    { s: "ch2", t: 124.70, text: "I WAS THE CROWN of all creation," },
    { s: "ch2", t: 128.90, text: "now I'm an ant beneath your thumb." },
    { s: "ch2", t: 132.85, text: "Hands off the wheel, and I let go." },
    { s: "ch2", t: 141.00, e: 144.3, text: "And I let go." },
    { s: "bridge", t: 156.50, text: "It's faster now than I can think." },
    { s: "bridge", t: 160.20, e: 164.0, text: "It found the thing I couldn't find." },
    { s: "bridge", t: 165.10, text: "It's beautiful. I'll say it once." },
    { s: "bridge", t: 167.80, e: 172.4, text: "It wrote this line. I let it be.", machine: "It wrote this line." },
    { s: "ch3", t: 173.00, text: "Oh, superintelligence," },
    { s: "ch3", t: 176.10, text: "nobody asked me if you could come." },
    { s: "ch3", t: 180.60, text: "I was the crown of all creation," },
    { s: "ch3", t: 184.90, text: "now I'm an ant beneath your thumb." },
    { s: "ch3", t: 189.05, e: 196.2, text: "Hands off the wheel, and I let go." },
    { s: "ch3", t: 197.20, e: 199.1, text: "And oh, I'm glad." },
    { s: "outro", t: 199.25, e: 202.2, text: "A kid is brushing teeth at the sink," },
    { s: "outro", t: 203.05, e: 206.3, text: "on tiptoe, proud, and on their own." },
    { s: "outro", t: 207.30, e: 210.5, text: "I stand and watch and let them be." },
    { s: "outro", t: 211.22, e: 217.0, text: "It's just the morning. It's just home." },
  ],
};
export const SCENE_END = 226.0;

// Keep the untimed backing words in the written lyric, outside the timed caption.
export const PAGE_CUES = TL.lines.map(({ t: start, e, text, s }, index) => ({
  start,
  end: e ?? TL.lines[index + 1]?.t ?? SCENE_END,
  text,
  sourceLines: text === "Hands off the wheel, and I let go." && s !== "ch3"
    ? [text + " (ha ha)"]
    : [text],
}));
