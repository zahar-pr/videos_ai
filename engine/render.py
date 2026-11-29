"""Render a film: drive the seekable page frame by frame in headless Chromium and pipe frames to ffmpeg.
   render.py <video>                       full film -> out/<video>.mp4
   render.py <video> --sheet 1,2.5,7 ...   contact sheet of stills -> out/<video>_sheet.jpg
   render.py <video> --still 12.3          single full-size still -> out/<video>_still.jpg
   render.py <video> --range 10 14         partial film (no audio offset fix needed: audio is trimmed)"""
import sys, os, json, subprocess, io, time, argparse
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ap = argparse.ArgumentParser(); ap.add_argument('video'); ap.add_argument('--sheet'); ap.add_argument('--still'); ap.add_argument('--range', nargs=2, type=float)
ap.add_argument('--page', default='index.html'); ap.add_argument('--cols', type=int, default=6); ap.add_argument('--out'); ap.add_argument('--every', type=float)
a = ap.parse_args()
vd = os.path.join(ROOT, 'videos', a.video); out = os.path.join(ROOT, 'out'); os.makedirs(out, exist_ok=True)
data = json.load(open(os.path.join(vd, 'timing.json'))) if os.path.exists(os.path.join(vd, 'timing.json')) else {'duration': 10, 'fps': 30}
fps = data['fps']; dur = data['duration']
with sync_playwright() as p:
    b = p.chromium.launch(args=['--disable-dev-shm-usage', '--font-render-hinting=none', '--force-color-profile=srgb', '--allow-file-access-from-files'])
    pg = b.new_page(viewport={'width': 1080, 'height': 1920}, device_scale_factor=1)
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
    pg.goto('file://' + os.path.join(vd, a.page)); 
    try: pg.wait_for_function('window.__ready === true', timeout=20000)
    except Exception as ex:
        print('PAGE NOT READY', errs); b.close(); sys.exit(1)
    if errs: print('PAGE ERRORS:', errs[:5])
    def shot(t, q=92):
        pg.evaluate('t => window.EHC.seek(t)', t)
        return pg.screenshot(type='jpeg', quality=q)
    if a.sheet or a.every or a.still:
        from PIL import Image, ImageDraw
        if a.still:
            t = float(a.still); open(a.out or os.path.join(out, a.video + '_still.jpg'), 'wb').write(shot(t, 90)); print('still', t)
        else:
            ts = [float(x) for x in a.sheet.split(',')] if a.sheet else [round(i * a.every, 2) for i in range(int(dur / a.every) + 1)]
            cols = min(a.cols, len(ts)); rows = (len(ts) + cols - 1) // cols; w, h = 324, 576
            sheet = Image.new('RGB', (cols * w, rows * h), 'black'); dr = ImageDraw.Draw(sheet)
            for i, t in enumerate(ts):
                im = Image.open(io.BytesIO(shot(min(t, dur - 0.01), 85))).resize((w, h), Image.LANCZOS)
                x, y = (i % cols) * w, (i // cols) * h; sheet.paste(im, (x, y)); dr.rectangle([x, y, x + 62, y + 20], fill='black'); dr.text((x + 4, y + 4), f'{t:.2f}', fill='yellow')
            o = a.out or os.path.join(out, a.video + '_sheet.jpg'); sheet.save(o, quality=88); print('sheet', o, sheet.size)
    else:
        t0, t1 = (a.range if a.range else (0, dur)); n0, n1 = int(t0 * fps), int(round(t1 * fps))
        o = a.out or os.path.join(out, a.video + ('.mp4' if not a.range else '_part.mp4'))
        cmd = ['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', str(fps), '-c:v', 'mjpeg', '-i', '-',
               '-ss', str(t0), '-t', str(t1 - t0), '-i', os.path.join(vd, 'audio.wav'),
               '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709',
               '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-shortest', o]
        ff = subprocess.Popen(cmd, stdin=subprocess.PIPE); st = time.time()
        for f in range(n0, n1):
            ff.stdin.write(shot(f / fps, 95))
            if (f - n0) % 150 == 0: print(f'frame {f - n0}/{n1 - n0}  {time.time() - st:.0f}s', flush=True)
        ff.stdin.close(); ff.wait(); print('done', o, f'{time.time() - st:.0f}s')
    b.close()
