"""Open the album page from a local server and check the new song's entry."""

import sys
from functools import partial
from pathlib import Path
from http.server import ThreadingHTTPServer
from threading import Thread

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from playwright.sync_api import sync_playwright  # noqa: E402
from serve import RangeHandler  # noqa: E402

ROOT = str(Path(__file__).resolve().parents[3])
SLUG = "super-intelligence"

server = ThreadingHTTPServer(("127.0.0.1", 0), partial(RangeHandler, directory=ROOT))
Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{server.server_port}/"

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 1400, "height": 1000})
    errors, failed = [], []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.on("requestfailed", lambda r: failed.append(r.url))
    page.goto(base + "index.html#" + SLUG)
    page.wait_for_timeout(6000)
    info = page.evaluate(
        """() => {
          const v = document.querySelector('video');
          return {
            hash: location.hash,
            videoSrc: v ? (v.currentSrc || v.src) : null,
            readyState: v ? v.readyState : null,
            duration: v ? v.duration : null,
            hasTitle: document.body.innerText.includes('Super Intelligence'),
            hasNote: document.body.innerText.includes('Das ist Fiktion'),
            hasMaking: document.body.innerText.includes('Röhrenfernseher'),
            tracks: document.querySelectorAll('[href^="#"]').length,
          };
        }"""
    )
    page.screenshot(path=ROOT + r"\video\super-intelligence\out\album-page.png")
    browser.close()

server.shutdown()
print(info)
print("errors:", errors[:5])
print("failed:", failed[:5])
