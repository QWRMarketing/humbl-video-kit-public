#!/usr/bin/env python3
"""Turn a voiceover + storyboard into a Remotion plan.json.

  make_plan.py <project_dir>            transcribe voice, chunk lines, write lines.txt + plan.json
Project dir (under public/projects/<slug>) holds:
  voice.mp3|wav       the voiceover (ElevenLabs or scratch)
  script.txt          optional: one caption line per line; otherwise auto-chunked
  storyboard.json     shots anchored to lines ("L3"), words ("L3:w2") or seconds
  music.mp3           optional bed
"""
import json, re, subprocess, sys, difflib
from pathlib import Path

MAX_WORDS = 6        # measured: originals run 3-7 words per caption line
GAP_BREAK = 0.32     # a pause this long starts a new line
TAIL = 0.2          # measured: end card cuts in ~0.2 s after the last word

def norm(w): return re.sub(r"[^a-z0-9$%]", "", w.lower())

def transcribe(audio):
    import numpy as np
    from faster_whisper import WhisperModel
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", str(audio), "-ac", "1", "-ar", "16000", "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    m = WhisperModel("small.en", device="cpu", compute_type="int8")  # cpu: on Windows "auto" picks CUDA without cuBLAS
    segs, _ = m.transcribe(np.frombuffer(pcm, np.float32), word_timestamps=True)
    return merge([{"w": x.word, "s": round(x.start, 3), "e": round(x.end, 3)} for s in segs for x in s.words])

def merge(raw):
    """Whisper splits '$11.6' / 'forward-deployed' into pieces without a leading space; glue them back."""
    out = []
    for x in raw:
        if out and not x["w"].startswith(" "): out[-1] = {**out[-1], "w": out[-1]["w"] + x["w"], "e": x["e"]}
        else: out.append(dict(x))
    return [{**x, "w": x["w"].strip()} for x in out]

def auto_chunk(words):
    lines, cur = [], []
    for i, w in enumerate(words):
        near_stop = any(re.search(r"[.?!,]$", x["w"]) for x in words[i:i + 2])
        if cur and (w["s"] - cur[-1]["e"] > GAP_BREAK or len(cur) >= MAX_WORDS + (2 if near_stop else 0)):
            lines.append(cur); cur = []
        cur.append(w)
        if re.search(r"[.?!,:;]$", w["w"]) and len(cur) >= 2:
            lines.append(cur); cur = []
    if cur: lines.append(cur)
    return lines

def script_chunk(words, script):
    """Group whisper words by the user's script lines; the script's spelling wins on screen."""
    sl = [l.split() for l in script.splitlines() if l.strip()]
    flat = [(i, t) for i, l in enumerate(sl) for t in l]
    sm = difflib.SequenceMatcher(a=[norm(t) for _, t in flat], b=[norm(w["w"]) for w in words], autojunk=False)
    timed = [None] * len(flat)
    for a, b, n in sm.get_matching_blocks():
        for k in range(n): timed[a + k] = words[b + k]
    # spread runs of unmatched script tokens evenly across the gap they sit in
    k = 0
    while k < len(flat):
        if timed[k] is not None: k += 1; continue
        j = k
        while j < len(flat) and timed[j] is None: j += 1
        a = timed[k - 1]["e"] if k else 0.0
        b = timed[j]["s"] if j < len(flat) else a + 0.3 * (j - k)
        if b - a < 0.15 * (j - k):  # no room: borrow from the previous word
            a = max(0.0, b - 0.3 * (j - k))
        step = (b - a) / (j - k)
        for n in range(k, j): timed[n] = {"s": round(a + step * (n - k), 3), "e": round(a + step * (n - k + 1), 3)}
        k = j
    out = [[] for _ in sl]
    for (i, tok), tw in zip(flat, timed):
        out[i].append({"w": tok, "s": tw["s"], "e": tw["e"]})
    return out

def resolve(at, lines):
    if isinstance(at, (int, float)): return float(at)
    m = re.fullmatch(r"L(\d+)(?::w(\d+))?([+-][\d.]+)?", at)
    if not m: raise ValueError(f"bad anchor {at}")
    li = lines[int(m.group(1))]
    t = li["words"][int(m.group(2))]["s"] if m.group(2) else li["start"]
    return t + float(m.group(3) or 0)

TIME_KEYS = {"at", "stop", "until"}

