---
name: code-musikvideo
description: Produces and revises code-rendered videos for four purposes, music, promotion, explanation and narrated tutorials with real screens, including hybrid animation with supplied or generated image layers. Use for Musikvideo aus Code, Erklärvideo aus Code, Werbevideo aus Code, Lernvideo, Anleitungsvideo, Code-gerenderte Videos, and retiming existing canvas videos. Covers content-led visual direction, evidenced timing and inspected exports; standalone image generation and song composition are separate tasks.
---

Produces or revises a video from a chosen source, a maintained timeline and a deterministic scene, with an inspected preview or export.

The purpose decides what leads the film and which production route it takes.

| Purpose | What leads | Route |
|---|---|---|
| Music | the recording and one image idea that changes with it | drawn scene |
| Promotion | one promise from the accepted offer, shown on a case | drawn scene, real screens where they prove the promise |
| Explanation | one question about a real object | drawn scene over the source image, or real screens with speech |
| Tutorial | the steps a viewer performs, in short chapters | real screens with speech |

A drawn scene is rendered by `drawScene(ctx, t)` in a browser. In the route with real screens a script moves a camera over captured stills, and the spoken words set the picture times. A new film uses the maintained tools of its route. A finished film keeps the tools it was rendered with, because changing them would alter a result that was already inspected.

## Reads

- The target project's action layer, knowledge entrypoint, source and licence records, accepted design decisions and open review notes. Resolve them from the actual target root, never from the installed skill's parent directory.
- In the Human User's vault, where reachable, `Projects/Eigenforschung/Code-gerenderte Videos/Project Overview Code-gerenderte Videos.md` for cross-project decisions, including source purchases and workstation constraints. Record the scope of any current commissioned exception.
- If an implementation example is needed, use TROTZDEM's [pipeline architecture](https://github.com/chpollin/TROTZDEM/blob/main/knowledge/video-pipeline-architecture.md) and [video commands](https://github.com/chpollin/TROTZDEM/blob/main/video/README.md). Prefer an existing checkout. The skill folder contains instructions and cases.

If a binding rule or required source is unreadable, hold the dependent change and continue independent inspection. Check instructions, tools, authenticated services and authorisation separately.

## Procedure

1. Establish the purpose, audience, delivery and prior decisions. For a new film, give the Human User half a page that names the purpose, the viewer, the one question or promise, the real case and the source of the sound, and wait for the answer. For a new treatment, read [Video formats](references/video-formats.md) and [Visual direction](references/visual-direction.md). Define the decisive visible change before extending a scene across the recording. For a bounded revision, preserve the accepted treatment and inspect the affected passage and consumers. For a review, sample the existing result and report the evidence and limits.
2. Read [Hybrid assets](references/hybrid-assets.md) when supplying or generating raster layers. Record provenance and permission for source materials and preserve recoverable originals. Confirm generation capability before committing to a new asset. A local project still needs a backup.
3. Use the actual recording and approved cut. Read [Timing and text](references/timing-and-text.md) for audio, captions or companion cues. Maintain text, onsets, editorial events and duration outside the drawing code. Derive commissioned consumers from that timing and verify their use of corrections.
4. For commissioned execution, read the target player or preparation and rendering commands before running them. Start the required runtime, including its browser and encoder for rendering. Use the existing environment and pins. Start audio preparation only when needed. Surface missing dependencies before dependent work.
5. In a drawn scene, draw each frame as `drawScene(ctx, t)`, with seeded randomness, independent of wall-clock time and earlier frames. Use the target player's local asset and font loading path. Required inputs fail visibly. For a new or materially revised treatment, make a probe of 15 to 20 seconds of the decisive action with the real sound, meaning the selected recording or the chosen voice. Inspect motion and readability in the intended delivery size, show the probe to the Human User, and expand the film after the probe is accepted. Without the real sound, label the probe provisional. For a timing revision, probe the changed passage and its boundaries.
6. Before a full export, check decoded-pixel repeatability. On the Human User's workstation use at most two workers, small still batches and no concurrent heavy render or audio preparation. Resolve an unknown process view before starting a heavy job. Keep the last good output through atomic replacement or a new name. Encode a delivery copy separately.
7. Record durable decisions, actual checks and open questions in the project's source records. With commissioned site integration, use its builder and check the actual player, earlier entries and attribution.

## Boundaries

- Maintain the published skill name and edit the vault source at `.claude/skills/code-musikvideo/`. Deploy local copies through the vault rollout and mirror the complete folder to `skill/code-musikvideo/` in TROTZDEM.
- Project rules override examples. TROTZDEM's interface staging, colours and exclusion of real brands belong to that album. Other projects may retain authorised brands, text-free treatments and different visual language.
- Illustrative or generated material is not evidence of a client outcome, scientific result or historical reading. Preserve those distinctions in claims and provenance.
- Read current provider and asset terms when rights clearance is commissioned. Code licensing alone does not establish rights to voices, weights, music or depicted material.
- Publishing, sending, remote creation, paid downloads and sharing changes need the corresponding authorisation. Preserve existing authorisation and act within its scope.

## Verification

Use only options confirmed by the target renderer's help. Check the source, scene and stream durations within frame and codec rounding, then decode the export. Inspect the selected samples against the preview, including meaningful transitions, dense text, opening and ending, delivery crops, safe areas and large-area flashes. Keep large-area flashing at or below three flashes per second. Example export checks:

```text
ffprobe -v error -show_entries stream=codec_type,duration,width,height,r_frame_rate -show_entries format=duration -of json <export.mp4>
ffmpeg -v error -i <export.mp4> -f null -
```

Listen against the picture around difficult entries and transitions. If listening is unavailable, identify the unchecked passages. A probe or ASR result does not establish perceptual sync.

Compare ready-player PNG exports at t, another time, and t again, decoding pixels outside the browser. Compare t in a fresh context too. Include the first use of an image, altered object states and transitions between them. Investigate mismatches before accepting parallel rendering; the hybrid reference covers scaled-image cache behaviour. Inspect requested crops separately. Missing tools leave concrete checks unperformed.

For a central metaphor, try a brief comprehension review when useful. Give the viewer the clip and ask what changed or who gained control, before explaining the intended reading. Record an actual response separately from an agent's interpretation. An agent can inspect visual evidence but cannot establish audience comprehension by declaring it obvious.

[Saved cases](evals/cases.json) include transfer requests and observed failure modes. They are test inputs and expectations, not completed runs. Replay relevant cases against old and revised procedures when claiming improvement. Record whether evidence is a reading comparison, independent planning run, browser execution, listening or full export. Added instructions alone do not demonstrate better aesthetic results.

## Output

For a written treatment, deliver the proposed actions and the planned probe. For a production or revision, deliver the inspected preview or export, its concept and timing basis, actual checks and remaining editorial or rights questions. For a review, report observed findings and what was outside the checks. Distinguish inferred decisions from accepted choices and video acceptance from publication.
