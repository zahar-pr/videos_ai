"""Rough expressiveness check for a voice track: pitch range and loudness movement (the only way to compare voices without ears)."""
import sys, numpy as np, soundfile as sf
def stats(path):
    x, sr = sf.read(path, dtype='float32'); x = x.mean(1) if x.ndim > 1 else x
    if sr != 16000:
        n = int(len(x) * 16000 / sr); x = np.interp(np.linspace(0, len(x) - 1, n), np.arange(len(x)), x); sr = 16000
    W, Hh = 640, 160; f0 = []; rms = []
    for i in range(0, len(x) - W, Hh):
        fr = x[i:i + W] * np.hanning(W); e = float(np.sqrt(np.mean(fr ** 2))); rms.append(e)
        if e < 0.02: continue
        ac = np.correlate(fr, fr, 'full')[W - 1:]; ac /= ac[0] + 1e-9; lo, hi = sr // 400, sr // 75; k = lo + int(np.argmax(ac[lo:hi]))
        if ac[k] > 0.45: f0.append(sr / k)
    f0 = np.array(f0); st = 12 * np.log2(f0 / np.median(f0)); rms = np.array(rms); v = rms[rms > 0.02]
    return dict(dur=round(len(x) / sr, 1), f0_median=round(float(np.median(f0))), pitch_sd_semitones=round(float(np.std(st)), 2), pitch_range_p5_p95=round(float(np.percentile(st, 95) - np.percentile(st, 5)), 1), loud_sd_db=round(float(np.std(20 * np.log10(v))), 2))
for p in sys.argv[1:]: print(p.split('/')[-2] + '/' + p.split('/')[-1], stats(p))
