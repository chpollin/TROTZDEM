# TROTZDEM

TROTZDEM is an experiment with generative and agentic AI from the last two years, an album of AI-generated songs that deliberately exaggerate experiences of working with AI agents, together with a series of music videos rendered from code. Jagged Alien Intelligences adds generated image layers to that process, and Super Intelligence freely licensed photographs. The album page is published at https://chpollin.github.io/TROTZDEM/.

The songs are AI-generated. The music comes from Suno (v5 and later), the lyrics from Claude Opus, based on prompts, reflections and deep-research results selected and assembled by Christopher Pollin. The videos and the website were written by Claude Opus 5.5 in Claude Code, the video of Super Intelligence by Claude Fable 5.2. Each video is a JavaScript program that draws every frame as a function of time. Jagged Alien Intelligences was developed with Codex and gpt-6.1-sol subagents and uses the integrated image generation in Codex for its image layers and code for animation; its lyrics were developed in dialogue with Codex.

## Repository

- `index.html` is the album page, carried by `video/album.css`, `video/album.js` and the generated `video/album.json`.
- `video/` holds one folder per song with its scene, timeline and audio analysis, plus the Python tools for preparation, rendering and publishing. [video/README.md](video/README.md) has the commands.
- `skill/code-musikvideo/SKILL.md` is a Claude Code skill (German) for building such a video from your own song.
- `knowledge/` holds the project knowledge, starting at [knowledge/INDEX.md](knowledge/INDEX.md). How the videos are produced is described in [knowledge/video-pipeline-architecture.md](knowledge/video-pipeline-architecture.md).
- `chat.html` with `style.css` and `img/` is the first version of the album site (2025).

The rendered videos are attached to the GitHub release `videos` because they are too large for the repository.

## License

Code is MIT licensed, text and documentation CC BY 4.0. The fonts in `video/fonts/` keep their SIL Open Font License. The songs, their audio and lyrics are not covered by these licenses.
