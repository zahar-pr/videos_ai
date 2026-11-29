"""Script -> narration. Per-line synthesis with a local voice model, controlled pauses,
word timings from speech recognition, loudness-normalised wav + data for the renderer."""
import sys, json, re, os, difflib, subprocess
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
from faster_whisper import WhisperModel

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 24000

def clean(t):   # display text -> plain text
    return re.sub(r"\s+", " ", t.replace("|", " ").replace("*", "")).strip()

def norm(w):
    return re.sub(r"[^a-z0-9]", "", w.lower())

def trim(a, thr=0.012, pad=0.03):
    idx = np.where(np.abs(a) > thr)[0]
    if len(idx) == 0: return a
    s = max(0, idx[0] - int(pad*SR)); e = min(len(a), idx[-1] + int(pad*SR))
    return a[s:e]

def main(vid):
    d = os.path.join(ROOT, "videos", vid)
    sc = json.load(open(os.path.join(d, "script.json")))
    k = Kokoro(os.path.join(ROOT, "models/kokoro-v1.0.onnx"), os.path.join(ROOT, "models/voices-v1.0.bin"))
    wm = WhisperModel("small.en", device="cpu", compute_type="int8", cpu_threads=2)
    lead = 0.25
    audio = [np.zeros(int(lead*SR), dtype=np.float32)]
    t = lead; words = []; lines = []; report = []
    for li, ln in enumerate(sc["lines"]):
        disp = ln["t"]
        say = ln.get("say") or clean(disp)
        a, sr = k.create(say, voice=ln.get("voice", sc["voice"]), speed=ln.get("speed", sc.get("speed", 1.0)), lang=sc.get("lang", "en-us"))
        assert sr == SR
        a = trim(a.astype(np.float32))
        dur = len(a)/SR
        tmp = os.path.join(d, "_line.wav"); sf.write(tmp, a, SR)
        segs, _ = wm.transcribe(tmp, word_timestamps=True, beam_size=5, language="en", condition_on_previous_text=False)
        hw = [(w.word.strip(), w.start, w.end) for s in segs for w in s.words]
        heard = " ".join(w[0] for w in hw)
        # display tokens (with markup) and spoken tokens must be index-aligned
        chunks = [c.strip() for c in disp.split("|")]
        dtoks = []
        for ci, c in enumerate(chunks):
            for tok in c.split():
                dtoks.append({"w": tok.replace("*", ""), "em": "*" in tok, "chunk": ci})
        # multiword emphasis: *cleaning up*
        em_on = False
        k2 = 0
        for ci, c in enumerate(chunks):
            for tok in c.split():
                starts = tok.startswith("*"); ends = tok.rstrip(".,:;!?").endswith("*")
                if starts: em_on = True
                dtoks[k2]["em"] = em_on or dtoks[k2]["em"]
                if ends: em_on = False
                k2 += 1
        stoks = say.split()
        if len(stoks) != len(dtoks):
            raise SystemExit(f"line {li}: say/display token count differs {len(stoks)} vs {len(dtoks)}")
        A = [norm(x) for x in stoks]; B = [norm(x[0]) for x in hw]
        sm = difflib.SequenceMatcher(a=A, b=B, autojunk=False)
        st = [None]*len(A); en = [None]*len(A)
        for blk in sm.get_matching_blocks():
            for i in range(blk.size):
                st[blk.a+i] = hw[blk.b+i][1]; en[blk.a+i] = hw[blk.b+i][2]
        # fill gaps by interpolation weighted by word length
        i = 0
        while i < len(A):
            if st[i] is None:
                j = i
                while j < len(A) and st[j] is None: j += 1
                t0 = en[i-1] if i > 0 else 0.0
                t1 = st[j] if j < len(A) else dur
                tot = sum(len(A[x])+1 for x in range(i, j)); acc = 0
                for x in range(i, j):
                    st[x] = t0 + (t1-t0)*acc/tot; acc += len(A[x])+1; en[x] = t0 + (t1-t0)*acc/tot
                i = j
            else: i += 1
        # sanity: monotonic, clamp
        prev = 0.0
        for i in range(len(A)):
            st[i] = max(prev, min(st[i], dur)); en[i] = max(st[i]+0.04, min(en[i], dur+0.05)); prev = st[i]
        for i, dt in enumerate(dtoks):
            words.append({"w": dt["w"], "s": round(t+st[i], 3), "e": round(t+en[i], 3), "em": dt["em"], "line": li, "chunk": dt["chunk"]})
        lines.append({"s": round(t, 3), "e": round(t+dur, 3), "text": clean(disp)})
        ratio = difflib.SequenceMatcher(a=A, b=B).ratio()
        report.append((li, round(ratio, 2), say, heard))
        audio.append(a); t += dur
        gap = ln.get("gap", sc.get("gap", 0.32))
        audio.append(np.zeros(int(gap*SR), dtype=np.float32)); t += gap
    audio.append(np.zeros(int(0.9*SR), dtype=np.float32)); t += 0.9
    full = np.concatenate(audio)
    raw = os.path.join(d, "_raw.wav"); sf.write(raw, full, SR)
    out = os.path.join(d, "audio.wav")
    subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", raw, "-af",
                    "highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=2,loudnorm=I=-15:TP=-1.2:LRA=9,aresample=48000",
                    "-ac", "2", out], check=True)
    os.remove(raw); os.remove(os.path.join(d, "_line.wav"))
    # mouth envelope @30fps from the raw (pre-loudnorm) signal
    fps = 30; hop = SR//fps; n = int(np.ceil(len(full)/hop))
    env = [float(np.sqrt(np.mean(full[i*hop:(i+1)*hop]**2))) if len(full[i*hop:(i+1)*hop]) else 0.0 for i in range(n)]
    p95 = np.percentile(env, 95) or 1.0
    env = [round(min(1.0, e/p95), 3) for e in env]
    data = {"id": sc["id"], "duration": round(len(full)/SR, 3), "fps": fps, "words": words, "lines": lines, "env": env, "source": sc.get("source", "")}
    json.dump(data, open(os.path.join(d, "timing.json"), "w"))
    open(os.path.join(d, "data.js"), "w").write("window.DATA = " + json.dumps(data) + ";\n")
    nwords = len(words)
    print(f"== {vid}: {data['duration']}s, {nwords} words, {round(nwords/(data['duration']-1.1)*60)} wpm")
    for li, r, say, heard in report:
        flag = "" if r >= 0.9 else "   <-- CHECK"
        if flag: print(f"  L{li} {r}{flag}\n     say:   {say}\n     heard: {heard}")
    print("  lines ok:", sum(1 for x in report if x[1] >= 0.9), "/", len(report))

if __name__ == "__main__":
    for v in sys.argv[1:]: main(v)
