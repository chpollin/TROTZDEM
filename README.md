# TROTZDEM

TROTZDEM is an experiment with generative and agentic AI. Its songs deliberately exaggerate experiences of working with AI agents. Each music video is rendered from code. Jagged Alien Intelligences uses generated image layers, and Super Intelligence uses freely licensed and public-domain photographs. [Open the album](https://chpollin.github.io/TROTZDEM/).

Suno generated the music, and the lyrics were developed with Claude and Codex. The original scenes and site were written in Claude Code. The [project record](knowledge/project.md) documents the production and attribution of later songs.

## Repository

- `index.html` is the album page, carried by `video/album.css`, `video/album.js` and the generated `video/album.json`.
- `video/` holds one folder per song with its scene, timeline and audio analysis, plus the Python tools for preparation, rendering and publishing. [video/README.md](video/README.md) has the commands.
- [code-musikvideo](skill/code-musikvideo/) contains the reusable instructions, references and cases for Claude Code and Codex. Use the complete folder.
- `knowledge/` holds the project knowledge, starting at [knowledge/INDEX.md](knowledge/INDEX.md). How the videos are produced is described in [knowledge/video-pipeline-architecture.md](knowledge/video-pipeline-architecture.md).
- `chat.html` with `style.css` and `img/` is the first version of the album site (2025).

The [videos release](https://github.com/chpollin/TROTZDEM/releases/tag/videos) hosts the MP4s. The [Pages workflow](.github/workflows/pages.yml) assembles the album page and its assets. Its deployment requires the GitHub Actions source in Pages settings.

## License

Code is MIT licensed, text and documentation CC BY 4.0. The fonts in `video/fonts/` keep their SIL Open Font License. The songs, their audio and lyrics are not covered by these licenses.
