#!/usr/bin/env python3
"""Make voice.mp3 for a project from script.txt.

  voice.py <project_dir>

With ELEVENLABS_API_KEY and HUMBL_VOICE_ID set, uses ElevenLabs (the real humbl.voice sound).
Otherwise writes a macOS `say` scratch voice so the edit can be built and swapped later.
Either way, pauses are tightened to the measured house rhythm (no gap longer than 0.45 s)
and the read targets ~200 wpm (say -r, or ElevenLabs speed 1.1).
"""
import json, os, subprocess, sys, tempfile, urllib.request
from pathlib import Path

TARGET_WPM = 200
SAY_RATE = 245  # say counts "$20 billion" as one word; this rate lands ~200 spoken wpm
MAX_PAUSE = 0.45

def eleven(text, out):
    key, voice = os.environ["ELEVENLABS_API_KEY"], os.environ["HUMBL_VOICE_ID"]
    body = json.dumps({
        "text": text,
        "model_id": os.environ.get("ELEVEN_MODEL", "eleven_multilingual_v2"),
        "voice_settings": {"stability": 0.4, "similarity_boost": 0.8, "style": 0.35, "use_speaker_boost": True, "speed": 1.1},
    }).encode()
    req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{voice}?output_format=mp3_44100_192",
                                 data=body, headers={"xi-api-key": key, "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=180) as r:
            Path(out).write_bytes(r.read())
    except Exception as e:
        raise SystemExit(f"ElevenLabs request failed: {e}")

def scratch(text, out):
    with tempfile.TemporaryDirectory() as d:
        aiff = Path(d) / "v.aiff"
        subprocess.run(["say", "-v", os.environ.get("SAY_VOICE", "Samantha"), "-r", str(SAY_RATE), "-o", str(aiff), text], check=True)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(aiff), "-ar", "44100", str(out)], check=True)

def tighten(path):
    """Clamp long silences to the house maximum."""
    tmp = Path(path).with_suffix(".tight.mp3")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", path, "-af",
                    f"silenceremove=start_periods=1:start_threshold=-45dB:stop_periods=-1:stop_duration={MAX_PAUSE}:stop_threshold=-45dB",
                    "-b:a", "192k", str(tmp)], check=True)
    os.replace(tmp, path)

def main(proj):
    proj = Path(proj)
    lines = [l.strip() for l in (proj / "script.txt").read_text().splitlines() if l.strip()]
    text = " ".join(l if l[-1] in ".?!," else l + "," for l in lines).replace(",,", ",")
    out = proj / "voice.mp3"
    (eleven if os.environ.get("ELEVENLABS_API_KEY") and os.environ.get("HUMBL_VOICE_ID") else scratch)(text, out)
    tighten(out)
    (proj / "words.json").unlink(missing_ok=True)  # force re-alignment
    words = len(text.split())
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(out)],
                               capture_output=True, text=True).stdout)
    print(f"{out}: {dur:.1f}s, {words / dur * 60:.0f} wpm")

if __name__ == "__main__":
    main(sys.argv[1])
