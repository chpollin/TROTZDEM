"""Check the real album cue exports and the older aligner path.

Run from the repository root with python -m unittest discover -s video/tools.
Only the legacy fallback fixture needs temporary input files.
"""

import json
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory

from build_album import VIDEO, _timeline_cues, live_data

ALBUM = json.loads((VIDEO / "album.json").read_text(encoding="utf-8"))
SONGS = {song["slug"]: song for song in ALBUM["songs"]}


class AlbumCuesTest(unittest.TestCase):
    def assert_export_current(self, slug: str, mode: str) -> list:
        song = SONGS[slug]
        generated = json.loads((VIDEO / song["live"]).read_text(encoding="utf-8"))
        cues = _timeline_cues(VIDEO / slug, song["lyrics"], song["duration"], mode)
        self.assertEqual(generated["cues"], [list(cue) for cue in cues])
        return cues

    def test_jagged_reuses_one_hook_interval_for_three_author_lines(self) -> None:
        slug = "jagged-alien-intelligences"
        cues = self.assert_export_current(slug, "module")
        hook = next(cue for cue in cues if cue[0] == 98.88)
        lyrics = SONGS[slug]["lyrics"].splitlines()
        self.assertEqual(
            [lyrics[i] for i in hook[1]],
            ["JAG-JAG-JAGGED", "A-a-alien", "IN-TEL-LI-GENCES"],
        )
        self.assertEqual(hook[2:], ("JAGGED ALIEN INTELLIGENCES", 102.36))
        self.assertFalse(any(cue[0] == 95.24 for cue in cues))

    def test_super_intelligence_keeps_corrected_bridge_and_untimed_backing(
        self,
    ) -> None:
        cues = self.assert_export_current("super-intelligence", "module")
        self.assertEqual(
            [cue[0] for cue in cues if 156 <= cue[0] < 169],
            [156.5, 160.2, 165.1, 167.8],
        )
        self.assertEqual(next(cue[3] for cue in cues if cue[0] == 160.2), 164.0)
        self.assertFalse(any("(ha ha)" in cue[2] for cue in cues))

    def test_classic_timeline_keeps_unsung_line_out_of_cues(self) -> None:
        cues = self.assert_export_current("promptotyping", "classic")
        self.assertIn((48.08, "Nein."), [(cue[0], cue[2]) for cue in cues])
        self.assertIn((84.02, "Fast."), [(cue[0], cue[2]) for cue in cues])
        self.assertFalse(any("Updating specification" in cue[2] for cue in cues))

    def test_legacy_alignment_and_invalid_timeline(self) -> None:
        with TemporaryDirectory() as directory:
            song = Path(directory)
            (song / "source").mkdir()
            (song / "analysis.js").write_text(
                "const AUDIO_RMS = [3,3,3,3,3];", encoding="utf-8"
            )
            (song / "source" / "align.json").write_text(
                '{"segments":[{"text":"Nein.","start":1.5}]}', encoding="utf-8"
            )
            self.assertEqual(live_data(song, "Nein.", 2.0, None)["cues"], [[1.5, 0]])
            (song / "timeline.js").write_text(
                'const PAGE_CUES = [{start:1.5,end:3,text:"Nein."}];', encoding="utf-8"
            )
            with self.assertRaisesRegex(ValueError, "invalid caption interval"):
                live_data(song, "Nein.", 2.0, "classic")


if __name__ == "__main__":
    unittest.main()
