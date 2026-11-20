# Team setup

Built and run on Windows 11 with PowerShell. **Status: written from the machine that made Film 4; it has not been run from scratch on
a clean machine.** The first teammate to install should fix any gap they hit and push the fix.

## 0. Prerequisites

Claude Code, Node 20+, Python 3.12 (`uv` is easiest), FFmpeg on PATH, Google Chrome, the Kino desktop app with access to the team
project, an Artlist plan, and an Epidemic Sound licence for music.

## 1. Get the repo and install the skills

```powershell
git clone https://github.com/QWRMarketing/humbl-video-kit; cd humbl-video-kit
Copy-Item skills\* $HOME\.claude\skills -Recurse -Force      # overwrites same-named skills: back yours up first
Copy-Item .mcp.json.example .mcp.json                         # Kino + Artlist MCP, no secrets inside
```

Open Claude Code in this folder (`CLAUDE.md` loads). Sign in to Artlist when asked; keep the Kino app open on the team project.

## 2. Render engine

```powershell
cd engine; npm ci
Copy-Item ..\assets\fonts\* public\fonts\ -Force               # create public\fonts first if missing
$env:CHROME_PATH = "C:\Program Files\Google\Chrome\Application\chrome.exe"
```

Motion pieces (`noir/film4/blocks/*/index*.html`) expect `./runtime/`: copy `skills/motionmaxxing/runtime` into the block folder
as `runtime/`, then render with `skills/motionmaxxing/scripts/render.mjs` (see that skill's `SKILL.md`).

## 3. Python for the scripts

Python 3.12 venv with: `numpy opencv-python pillow scipy soundfile librosa faster-whisper rembg onnxruntime torch`. Run scripts with
`python -I`. **Cut-outs on CPU are heavy** (BiRefNet at 1080x1920 used a lot of memory): run `noir/film4/blocks/hook/live_masks.py`
alone with other apps closed, or downscale first.

## 4. Music tools (optional)

```powershell
git clone https://github.com/owoevan-dev/music-skill C:\tools\music-skill      # for the sound-bank installer scripts
python -m venv C:\tools\mw\.venv
C:\tools\mw\.venv\Scripts\python -m pip install -r skills\music-production\requirements.txt pillow
C:\tools\mw\.venv\Scripts\python skills\music-production\scripts\bootstrap.py --runtime C:\tools\mw\.runtime --config C:\tools\mw\local-config.json
C:\tools\mw\.venv\Scripts\python skills\music-production\scripts\fetch_soundbanks.py --config C:\tools\mw\local-config.json --runtime C:\tools\mw\.runtime --output C:\tools\mw\local-config.studio.json --only orchestra
uv tool install "earshot[mcp] @ git+https://github.com/Leonxlnx/earshot"
earshot doctor --fetch                                                         # ~1.1 GB of models, CPU only
```

Keep about 12 GB free for sound banks and a short runtime path (Windows path limit).

## 4b. Reference breakdowns with rea-video (optional)

```powershell
uv tool install "rea-video[ocr] @ git+https://github.com/JuneYaooo/rea-video" --python 3.12
$env:PYTHONUTF8 = "1"                                   # needed on Windows: its help text is Chinese and crashes cp1252 consoles
rea-video decompose ref.mp4 -o refs/rea/NAME --no-vlm --lang en --no-stems
rea-video summary refs/rea/NAME/breakdown.json
```

It reports, shot by shot, how a video was made, plus caption timing and style, cut rhythm and audio. With no vision model
configured (`--no-vlm`), Claude Code does the visual review itself (`rea-video review`, then `apply-review`; see the skill).
Put what recurs into `docs/references/`, not the reference videos themselves. `--no-stems` skips the heavy audio separation.

## 4c. AI images through your own ChatGPT account (optional)

```powershell
npm i -g @openai/codex
codex login                 # sign in with ChatGPT in the browser window (Plus or higher)
codex features list         # image_generation must say true
```

Then, from Git Bash in the repo: `scripts/gpt_image.sh out/meter.png "a vintage brass electricity meter, three-quarter view" --transparent`.
About 1 to 2 minutes per image. If it says a model "is not supported", your Codex config names an old model: the script passes a
current one (`GPT_IMAGE_AGENT_MODEL`, default `gpt-6-luna`). Rules for what may be generated: `CLAUDE.md` 4b.

## 5. Render a Kino project

The bridge `engine/tools/kino-founded-render.mjs` cuts each `<Shot>` window into a clip. It needs single-line `<Shot .../>` elements,
36-character media ids, and a `media_files.json` (media id to local file) beside the project. Build that file from your own Kino
media; it is not committed (machine paths). Then:

```powershell
npx remotion render kino-founded/film4/src/index.ts Reel out/film4_raw.mp4 --public-dir=<public-dir> --concurrency=4 --timeout=180000 --codec=h264 --crf=16 --muted
```

Mux the mastered mix on with ffmpeg. Where Film 4 stands: `noir/film4/RESUME_v2.md`.

## 6. Paths on the original machine

Scripts and docs mention `C:/Users/Asus/...`. Search the repo for that and point it at your folders before running.

## 7. Licences

- Outside tools and their licences: `THIRD_PARTY.md`.
- Music and SFX are not in the repo. Film 4 uses Epidemic Sound "The Power of One" (Gavin Luke) and four Artlist SFX (titles in
  `docs/STYLE_RULES.md` section 6). Use the licensed WAV from your own account, not a YouTube copy, before you post.
- Do not ship commercial film scores.
