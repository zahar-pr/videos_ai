"""Narration with a Microsoft neural voice (edge-tts). Same outputs as tts.py: audio.wav, timing.json, data.js.
   Word timings come from the service's own word-boundary events, so captions and cuts land exactly on the voice."""
import sys, json, re, os, asyncio, difflib, subprocess
import numpy as np, soundfile as sf, edge_tts
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 24000
clean = lambda t: re.sub(r"\s+", " ", t.replace("|", " ").replace("*", "")).strip()
norm = lambda w: re.sub(r"[^a-z0-9]", "", w.lower())

async def synth(text, voice, rate, pitch, path):
    for attempt in range(4):
        try:
            c = edge_tts.Communicate(text, voice, rate=rate, pitch=pitch, boundary="WordBoundary"); wb = []
            with open(path, "wb") as f:
                async for ch in c.stream():
                    if ch["type"] == "audio": f.write(ch["data"])
                    elif ch["type"] == "WordBoundary": wb.append((ch["text"], ch["offset"] / 1e7, (ch["offset"] + ch["duration"]) / 1e7))
            return wb
        except Exception as e:
            print("retry", attempt, type(e).__name__); await asyncio.sleep(2 + attempt * 2)
    raise SystemExit("voice service failed")

def main(vid):
    d = os.path.join(ROOT, "videos", vid); sc = json.load(open(os.path.join(d, "script.json")))
    lead = 0.2; audio = [np.zeros(int(lead * SR), dtype=np.float32)]; t = lead; words = []; lines = []
    for li, ln in enumerate(sc["lines"]):
        disp = ln["t"]; say = ln.get("say") or clean(disp)
        mp3 = os.path.join(d, "_l.mp3"); wav = os.path.join(d, "_l.wav")
        hw = asyncio.run(synth(say, ln.get("voice", sc["voice"]), ln.get("rate", sc.get("rate", "+0%")), ln.get("pitch", sc.get("pitch", "+0Hz")), mp3))
        subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", mp3, "-ar", str(SR), "-ac", "1", wav], check=True)
        a, _ = sf.read(wav, dtype="float32")
        idx = np.where(np.abs(a) > 0.008)[0]; s0 = max(0, idx[0] - int(0.02 * SR)); e0 = min(len(a), idx[-1] + int(0.05 * SR)); a = a[s0:e0]; off = s0 / SR; dur = len(a) / SR
        dtoks = []; em_on = False
        for ci, c in enumerate(disp.split("|")):
            for tok in c.split():
                if tok.startswith("*"): em_on = True
                dtoks.append({"w": tok.replace("*", ""), "em": em_on, "chunk": ci})
                if tok.rstrip(".,:;!?").endswith("*"): em_on = False
        stoks = say.split(); assert len(stoks) == len(dtoks), (li, len(stoks), len(dtoks))
        # service tokens may split/merge words: align on characters
        A = [norm(x) for x in stoks]; st = [None] * len(A); en = [None] * len(A)
        pos = []; 
        for i, w in enumerate(A): pos += [i] * len(w)
        hs = "".join(norm(h[0]) for h in hw); hp = []
        for j, h in enumerate(hw): hp += [j] * len(norm(h[0]))
        sm = difflib.SequenceMatcher(a="".join(A), b=hs, autojunk=False)
        for blk in sm.get_matching_blocks():
            for k in range(blk.size):
                i = pos[blk.a + k]; j = hp[blk.b + k]
                st[i] = hw[j][1] if st[i] is None else min(st[i], hw[j][1]); en[i] = hw[j][2] if en[i] is None else max(en[i], hw[j][2])
        i = 0
        while i < len(A):
            if st[i] is None:
                j = i
                while j < len(A) and st[j] is None: j += 1
                t0 = en[i - 1] if i > 0 else off; t1 = st[j] if j < len(A) else off + dur; tot = sum(len(A[x]) + 1 for x in range(i, j)); acc = 0
                for x in range(i, j): st[x] = t0 + (t1 - t0) * acc / tot; acc += len(A[x]) + 1; en[x] = t0 + (t1 - t0) * acc / tot
                i = j
            else: i += 1
        # words that share one service token (e.g. "twenty-nine" spoken as one unit) get split evenly
        k = 0
        while k < len(A):
            m = k
            while m + 1 < len(A) and st[m + 1] == st[k] and en[m + 1] == en[k]: m += 1
            if m > k:
                t0, t1 = st[k], en[k]; tot = sum(len(A[x]) + 1 for x in range(k, m + 1)); acc = 0
                for x in range(k, m + 1): st[x] = t0 + (t1 - t0) * acc / tot; acc += len(A[x]) + 1; en[x] = t0 + (t1 - t0) * acc / tot
            k = m + 1
        prev = 0.0
        for i, dt in enumerate(dtoks):
            s = max(prev, st[i] - off); e = max(s + 0.04, en[i] - off); prev = s
            words.append({"w": dt["w"], "s": round(t + s, 3), "e": round(t + e, 3), "em": dt["em"], "line": li, "chunk": dt["chunk"]})
        lines.append({"s": round(t, 3), "e": round(t + dur, 3), "text": clean(disp)})
        audio.append(a); t += dur; gap = ln.get("gap", sc.get("gap", 0.2)); audio.append(np.zeros(int(gap * SR), dtype=np.float32)); t += gap
        os.remove(mp3); os.remove(wav)
    audio.append(np.zeros(int(0.8 * SR), dtype=np.float32)); full = np.concatenate(audio)
    raw = os.path.join(d, "_raw.wav"); sf.write(raw, full, SR)
    subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", raw, "-af", "highpass=f=70,loudnorm=I=-15:TP=-1.2:LRA=9,aresample=48000", "-ac", "2", os.path.join(d, "voice.wav")], check=True); os.remove(raw)
    fps = 30; hop = SR // fps; n = int(np.ceil(len(full) / hop)); env = [float(np.sqrt(np.mean(full[i * hop:(i + 1) * hop] ** 2))) for i in range(n)]
    p95 = np.percentile(env, 95) or 1.0; env = [round(min(1.0, e / p95), 3) for e in env]
    data = {"id": sc["id"], "duration": round(len(full) / SR, 3), "fps": fps, "words": words, "lines": lines, "env": env, "source": sc.get("source", "")}
    json.dump(data, open(os.path.join(d, "timing.json"), "w")); open(os.path.join(d, "data.js"), "w").write("window.DATA = " + json.dumps(data) + ";\n")
    print(f"== {vid}: {data['duration']}s, {len(words)} words, {round(len(words) / (data['duration'] - 1) * 60)} wpm")
    for i, l in enumerate(lines): print(f"L{i} {l['s']:.2f}-{l['e']:.2f} | " + " ".join(f"{w['w']}@{w['s']:.2f}" for w in words if w['line'] == i))

if __name__ == "__main__": main(sys.argv[1])
