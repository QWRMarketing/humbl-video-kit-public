---
name: voice-and-captions
description: Local voice-over and word-timed captions without APIs — Chatterbox (Resemble AI TTS: English, Turbo with [chuckle]-style tags, 23-language multilingual, voice from a 10 s reference clip) and faster-whisper (transcripts and word timings for captions, subtitles, cut-downs and checking a voice-over says what the script says). Use when a video needs a narration/voice-over generated locally or for free, a voice in another language, captions or SRT from audio/video, word timings for kinetic type, or the user names Chatterbox or Whisper, even without naming this skill.
---

# voice-and-captions

## Voice-over — Chatterbox (MIT)
- Own Python 3.11 env: `C:\Users\Asus\tools\chatterbox-py` (chatterbox-tts 0.1.7, torch 2.6.0+cu126, RTX 4060 8 GB).
  Kept separate so it can't break `docu-reel-py`'s torch. It needs `setuptools<81` (Perth's watermarker imports
  `pkg_resources`; without it every model dies with "'NoneType' object is not callable") — installed.
- Verified 2026-10-29: original model (≈3 GB, cached in `~/.cache/huggingface`) → 5.56 s line in a few seconds on CUDA;
  Whisper read it back word-for-word. Turbo and multilingual download their own weights on first use.
- `C:/Users/Asus/tools/chatterbox-py/Scripts/python.exe -I C:/Users/Asus/motion-studio/tools/say.py "<text>" out.wav`
  · `--ref voice.wav` (≈10 s clean reference) · `--turbo` (faster; tags like `[chuckle]`) · `--lang fr|es|hi|zh|…`
  · `--exaggeration 0.3–0.8 --cfg 0.3–0.6` (delivery intensity / pace). Models download from Hugging Face on first use.
- Clone a real person's voice only with that person's consent (the user's own voice, or a licensed voice actor).
  Every output carries Resemble's inaudible Perth watermark.
- When to use which voice engine: ElevenLabs (docu-reel, motionmaxxing) for hero work when a key is available;
  Chatterbox for free/local/unlimited drafts, other languages, or when the user wants no API; explainroo's Kokoro
  for explainroo projects.

## Captions & timings — faster-whisper (MIT)
- Installed 1.2.1 in `C:\Users\Asus\tools\docu-reel-py` (also WhisperX 3.8.6); `small.en` cached.
- `C:/Users/Asus/tools/docu-reel-py/Scripts/python.exe -I C:/Users/Asus/motion-studio/tools/transcribe.py <audio|video> words.json [model]`
  → `[{"w","start","end"}]`. Verified 2026-10-29: 15 s of narration → 41 words, text matched the script.
- It decodes with FFmpeg itself; faster-whisper's own loader fails in this env (PyAV `metadata_errors` mismatch).
- It merges sub-word tokens back into words ("open" + "-source" → "open-source"). Whisper writes numbers as digits
  ("Twenty five" → "25"): when captions must match the script's spelling, map words back to the script text and keep
  only Whisper's timings.
- Caption words in Remotion need `display: inline-block` (or real spaces) so lines wrap; verified in `VoiceDemo`.
- Word times drift 0.15–0.5 s. For captions that must land on the syllable, run wav2vec2 forced alignment
  (`humbl-voice-videos/engine/tools/align.py`). Multilingual: pass `large-v3` / `small` instead of `small.en`.
- Remotion pattern: `motion-studio` `VoiceDemo` — load `words.json` in `calculateMetadata`, colour each word by
  `frame / fps` against its start/end. SRT: build from the same JSON; burn in with FFmpeg `subtitles=` only when
  the platform needs hard subs.
- Check a generated voice-over: transcribe it and diff against the script — catches skipped or mispronounced words.
