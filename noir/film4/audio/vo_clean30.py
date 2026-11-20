"""Clean VO edit: shorten only REAL pauses (energy-detected, not ASR word times), cut in the middle of each silence,
10 ms crossfades at every join, then rubberband 1.2x (formant-preserving), stereo out. Pause target = 2 frames after speed."""
import re, subprocess, numpy as np, soundfile as sf
SR, SPEED, FPS = 48000, 1.2, 24
KEEP = 2 / FPS * SPEED            # pause length before the speed-up, so it is 2 frames after it
log = subprocess.run(["ffmpeg", "-hide_banner", "-i", "vo_v3_gloom_raw.mp3", "-af", "silencedetect=noise=-30dB:d=0.07", "-f", "null", "-"], capture_output=True, text=True).stderr
st = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", log)]; en = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", log)]
x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", "vo_v3_gloom_raw.mp3", "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, dtype=np.float32).reshape(-1, 2)
F = int(0.010 * SR)               # 10 ms crossfade
cuts = []                         # (a, b): remove samples a..b (inside a silence)
for s, e in zip(st, en):
    if s < 0.05: continue         # leading silence handled separately
    dur = e - s
    if dur <= KEEP: continue
    mid = (s + e) / 2; half = KEEP / 2
    cuts.append((int((mid - (dur / 2 - half)) * SR + 0), int((mid + (dur / 2 - half)) * SR)))
# keep a short lead-in, drop the tail silence beyond 0.3 s
out, pos = [], 0
for a, b in cuts:
    seg = x[pos:a].copy(); out.append(seg); pos = b
out.append(x[pos:].copy())
# crossfade joins
y = out[0]
for seg in out[1:]:
    if len(y) > F and len(seg) > F:
        r = np.linspace(0, 1, F)[:, None]
        y = np.concatenate([y[:-F], y[-F:] * (1 - r) + seg[:F] * r, seg[F:]])
    else:
        y = np.concatenate([y, seg])
sf.write("vo_v3_clean_tight30.wav", y, SR)
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", "vo_v3_clean_tight30.wav", "-af", f"rubberband=tempo={SPEED}:formant=preserved:pitchq=quality", "-ar", str(SR), "-ac", "2", "vo_v3_clean30.wav"], check=True)
print("pauses shortened:", len(cuts), "| before", round(len(x) / SR, 2), "s -> tight", round(len(y) / SR, 2), "s -> final", round(len(y) / SR / SPEED, 2), "s")
