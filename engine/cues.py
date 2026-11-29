"""Reads the sound cue times a film exposes in window.__sfx and saves them to videos/<id>/sfx.json (run with a Python that has Playwright)."""
import sys, os, json
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); d = os.path.join(ROOT, 'videos', sys.argv[1])
with sync_playwright() as p:
    b = p.chromium.launch(args=['--allow-file-access-from-files']); pg = b.new_page(viewport={'width': 1080, 'height': 1920})
    pg.goto('file://' + os.path.join(d, 'index.html')); pg.wait_for_function('window.__ready === true', timeout=20000); cues = pg.evaluate('window.__sfx'); b.close()
json.dump(cues, open(os.path.join(d, 'sfx.json'), 'w')); print(cues)
