---
title: Index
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
---

# Index

TROTZDEM is an experiment with generative AI, with Suno songs and code-rendered videos at https://chpollin.github.io/TROTZDEM/. The [skill folder](../skill/code-musikvideo/) includes the procedure and its references. The action layer is [CLAUDE.md](../CLAUDE.md).

## Documents

- [project.md](project.md) describes what the project is, how it is framed as an experiment, what the page labels as AI-generated, the rules on context notes and warnings, and the rights situation.
- [video-pipeline-architecture.md](video-pipeline-architecture.md) describes how the videos are produced, from the Suno source through vocal separation, lyric alignment and audio analysis to the canvas scenes, the frame renderer, the album page and the agentic build workflow.
- [songwriting-guidelines.md](songwriting-guidelines.md) describes how new songs are written so that they sound like the album and hold up factually, from language and lyric features to the Suno prompt and the sources field.
- [journal.md](journal.md) opens with the items waiting for a decision or for integration and records what changed and what was decided per session.
- [video-method-verification.md](video-method-verification.md) records the reusable skill's transfer and hybrid-revision checks, observed rendering results and open verification limits.

- [jagged-alien-intelligences-production.md](jagged-alien-intelligences-production.md) carries the selected recording, hybrid video treatment, local build and listening-review limits.
- [promptotyping-production.md](promptotyping-production.md) records the scene built from the song's own lyrics, the revised treatment and open listening checks.

- [super-intelligence-production.md](super-intelligence-production.md) records the selected recording, photographic treatment, corrections to the bridge timing and the published cut.

## Terms

Scene

The JavaScript program `video/<slug>/scene.js` that draws one video as `drawScene(ctx, t)`.

Timing report

`video/<slug>/source/timing-report.md`, the generated comparison of aligned lyrics, free transcription, vocal phrase starts, tempo and loudness from which the timeline is written.

Build agent

The coding agent that writes, reviews and renders the scene of one song.

Sources

The `sources` field of a song in `video/songs.json`, a list of works read in full that the song draws on, shown under the video on the album page.
