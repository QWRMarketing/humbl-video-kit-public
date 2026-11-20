# HUMBL video kit

Everything needed to make humbl.voice reels in one consistent house style: colour-graded real footage, mid-frame captions, a few
hand-built motion pieces in HUMBL Azure, clean mastered audio. It holds the rules, the skills, the render engine, the Film 4
"Metered" pipeline that proves it, and the tools we use to listen to and score audio.

**Start here:** `TEAM_SETUP.md` to install, then open Claude Code in this folder. `CLAUDE.md` loads automatically with the hard rules;
`docs/STYLE_RULES.md` has the workflow and the reasons behind each rule.

Footage, renders and licensed audio are **not** in the repo (see "What you bring" in `docs/STYLE_RULES.md`).

## Layout

| Path | What |
|---|---|
| `CLAUDE.md`, `docs/STYLE_RULES.md` | the rules and the editing workflow |
| `docs/RUNLOG_TEMPLATE.md`, `docs/runs/` | log each video's timings and rework; `film4_baseline.md` is the comparison |
| `skills/` | full copies of the skills we use; copy them to `~/.claude/skills` |
| `skills/motionmaxxing` | motion-graphics skill (upstream Apache-2.0) **with our house pack**: `house/humbl/GUARDRAILS.md` |
| `skills/stock-picker`, `docu-reel`, `humbl-voice-videos`, `anticipation-script-humbl-voice` | our stock rules, the Metromedia/Edo engine skill, the humbl.voice video and script skills |
| `skills/design-taste-frontend`, `video-director`, `skills-optional/design-taste` | the taste layer: anti-slop design rules, the style-frames-first workflow, 24 optional style skills |
| `docs/REPOS.md`, `docs/research/`, `scripts/get_research_repos.ps1` | every outside repo we learned from, our digests of them, and a one-command downloader |
| `skills/humbl-motion`, `docs/MOTION_TASTE.md` | the house motion skill and its taste guide: what device fits which line, timing numbers, frame and motion checklists, distilled from the design repos |
| `templates/motion/` | fill-in motion pieces (cut-out on a stage, framed print, document with highlighter): edit `CFG`, render, drop in Kino |
| `scripts/gpt_image.sh`, `skills/image-prompt-builder` | generate images through your own ChatGPT account, with prompts built from the 13-axis formula |
| `docs/references/` | notes on reference videos the owner picked: what each does, devices to borrow, where they conflict with our rules |
| `skills/rea-video` | break a reference video down shot by shot (how it was made, captions, cut rhythm, audio) before we copy a look |
| `skills/music-production`, `earshot`, `real-sound` | write music as notes, listen to and critique audio, build soundtracks from real recordings |
| `engine/` | Remotion render engine, templates, tools (incl. the Kino to mp4 bridge, Artlist stock MCP), CC0 textures and icons |
| `edo/` | the Edo reel machine: its skills, house guide, tooling (text only, no reels) |
| `kino/film4/` | the Film 4 composition, the caption/grade kit `founded.tsx`, and the plan notes |
| `noir/film4/` | Film 4 scripts, fact check, voice and mix scripts, the motion pieces (`blocks/`) |
| `styles/`, `study/` | measurements of the reference reels and the research behind our stock rules |
| `assets/fonts/` | the caption fonts we may redistribute (`FONTS.md`) |
| `.mcp.json.example` | Kino and Artlist MCP template (no secrets) |
| `THIRD_PARTY.md` | where each outside tool comes from and its licence |

## The idea in one paragraph

Claude Code writes the script, the voice, the captions and the card motion; Kino's agent does the cut and finds footage; people give
taste through timeline comments. Stock is always the exact thing the voice names, text is captions only, motion is rare and
hand-made, audio is mastered to -14 LUFS. Film 4 shows all of it end to end.
