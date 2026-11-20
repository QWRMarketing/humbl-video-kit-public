"""Owner's VO spec: Gloom on Eleven v3 with PRO_STUDIO, every pause tightened to 2 frames (24 fps), sped up 1.2x, stereo.
Pause cap is applied before the speed-up as 2 frames x 1.2, so after 1.2x every pause is exactly 2 frames."""
import json, subprocess, numpy as np, soundfile as sf
SR, FPS, SPEED = 48000, 24, 1.2
GAP = 2 / FPS * SPEED
W = json.load(open("words_v3_raw.json"))
raw = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", "vo_v3_gloom_raw.mp3", "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"],
                                   capture_output=True, check=True).stdout, dtype=np.float32).reshape(-1, 2)
out, newW, t = [], [], 0.0
for i, w in enumerate(W):
    a = max(0.0, w["s"] - 0.02) if i == 0 else w["s"]
    nxt = W[i + 1]["s"] if i + 1 < len(W) else len(raw) / SR
    gap = nxt - w["e"]
    keep = min(gap, GAP)                       # every pause longer than 2 frames becomes 2 frames
    seg = raw[int(a * SR):int((w["e"] + keep) * SR)]
    newW.append({"w": w["w"], "s": round((t + (w["s"] - a)) / SPEED, 3), "e": round((t + (w["e"] - a)) / SPEED, 3)})
    out.append(seg); t += len(seg) / SR
x = np.concatenate(out)
sf.write("vo_v3_tight.wav", x, SR)
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", "vo_v3_tight.wav", "-af", f"atempo={SPEED}", "-ac", "2", "-ar", str(SR), "vo_v3.wav"], check=True)
json.dump(newW, open("words_v3.json", "w"), indent=0)
print("final", round(t / SPEED, 2), "s;", len(newW), "words")
