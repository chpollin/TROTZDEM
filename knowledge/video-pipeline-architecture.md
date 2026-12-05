---
title: Video Pipeline Architecture
project:
  name: TROTZDEM
  repository: https://github.com/chpollin/TROTZDEM
method:
  name: Promptotyping
  url: https://dhcraft.org/Promptotyping/
status: draft
created: 2026-10-02
updated: 2026-12-05
language: en
authors: [Christopher Pollin]
generated-with: Claude Code (Claude Opus 5.5), Codex
related: [INDEX.md, project.md]
---

# Video Pipeline Architecture

A JavaScript scene paints every frame of each video as a function of time. The original scenes draw their graphics in code. Jagged Alien Intelligences adds generated image layers and Super Intelligence adds photographs with recorded provenance. Python prepares the material and drives headless Chromium. ffmpeg combines the browser frames with audio. [Video commands](../video/README.md) document the local pipeline.

## Data flow

```
Suno playlist API ──► source/audio.wav, lyrics.txt, meta.json, cover.jpeg
        │
        ▼
vocal separation (BS-RoFormer) ──► vocals.wav, instrumental.wav
        │
        ├─► lyric alignment + free transcription (Whisper large-v3 via stable-ts)
        ├─► vocal phrase starts, tempo windows
        └─► analyze.py ──► analysis.js (loudness, onset strength, onsets, vocal loudness)
        │
        ▼
source/timing-report.md ──► timeline.js (sections and line onsets, written by the agent)
        │
        ▼
scene.js  drawScene(ctx, t)   ◄── fonts (Redaction, Space Mono)
        │
        ▼
player.html?song=<slug>&render=1 in headless Chromium (Playwright)
        │  renderFrame(t) → PNG
        ▼
ffmpeg libx264, parallel segments ──► concat ──► mux with audio ──► out/<slug>.mp4
        │
        ▼
build_album.py ──► web encode, poster frame, album.json ──► GitHub release + Pages
```

## Source material

`tools/prepare.py` reads the playlist through Suno's studio API, which answers only with a browser user agent. Audio comes from the public clip video on Suno's CDN, because MP3 and WAV downloads require a logged-in session. Title, Suno style prompt, lyrics and cover are stored in `<slug>/source/`, which is not versioned. For a song outside the playlist, `tools/prepare_local.py <slug>` starts from `<slug>/source/audio.wav` and an optional `lyrics.txt` and runs the same preparation.

The rights situation of the Suno audio is described in [project.md](project.md).

## Preparation

1. Vocal separation with audio-separator and the BS-RoFormer checkpoint `model_bs_roformer_ep_317_sdr_12.9755.ckpt` on the GPU, producing a vocal and an instrumental stem.
2. Forced alignment of the written lyrics against the vocal stem with stable-ts and Whisper large-v3, language German, one segment per sung line.
3. A free transcription of the same stem with word timestamps, which shows what is actually sung where Suno deviated from the written lyrics.
4. Vocal phrase starts from the loudness of the vocal stem.
5. Tempo windows fitted on the onset strength of the instrumental stem, seeded with the BPM from the Suno prompt where it names one.
6. `tools/analyze.py` writes `analysis.js` with loudness and onset strength at 50 frames per second, onset times in seconds and the loudness of the vocal stem.

All results go into `source/timing-report.md`. The aligner tends to stretch the first word of a line backwards into the preceding pause. Line onsets are therefore checked against the free transcription and the phrase starts, and where they disagree the phrase start wins.

## Timeline and scene

`timeline.js` defines `TL` (section boundaries and line onsets), `SCENE_END` and `SCENE_TITLE`. The agent writes it by hand from the timing report, so every onset is a value checked against the report.

`scene.js` exports `drawScene(ctx, t)` on a 1920×1080 canvas. The function is pure, the image depends only on `t`, the timeline and the analysis data. Randomness comes from seeded generators (mulberry32), so a frame renders identically on every run and in every parallel worker. This property is what allows frames to be rendered out of order and in parallel segments.