def fix(node, lines, slug_root):
    """Resolve every string anchor under at/stop/until and prefix every local src, at any depth.
    Numeric at values stay as they are (logo/tag/title use scene-relative seconds)."""
    if isinstance(node, list):
        for x in node: fix(x, lines, slug_root)
    elif isinstance(node, dict):
        for k, v in node.items():
            if k in TIME_KEYS and isinstance(v, str): node[k] = round(resolve(v, lines), 3)
            elif k in ("src", "sfx") and isinstance(v, str) and not v.startswith(("http", slug_root)): node[k] = f"{slug_root}/{v}"
            else: fix(v, lines, slug_root)

def main(proj):
    proj = Path(proj)
    parts = proj.resolve().parts
    slug_root = "/".join(parts[parts.index("public") + 1:])  # projects/<slug>, relative to public/
    voice = next((p for p in [proj / "voice.mp3", proj / "voice.wav", proj / "voice.m4a"] if p.exists()), None)
    cache = proj / "words.json"
    if cache.exists(): words = json.loads(cache.read_text())
    else:
        words = transcribe(voice); cache.write_text(json.dumps(words))
    script = proj / "script.txt"
    groups = script_chunk(words, script.read_text()) if script.exists() else auto_chunk(words)
    lines = [{"start": g[0]["s"], "end": g[-1]["e"], "words": g} for g in groups if g]
    (proj / "lines.txt").write_text("\n".join(f"L{i:<3} {l['start']:6.2f}-{l['end']:6.2f}  " + " ".join(w["w"] for w in l["words"])
                                               for i, l in enumerate(lines)) + "\n")
    sb = json.loads((proj / "storyboard.json").read_text()) if (proj / "storyboard.json").exists() else {"shots": []}
    sb0 = json.loads((proj / "storyboard.json").read_text()) if (proj / "storyboard.json").exists() else {}
    end_card = lines[-1]["end"] + sb0.get("tail", TAIL)
    if sb0.get("endCard") is False: end_card = int(end_card * 30) / 30  # snap to a whole frame: no blank last frame
    shots = sorted(sb.get("shots", []), key=lambda s: resolve(s["at"], lines))
    scenes = []
    for i, s in enumerate(shots):
        st = 0.0 if i == 0 else resolve(s["at"], lines)
        en = resolve(shots[i + 1]["at"], lines) if i + 1 < len(shots) else end_card
        sc = json.loads(json.dumps({k: v for k, v in s.items() if k != "at"}))
        fix(sc, lines, slug_root)
        sc.update(start=round(st, 3), end=round(en, 3))
        scenes.append(sc)
    for sc in scenes:  # a clip shorter than its scene would freeze: flag it
        src = sc.get("src", "")
        if src.endswith((".mp4", ".mov", ".webm")):
            f = proj.parent.parent / src
            if not f.exists(): print(f"MISSING {src}"); continue
            d = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)],
                                     capture_output=True, text=True).stdout or 0)
            need = (sc["end"] - sc["start"]) * sc.get("rate", 1) + sc.get("trim", 0)
            if sc.get("ramp"):
                rel = sc["ramp"]["at"] - sc["start"]
                need = sc.get("trim", 0) + rel * sc["ramp"]["from"] + (sc["end"] - sc["ramp"]["at"]) * sc["ramp"]["to"]
            if d < need: print(f"SHORT {src}: {d:.1f}s < {need:.1f}s needed at {sc['start']}s")
        elif src and not (proj.parent.parent / src).exists() and not src.startswith("http"): print(f"MISSING {src}")
    plan = {"fps": 30, "duration": round(end_card + 2.65, 3), "lines": lines, "scenes": scenes, "endCard": round(end_card, 3),
            "audio": f"{slug_root}/{voice.name}"}
    if sb.get("music"): plan.update(music=f"{slug_root}/{sb['music']}", musicDb=sb.get("musicDb", -9))
    if sb.get("grade"): plan["grade"] = True
    if sb.get("captionSize"): plan["captionSize"] = sb["captionSize"]
    if sb.get("endCard") is False:  # end on the last shot, no H -> HUMBL. outro
        plan.update(duration=round(end_card, 3), endCard=round(end_card + 1, 3))
    if sb.get("sfx"):
        sfx = json.loads(json.dumps(sb["sfx"])); fix(sfx, lines, slug_root); plan["sfx"] = sfx
        for x in sfx:
            if not (proj.parent.parent / x["src"]).exists(): print(f"MISSING {x['src']}")
    (proj / "plan.json").write_text(json.dumps({"plan": plan}, indent=1))
    print(f"{len(lines)} lines, {len(scenes)} scenes, {plan['duration']}s -> {proj/'plan.json'}")

if __name__ == "__main__":
    main(sys.argv[1])
