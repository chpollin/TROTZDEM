"""Compare decoded frames after seeking and in fresh browser contexts.

Run in the existing render environment with selected scene times, including
the first use of raster assets and important state changes.
"""

import argparse
import hashlib
from io import BytesIO
from math import isfinite

from PIL import Image
from playwright.sync_api import Page, sync_playwright

from render import H, W, grab, module_server, open_page


def decoded_digest(page: Page, seconds: float) -> bytes:
    with Image.open(BytesIO(grab(page, seconds))) as image:
        if image.size != (W, H):
            raise ValueError(
                f"Unexpected frame dimensions: {image.size} at {seconds:g} s"
            )
        return hashlib.sha256(image.convert("RGBA").tobytes()).digest()


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("song")
    parser.add_argument("seconds", nargs="+", type=float)
    parser.add_argument("--module", action="store_true")
    args = parser.parse_args()
    times = list(dict.fromkeys(args.seconds))
    if len(times) < 2 or any(not isfinite(t) or t < 0 for t in times):
        parser.error("Choose at least two distinct, finite, non-negative scene times.")

    with module_server(args.module) as base, sync_playwright() as playwright:
        browser = playwright.chromium.launch()
        page = open_page(browser, args.song, base, args.module)
        end = page.evaluate("SCENE_END")
        if any(t > end for t in times):
            parser.error(f"Scene ends at {end:g} s.")
        expected = {t: decoded_digest(page, t) for t in times}
        if len(set(expected.values())) == 1:
            parser.error(
                "All sampled frames are identical. Choose different scene states."
            )
        for t in [times[0], *reversed(times)]:
            if decoded_digest(page, t) != expected[t]:
                raise SystemExit(
                    f"{args.song}: pixels changed after seeking to {t:g} s."
                )
        page.close()

        # The first requested time can affect how a fresh browser prepares an image.
        fresh = open_page(browser, args.song, base, args.module)
        for t in reversed(times):
            if decoded_digest(fresh, t) != expected[t]:
                raise SystemExit(
                    f"{args.song}: pixels changed in a fresh context at {t:g} s."
                )
        browser.close()

    print(f"{args.song}: decoded pixels agree after seeking and in a fresh context.")


if __name__ == "__main__":
    main()
