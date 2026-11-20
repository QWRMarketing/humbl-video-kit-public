# HUMBL video kit

How we make the humbl.voice reels: a house style (colour-graded real footage, mid-frame captions, a few hand-built
motion pieces in HUMBL Azure), the Film 4 "Metered" pipeline that proves it, and the rules and tools so anyone on the
team can make the next one the same way. **Footage, renders and licensed audio are not in this repo** (see `TEAM_SETUP.md`).

## How the work is split

| Who | Owns |
|---|---|
| **Claude Code** | script and facts, voice and mix (and mastering), captions, card motion, the final render |
| **Kino agent** | the cut, motion on footage matched to the reference films, sourcing specific stock |
| **You** | taste: leave comments on the timeline in Kino; they are the source of truth for what to change |

## House rules (hard ones first)

1. **Captions only.** The only text on screen is the caption system (Heros bold + Instrument Serif italic, white, centred at
   49 % of the height). **No text in the top or bottom 20 %**: no tags, labels, sources or chyrons.
2. **Captions must not move.** Lay the whole phrase out from its first frame and fade each word in place
   (`Cap` in `kino/film4/founded.tsx`). A line that re-centres as words arrive reads as a glitch.
3. **Colour:** HUMBL Azure `#2E86FF` is the one accent. No red-dominant frames.
4. **Motion looks hand-made, not AI-made.** About 10 to 15 s of motion in a 65 s film, always on real footage plates (blurred,
   darkened), never on a flat page. Guardrails: `skills/motionmaxxing-house/house/humbl/GUARDRAILS.md`.
5. **Footage:** the thing the voice names, not a stand-in. Official and creator clips are fine; **no news-broadcast frames,
   channel logos or burned-in text, no feature-film scenes, no AI-generated imagery.** Stock rules: `skills/stock-picker/SKILL.md`.
6. **Cost:** never run Kino `fal` or `reapi` (they charge the owner). No Artlist *generation* without the owner's yes.
7. **Audio:** voice is locked before picture; music sits 10 to 19 dB under it; master every mix to **-14 LUFS, -1.5 dBTP**
   with two-pass loudnorm. Use only music you hold a licence for on the channel you post to.

## What is here

| Path | What |
|---|---|
| `kino/film4/` | the Film 4 composition (`App.tsx`, the caption/grade kit `founded.tsx`, `style.ts`) and the plan notes Kino and Claude Code wrote |
| `noir/film4/` | script versions, fact check, judge notes, audio processing and mix scripts, the motion pieces (`blocks/hook`, `blocks/metered`, `blocks/b24`, `blocks/m56`) |
| `noir/FRAMEWORK.md`, `noir/tools/halftone.py` | the motion framework and the halftone cut-out tool |
| `engine/tools/kino-founded-render.mjs` | renders a Kino project to mp4 locally |
| `skills/` | our additions to the `motionmaxxing` skill, and the `stock-picker` skill |
| `styles/FOUNDED_STYLE.md` | measurements of the @founded reels we match |
| `noir/film4/RESUME_v2.md` | where Film 4 stands and how to render v2 |

Start with `TEAM_SETUP.md`.
