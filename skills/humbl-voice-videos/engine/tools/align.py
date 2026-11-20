#!/usr/bin/env python3
"""Forced-align script.txt to the voiceover so captions land on the exact spoken word.

  align.py <project_dir>      writes words.json (one entry per script token), then run make_plan.py
If script_spoken.txt exists it is aligned instead (the words as read, e.g. "forty billion dollars"),
and script.txt keeps the on-screen spelling ("$40B"); make_plan maps one onto the other.

Whisper word timestamps drift 0.15-0.5 s on real reads; CTC forced alignment (wav2vec2) is ~20 ms.
Needs: .venv/bin/pip install torch torchaudio
"""
import json, re, subprocess, sys
from pathlib import Path

import numpy as np
import torch
import torchaudio

ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()
ORD = {"one": "first", "two": "second", "three": "third", "five": "fifth", "eight": "eighth", "nine": "ninth", "twelve": "twelfth"}

def num_words(n):
    if n < 20: return ONES[n]
    if n < 100: return TENS[n // 10] + ("" if n % 10 == 0 else " " + ONES[n % 10])
    if n < 1000: return ONES[n // 100] + " hundred" + ("" if n % 100 == 0 else " " + num_words(n % 100))
    for div, name in ((10**12, "trillion"), (10**9, "billion"), (10**6, "million"), (1000, "thousand")):
        if n >= div: return num_words(n // div) + " " + name + ("" if n % div == 0 else " " + num_words(n % div))

def spoken(tok):
    """Display token -> what the voice actually says, as wav2vec2 letters."""
    t = tok.strip()
    m = re.fullmatch(r"\$?([\d,]+)([KMBT])?\+?(st|nd|rd|th)?(%)?([.,;:!?]*)", t)
    if m:
        w = num_words(int(m.group(1).replace(",", "")))
        if m.group(2): w += " " + {"K": "thousand", "M": "million", "B": "billion", "T": "trillion"}[m.group(2)]
        if m.group(3):
            last = w.split()[-1]
            w = w[: -len(last)] + ORD.get(last, (last[:-1] + "ieth") if last.endswith("y") else last + "th")
        if t.startswith("$"): w = w.replace("one hundred", "hundred") + " dollar"
        if m.group(4): w += " percent"
        return w
    parts = []
    for p in re.split(r"[-/]", t):
        core = re.sub(r"[^A-Za-z']", "", p)
        if not core: continue
        parts.append(" ".join(core.lower()) if core.isupper() and len(core) <= 4 and core not in ("I", "A") else core.lower())
    return " ".join(parts)

def main(proj):
    proj = Path(proj)
    voice = next(p for p in [proj / "voice.mp3", proj / "voice.wav", proj / "voice.m4a"] if p.exists())
    toks = next((proj / f).read_text().split() for f in ("script_spoken.txt", "script.txt") if (proj / f).exists())
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", str(voice), "-ac", "1", "-ar", "16000", "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    wav = torch.from_numpy(np.frombuffer(pcm, np.float32).copy())[None]
    bundle = torchaudio.pipelines.WAV2VEC2_ASR_BASE_960H
    model = bundle.get_model().eval()
    labels = bundle.get_labels()  # ('-', '|', 'E', 'T', ...)
    idx = {c: i for i, c in enumerate(labels)}
    with torch.inference_mode():
        em, _ = model(wav)
        em = torch.log_softmax(em, -1)
    sec_per_frame = wav.shape[1] / 16000 / em.shape[1]

    # targets: letters of every spoken word, '|' between words; remember which token each word belongs to
    target, owner = [], []
    for ti, tok in enumerate(toks):
        for word in spoken(tok).split():
            chars = [c for c in word.upper() if c in idx]
            if not chars: continue
            if target: target.append(idx["|"]); owner.append(None)
            target += [idx[c] for c in chars]; owner += [ti] * len(chars)
    ali, scores = torchaudio.functional.forced_align(em, torch.tensor([target], dtype=torch.int32), blank=0)
    spans = torchaudio.functional.merge_tokens(ali[0], scores[0].exp())
    assert len(spans) == len(target), "alignment lost tokens"
    s = {}; e = {}
    for sp, ow in zip(spans, owner):
        if ow is None: continue
        s.setdefault(ow, sp.start * sec_per_frame); e[ow] = sp.end * sec_per_frame
    words = [{"w": tok, "s": round(s[i], 3), "e": round(e[i], 3)} for i, tok in enumerate(toks) if i in s]
    (proj / "words.json").write_text(json.dumps(words))
    print(f"aligned {len(words)}/{len(toks)} tokens -> {proj / 'words.json'}")

if __name__ == "__main__":
    main(sys.argv[1])
