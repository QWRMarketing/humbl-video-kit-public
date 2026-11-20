"""VO with DIRECTED pauses. Real silences (energy-detected) are cut in their middle with 10 ms crossfades; each pause's
length comes from the pause map by the word that precedes it (times are AFTER the 1.2x speed-up). No word is touched."""
import re, json, subprocess, numpy as np, soundfile as sf
SR, SPEED = 48000, 1.2
W = json.load(open("words_v3_raw.json"))
n = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())
# after-speed pause (s) by the word that ends before the pause
MAP = {"computing": .35, "why": .55, "dollars": .45, "amodei": .35, "cloud": .25, "three": .35,
       "amazon": .18, "google": .18, "microsoft": .40, "company": .45, "for": .65, "arrived": .70,
       "software": .22, "token": .40, "leaves": .30, "time": .45, "quarter": .35, "anthropic": .40,
       "chips": .18, "early": .30, "blackout": .60, "day": .28, "ai": .25, "over": .60, "out": .70, "stock": .35}
COMMA, STOP, DEFAULT = .12, .25, 2 / 24
log = subprocess.run(["ffmpeg", "-hide_banner", "-i", "vo_v3_gloom_raw.mp3", "-af", "silencedetect=noise=-30dB:d=0.07", "-f", "null", "-"], capture_output=True, text=True).stderr
st = [float(v) for v in re.findall(r"silence_start: ([\d.]+)", log)]; en = [float(v) for v in re.findall(r"silence_end: ([\d.]+)", log)]
x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", "vo_v3_gloom_raw.mp3", "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, dtype=np.float32).reshape(-1, 2)
segs, pos, plan = [], 0, []
for s, e in zip(st, en):
    if s < 0.05: continue
    prev = [w for w in W if w["e"] <= s + 0.15]
    if not prev: continue
    pw = prev[-1]["w"]; key = n(pw)
    tgt = MAP.get(key) if (key in MAP and pw.rstrip()[-1:] in ".,") else (COMMA if pw.endswith(",") else STOP if pw.endswith((".", "?")) else DEFAULT)
    if key in ("for", "over", "out", "time", "anthropic", "ai", "day") and not pw.endswith("."): tgt = COMMA if pw.endswith(",") else DEFAULT
    keep = tgt * SPEED; dur = e - s
    if dur <= keep: plan.append((pw, round(dur / SPEED, 2), "kept")); continue
    mid = (s + e) / 2
    a, b = int((mid - (dur - keep) / 2) * SR), int((mid + (dur - keep) / 2) * SR)
    segs.append(x[pos:a]); pos = b; plan.append((pw, round(tgt, 2), "set"))
segs.append(x[pos:])
F = int(0.010 * SR); y = segs[0]
for seg in segs[1:]:
    r = np.linspace(0, 1, F)[:, None]
    y = np.concatenate([y[:-F], y[-F:] * (1 - r) + seg[:F] * r, seg[F:]]) if len(y) > F and len(seg) > F else np.concatenate([y, seg])
sf.write("vo_v3_paced_tight.wav", y, SR)
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", "vo_v3_paced_tight.wav", "-af", f"rubberband=tempo={SPEED}:formant=preserved:pitchq=quality", "-ar", str(SR), "-ac", "2", "vo_v3_paced.wav"], check=True)
print("final", round(len(y) / SR / SPEED, 2), "s")
print(" | ".join(f"{w}{t}" for w, t, k in plan if t >= .2))
