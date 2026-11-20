"""Tighten the Explore read: cap pauses, keep two designed breaths, pitch -1.5 st, speed up. Writes vo.wav + words.json
(word timings mapped onto the tightened clock). Same recipe as film 3's voice (Explore, -1.5 st, sped up)."""
import json, subprocess, numpy as np, soundfile as sf
import sys
SR = 48000; SPEED = float(sys.argv[1]) if len(sys.argv) > 1 else 1.0; SEMI = float(sys.argv[2]) if len(sys.argv) > 2 else 0.0
CAP, KEEP = 0.30, {"arrived.": 0.55, "over.": 0.60}   # pause after these words (before the two turns)
W = json.load(open("words_gloom_raw.json"))
raw = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", "vo_gloom_raw.mp3", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                                   capture_output=True, check=True).stdout, dtype=np.float32)
out, newW, t = [], [], 0.0
pad = 0.04
for i, w in enumerate(W):
    a = max(0, w["s"] - (pad if i == 0 else 0)); b = W[i + 1]["s"] if i + 1 < len(W) else min(len(raw) / SR, w["e"] + 0.3)
    gap = b - w["e"]
    want = KEEP.get(w["w"], min(gap, CAP)) if gap > CAP else gap
    seg = raw[int(a * SR):int((w["e"] + min(gap, 0.06)) * SR)]
    newW.append({"w": w["w"], "s": t + (w["s"] - a), "e": t + (w["e"] - a)})
    out.append(seg); t += len(seg) / SR
    extra = want - min(gap, 0.06)
    if extra > 0: out.append(np.zeros(int(extra * SR), np.float32)); t += extra
x = np.concatenate(out)
sf.write("vo_gloom_tight.wav", x, SR)
k = 2 ** (SEMI / 12)
af = f"asetrate={SR * k:.0f},aresample={SR},atempo={SPEED / k:.4f}" if (SPEED != 1 or SEMI) else "anull"
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", "vo_gloom_tight.wav", "-af", af, "vo.wav"], check=True) if True else subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", "vo_gloom_tight.wav", "-af",
                f"asetrate={SR * k:.0f},aresample={SR},atempo={SPEED / k:.4f}", "vo.wav"], check=True)
for w in newW: w["s"] = round(w["s"] / SPEED, 3); w["e"] = round(w["e"] / SPEED, 3)
json.dump(newW, open("words.json", "w"), indent=0)
print("tight", round(t, 2), "s -> final", round(t / SPEED, 2), "s;", len(newW), "words")
