# The repos behind our taste and workflow

What each outside repo gave us, where it lives, and what its licence lets us do. "In repo" means a copy is in this repository.
"Clone" means run `scripts/get_research_repos.ps1`, which downloads it into `research/` (ignored by git) for reading.
Our own notes on all of them, filtered for 9:16 docu reels, are `docs/research/DIGEST.md` and `DIGEST2.md`: read those first.

## Making the video

| Repo | What we use it for | Licence | Where |
|---|---|---|---|
| [Tejashmakwana/motionmaxxing](https://github.com/Tejashmakwana/motionmaxxing) | motion pieces: seek-safe runtime, measured eases, render and review scripts | Apache-2.0 | in repo: `skills/motionmaxxing` (+ our house pack) |
| [SallyRS/video-director](https://github.com/SallyRS/video-director) | workflow: style-frame A/B options first, then storyboard, motion spec, render checks | MIT | in repo: `skills/video-director` (text only; its bundled UI sounds are left out) |
| [JuneYaooo/rea-video](https://github.com/JuneYaooo/rea-video) | break a reference video down shot by shot before copying a look | Apache-2.0 | in repo: `skills/rea-video`; CLI installs from upstream |
| [owoevan-dev/music-skill](https://github.com/owoevan-dev/music-skill) | write original music as notes, CC0 sound banks | MIT (Surge host GPL-3.0) | in repo: `skills/music-production` |
| [Leonxlnx/earshot](https://github.com/Leonxlnx/earshot) | listen to a mix: sync to cues, loudness, critique; `real-sound` soundtrack process | MIT | in repo: `skills/earshot`, `skills/real-sound` |

## Taste and design language

| Repo | What we take from it | Licence | Where |
|---|---|---|---|
| [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | the anti-slop rules: one system, one hero, accent budget, real photos and real UI | MIT | in repo: `skills/design-taste-frontend` (text only) |
| [madebymustafa/design-taste](https://github.com/madebymustafa/design-taste) | 24 small style skills (quiet-luxury, cinematic-motion, taste-motion, taste-typography, taste-color...) | MIT | in repo: `skills-optional/design-taste` (install only the ones you want) |
| [paper-design/shaders](https://github.com/paper-design/shaders) | halftone, grain, dithering and paper-texture parameters | Apache-2.0 | clone |
| [ibelick/motion-primitives](https://github.com/ibelick/motion-primitives) | text and number reveal mechanics, timings | MIT | clone |
| [Hyperiux-Immersion-Labs/hyperiux-components](https://github.com/Hyperiux-Immersion-Labs/hyperiux-components) | block-reveal timings (the grey-block words) | MIT | clone |
| [marvkr/better-design](https://github.com/marvkr/better-design) | card shadows and UI-card construction | MIT | clone |
| [ui-layouts/ui-layouts](https://github.com/ui-layouts/ui-layouts) | layout patterns | MIT | clone |
| [akaieuan/trickle-UI-kit](https://github.com/akaieuan/trickle-UI-kit) | UI kit reference | MIT | clone |
| [DavidHDev/canvas-ui](https://github.com/DavidHDev/canvas-ui) | canvas effects, **reference only** | MIT + Commons Clause (no selling the software) | clone |
| [superdesigndev/superdesign](https://github.com/superdesigndev/superdesign) | design-agent workflow, **reference only** | mostly AGPL-3.0: do not copy code into our work | clone |
| [lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | motion references, **reference only** | docs are CC BY-NC (non-commercial) | clone |
| [ui-layouts/cursify](https://github.com/ui-layouts/cursify) | cursor effects, **look only** | no licence file: do not copy anything | clone |

The director workflow we follow is [SallyRS/video-director](https://github.com/SallyRS/video-director) (the owner's pick, 20 Nov 2026):
brief and script first, 2 to 3 direction options as still frames, a storyboard to pin notes on, a motion spec with a named move,
timing and easing for every change, then render checks. Its build step assumes HyperFrames; we build with the motionmaxxing
runtime and Kino instead, and keep its planning steps.

## How the taste layer is used

1. Before any new look or motion piece, read `docs/research/DIGEST.md` (rules cited to the repos above) and
   `skills/motionmaxxing/house/humbl/GUARDRAILS.md`.
2. Show 2 to 3 style frames in our colours and let the owner pick (the `video-director` flow) before animating anything.
3. Break down any outside reference with `rea-video` first; record what recurs in `docs/references/`, not the video.
4. Borrow mechanics and measurements, never another brand's assets, layouts or frames.

## Not in this repo

`motion-studio` and `shader-forge` (local Remotion/shader workspaces on the original machine) and the Akira Expanded font.
Ask before relying on them.
