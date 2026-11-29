"""Adds quiet sound accents to a film's voice track: a soft whoosh on every hard cut, a low thud on every stamp.
   Cue times come from the page itself (window.__sfx, saved by cues.py), so sound and picture cannot drift apart.
   voice.wav -> audio.wav"""
import sys, os, json, subprocess
import numpy as np, soundfile as sf
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); vid = sys.argv[1]; d = os.path.join(ROOT, 'videos', vid); SR = 48000
cues = json.load(open(os.path.join(d, 'sfx.json')))   # written by engine/cues.py
voice, sr = sf.read(os.path.join(d, 'voice.wav'), dtype='float32'); assert sr == SR
if voice.ndim == 1: voice = np.stack([voice, voice], 1)
rng = np.random.default_rng(7)
def lp(x, fc):                       # one-pole low-pass
    a = np.exp(-2 * np.pi * fc / SR); y = np.empty_like(x); acc = 0.0
    for i in range(len(x)): acc = (1 - a) * x[i] + a * acc; y[i] = acc
    return y
def whoosh(dur=0.22, amp=0.055):
    n = int(dur * SR); x = rng.standard_normal(n).astype(np.float32); x = lp(x, 3200) - lp(x, 500)
    t = np.linspace(0, 1, n); env = np.sin(np.pi * np.minimum(t / 0.62, 1) / 2) ** 2 * np.clip((1 - t) / 0.38, 0, 1) ** 1.5
    x = x * env; return (x / (np.abs(x).max() + 1e-9) * amp).astype(np.float32), int(0.62 * n)
def thud(amp=0.36):
    n = int(0.3 * SR); t = np.arange(n) / SR; f = 46 + 80 * np.exp(-t / 0.035); ph = 2 * np.pi * np.cumsum(f) / SR
    x = np.sin(ph) * np.exp(-t / 0.08); k = int(0.004 * SR); x[:k] += 0.25 * rng.standard_normal(k) * np.linspace(1, 0, k)
    return (x * amp).astype(np.float32), 0
def pop(amp=0.12):
    n = int(0.09 * SR); t = np.arange(n) / SR; f = 300 + 500 * np.exp(-t / 0.012); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.022)
    return (x * amp).astype(np.float32), 0
bed = np.zeros(len(voice), dtype=np.float32)
def put(snd, at):
    x, pre = snd; i = int(at * SR) - pre
    if i < 0: x = x[-i:]; i = 0
    j = min(len(bed), i + len(x)); bed[i:j] += x[:j - i]
for t in cues['cuts']: put(whoosh(), t)
for t in cues['slams']: put(thud(), t)
for t in cues.get('pops', []): put(pop(), t)
mix = voice + bed[:, None]; tmp = os.path.join(d, '_mix.wav'); sf.write(tmp, mix, SR)
subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', tmp, '-af', 'alimiter=limit=0.89:attack=3:release=60', os.path.join(d, 'audio.wav')], check=True); os.remove(tmp)
print('cuts', len(cues['cuts']), 'slams', len(cues['slams']), 'pops', len(cues.get('pops', [])), '| bed peak', round(float(np.abs(bed).max()), 3), 'voice peak', round(float(np.abs(voice).max()), 3))