The original scenes stage each song in a drawn interface such as a browser window, an editor or a chart. The project keeps its album-specific typography and interface decisions. The [Super Intelligence production record](super-intelligence-production.md#treatment) documents the authorised exception. Fonts are vendored under the SIL Open Font License. Each entry's accent in `songs.json` is reused by the album page.

Songs mix German and English. The alignment runs in German by default, so English lines are checked in short windows with Whisper set to English. Spoken lines and whispered thinking tokens are timed from the vocal loudness where Whisper fails. An offscreen canvas that draws text, such as a tile repeated across the frame, is built on first use and cached, because `scene.js` loads before the player has resolved the fonts and an early tile would carry a fallback font.

## Player and rendering

`player.html?song=<slug>` loads the song's `analysis.js`, `timeline.js` and `scene.js` and plays the scene live with audio for preview. With `&render=1` it waits for the fonts and exposes `window.renderFrame(t)`, which draws the frame and returns it as a PNG data URL, and `window.sceneReady` or `window.sceneError`.

`tools/render.py` opens this page in headless Chromium through Playwright, splits the song into frame ranges and renders them in a process pool. Each worker pipes its PNGs into ffmpeg (libx264, CRF 16, 30 fps). The segments are concatenated without re-encoding and muxed with the audio into `out/<slug>.mp4`. A page error at any frame aborts the render. `--still` renders single frames for review.

## Publishing

`tools/build_album.py` collects every song with a rendered video into `video/album.json` with title, duration, poster, accent, Suno prompt, display lyrics, the paragraph from `<slug>/making.txt` and an optional context note (`note` in `songs.json`). By default it points the page at the release `videos` and encodes a smaller web version (CRF 28, AAC 192 kbit/s, faststart) into `web/`, which is uploaded to the GitHub release `videos` with `gh release upload`. Interrupted encodes and renders are written to `*.part` files and only replace the target on success. `--local` points the page at the local renders for a preview and is never committed. It also writes a small thumbnail per song into `posters/thumbs/` for the track list, and an optional `title` in `songs.json` replaces the title from Suno. The videos are too large for the repository, and release assets answer byte-range requests, so the browser can seek.

The static album at https://chpollin.github.io/TROTZDEM/ plays rendered release MP4s, links to the scenes on GitHub and addresses songs by `#<slug>`. The Pages workflow assembles the reader-facing HTML, player assets, generated data and public skill. It excludes project knowledge, production inputs and the local scene player. Its filter applies when the repository's Pages source is GitHub Actions.

For tracks with a maintained page cue export, `build_album.py` combines the existing loudness envelope with caption intervals from `PAGE_CUES`. The captions track uses that wording and interval. The corresponding author lines remain visible and seek to the common onset when several lines share a caption. Tracks without this contract keep their legacy alignment. The `--refresh-cues` route updates the opted-in entries using the existing album data and leaves the release encodes and unrelated track files alone.

## Agentic workflow

One build agent per song receives a brief with the timing report, the song's lyrics and prompt, the existing scenes as reference, the resource limits and the delivery items (`scene.js`, `timeline.js`, `making.txt`, a poster time and an accent colour). The agent renders stills at chosen moments, inspects them as contact sheets, revises the scene and renders the full video at the end. A second agent reviewed selected drafts against the lyrics and the timing. The main session checks each delivery against the real file state, publishes it and starts the next song.

Rendering runs locally even though the models work in the cloud, and each render worker starts a browser and an ffmpeg process. When about eight agents rendered at once, the workstation's memory filled and it nearly froze. Since then every agent renders with at most two workers, stills in small batches and contact sheets at 320 px per tile, and starts a full render only when no other ffmpeg process is running. Several agents may write code and render stills side by side under these limits.

Whisper hallucinates on sung passages ("Thanks for watching!" where nothing is said) and fails on dialect. Lyrics appear in a video only when they are reliable, from the written lyrics or from the operator. The skill `skill/code-musikvideo/SKILL.md` condenses this workflow for other people.

## Transfer to other video projects

The transferable method binds a recoverable source to an evidenced timeline, a deterministic frame function and inspected exports. Music uses measured audio anchors, a silent explainer uses readable editorial durations, and advertising binds its claims and design to an accepted offer and brand. The executable procedure is published as [code-musikvideo](../skill/code-musikvideo/SKILL.md), with conditional [format guidance](../skill/code-musikvideo/references/video-formats.md), [visual direction](../skill/code-musikvideo/references/visual-direction.md), [hybrid asset preparation](../skill/code-musikvideo/references/hybrid-assets.md) and [timing/text guidance](../skill/code-musikvideo/references/timing-and-text.md). Album-specific interface staging, typography and the exclusion of real brands apply to TROTZDEM itself.

Timing evidence distinguishes measured onsets, word readings, metrical anchors and editorial decisions. Changing the audio take or cut requires renewed timing checks. Retiming data and copy belong in the timeline. Inputs and their provenance need recoverable storage even when excluded from Git, while generated measurements and exports have a regeneration path. A remote is independent of local knowledge maintenance and does not by itself establish a backup of ignored source material.

Technical checks cover executable prerequisites, script syntax, image and font readiness, frame-order independence, stream durations and inspected delivery crops. Repeat a frame after another time and in a fresh browser context. A deterministic frame test can fail even when the player loads without errors. Editorial acceptance, source-reading judgement, rights clearance and publication remain separate gates. Observed checks and limits are recorded in [video-method-verification.md](video-method-verification.md).

The vault's `.claude/skills/code-musikvideo/` is the maintenance and rollout source. This repository mirrors the complete skill folder for public reuse. Use the vault's existing skill sync and check the copies by content. Automatic selection in a fresh agent session is a separate observation.

## Environment

Preparation runs in a separate venv `video/.venv` with CUDA torch, pinned to 2.8 because later torchaudio releases route audio I/O through TorchCodec, which breaks the separation tools on Windows. Installing stable-ts replaces CUDA torch with a CPU build, so torch is reinstalled with `--force-reinstall --no-deps` afterwards. Rendering needs Python with Playwright and Chromium plus ffmpeg on the path. `tools/serve.py` serves `video/` locally with byte ranges, which seeking in a local video requires.

### Hybrid production and module scenes

Jagged Alien Intelligences extends the earlier code-only workflow with supplied or generated source image layers. Image material and exact code typography have separate roles. Its renderer uses explicit --module mode and one shared loopback server, awaiting decoded assets and fonts before exposing renderFrame. Existing classic scenes retain their loading path. The rupture image is prepared as an immutable raster source after a first-use pixel mismatch was reproduced and resolved. Its actual browser regression lives beside the scene. See [the production record](jagged-alien-intelligences-production.md).

The same cue export supports the two module timelines and the classic Promptotyping timeline. See [the dated verification](video-method-verification.md) for what was exercised and the remaining listening checks.
