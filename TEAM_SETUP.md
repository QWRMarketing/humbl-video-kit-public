# Team setup

Windows 11 and PowerShell are what this was built on. Do these once.

## 1. Skills for Claude Code

```powershell
git clone https://github.com/Tejashmakwana/motionmaxxing $HOME\.claude\skills\motionmaxxing
cd $HOME\.claude\skills\motionmaxxing
git apply <repo>\skills\motionmaxxing-house\house-pack.patch
xcopy /E /I <repo>\skills\motionmaxxing-house\house house
mkdir $HOME\.claude\skills\stock-picker; copy <repo>\skills\stock-picker\SKILL.md $HOME\.claude\skills\stock-picker\
```

The house pack (`house/humbl/GUARDRAILS.md`, the "House packs" pointer in `SKILL.md`, our verdicts in `taste/verdicts.md`)
is ours; the rest of `motionmaxxing` is upstream (Apache-2.0).

## 2. Music tools (optional, for scoring or reviewing audio)

```powershell
git clone https://github.com/owoevan-dev/music-skill C:\tools\music-skill      # MIT, writes music as notes, CC0 sound banks
python -m venv C:\tools\mw\.venv                                              # Python 3.12 works; 3.14 uses a different pinned NumPy
C:\tools\mw\.venv\Scripts\python -m pip install -r C:\tools\music-skill\skills\music-production\requirements.txt pillow
C:\tools\mw\.venv\Scripts\python C:\tools\music-skill\skills\music-production\scripts\bootstrap.py --runtime C:\tools\mw\.runtime --config C:\tools\mw\local-config.json
C:\tools\mw\.venv\Scripts\python C:\tools\music-skill\skills\music-production\scripts\fetch_soundbanks.py --config C:\tools\mw\local-config.json --runtime C:\tools\mw\.runtime --output C:\tools\mw\local-config.studio.json --only orchestra
uv tool install "earshot[mcp] @ git+https://github.com/Leonxlnx/earshot"       # MIT, listens to audio and critiques it
earshot doctor --fetch                                                        # ~1.1 GB of models, CPU only
```

Copy `skills/music-production`, `skills/earshot` and `skills/real-sound` from those repos into `~/.claude/skills`.
Keep about 12 GB free for the banks. Keep the runtime path short (Windows path limit).

## 3. Python for the motion and audio scripts

`numpy, opencv-python, pillow, scipy, soundfile, librosa, faster-whisper, rembg (birefnet-general), onnxruntime, torch`.
Run scripts with `python -I`. **Cut-outs on CPU are heavy** (BiRefNet at 1080x1920 used a lot of memory): run
`noir/film4/blocks/hook/live_masks.py` alone, nothing else open, or downscale first.

## 4. Kino and rendering

Add the Kino MCP server and open the team project. Render a project locally with the bridge
`engine/tools/kino-founded-render.mjs`: it cuts each `<Shot>` window into a clip and needs single-line `<Shot .../>`
elements, 36-character media ids, and a `media_files.json` (media id to local file) next to the project. Then:

```powershell
npx remotion render kino-founded/film4/src/index.ts Reel out/film4_raw.mp4 --public-dir=<public-dir> --concurrency=4 --timeout=180000 --codec=h264 --crf=16 --muted
```

Mux the mastered mix onto it with ffmpeg. `media_files.json` is not committed because it holds one machine's paths:
rebuild it from your Kino media. The state of Film 4 and what is left to render is in `noir/film4/RESUME_v2.md`.

## 5. Paths

The scripts were written on one PC and contain `C:/Users/Asus/...`. Before running, search for `C:/Users/Asus` and point
those at your folders (11 files). Footage, renders and audio live in Kino or on disk, never in this repo.

## Licences and audio

- **Music and SFX are not in the repo.** Film 4 uses Epidemic Sound "The Power of One" (Gavin Luke) and Artlist SFX:
  you need your own plan, and the licensed WAV, not a YouTube rip, before you post.
- "Odysseus" (Goransson, *The Odyssey* OST) is a commercial film score with no licence: do not ship it.
- Third-party tools: `motionmaxxing` Apache-2.0, `music-skill` MIT (Surge XT inside it is GPL-3.0), `earshot` MIT.
