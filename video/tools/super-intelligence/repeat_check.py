"""Frame repeatability: the same t must give identical PNG bytes after another
time was drawn in between and in a fresh browser page."""

import hashlib
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from playwright.sync_api import sync_playwright  # noqa: E402
from render import grab, module_server, open_page  # noqa: E402

SONG = "super-intelligence"
TIMES = [2.0, 6.0, 14.0, 26.5, 31.0, 43.0, 47.6, 54.0, 58.5, 66.5, 88.0, 100.3, 106.5, 110.0, 114.6, 119.0, 136.0, 150.0, 169.5, 171.6, 173.5, 178.0, 185.5, 190.0, 196.0, 198.4, 203.5, 214.0, 218.2, 222.5]


def digest(page, t: float) -> str:
    return hashlib.sha256(grab(page, t)).hexdigest()


with module_server(True) as base, sync_playwright() as p:
    browser = p.chromium.launch()
    page = open_page(browser, SONG, base, True)
    first = {t: digest(page, t) for t in TIMES}
    again = {t: digest(page, t) for t in reversed(TIMES)}
    fresh_page = open_page(browser, SONG, base, True)
    fresh = {t: digest(fresh_page, t) for t in TIMES}
    browser.close()

# With a path as argument the digests are written out, so two states of the scene can be compared.
if len(sys.argv) > 1:
    Path(sys.argv[1]).write_text("\n".join(f"{t} {first[t]}" for t in TIMES), encoding="utf-8")

bad = [t for t in TIMES if not (first[t] == again[t] == fresh[t])]
print("mismatch at", bad if bad else "none", "of", len(TIMES), "times")
sys.exit(1 if bad else 0)



