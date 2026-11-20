# HUMBL house style: the workflow and the reasons

Built on Film 4 "Metered" (the Anthropic IPO reel, 76.8 s, 9:16). Everything here was learned by making it and having the
account owner reject or approve it. When a rule and your taste disagree, follow the rule and say so in your reply.

## 1. The look

- **Base:** the @founded reels, measured in `styles/FOUNDED_STYLE.md`: median shot 0.67 to 0.85 s, hard cuts on word onsets, shots
  already moving at frame 1 (slow push 1.00 to 1.05, alternating direction), captions of 2 to 5 words.
- **Grade:** low-key and warm. Blacks lifted to about 0.06, highlights held near 0.65, so white type is always the brightest thing.
  One grade for every shot (`Shot` in `founded.tsx`). Finish on top: static scanlines, grain, a faint RGB fringe on type.
- **Type:** TeX Gyre Heros Bold for key words, Instrument Serif Italic for connecting words (`assets/fonts/`). One boxed key phrase
  per film at most, in Azure.
- **Colour:** HUMBL Azure `#2E86FF` only. The @founded red is replaced everywhere.
- **Our own mark on top of @founded:** a few designed pieces (halftone cut-outs, UI cards, logo cards, counters) in Azure on footage
  plates. They are the part nobody else's reels have. Keep them to 10 to 15 s per 65 s.

## 2. Who does what

| Owner of the step | Does |
|---|---|
| Claude Code | script, fact check, voice, mix and master, captions, card motion, local render |
| Kino's agent | picture cut and its rhythm, motion on footage matched to reference films, finding stock. Brief it to use its own skills (video-style-reference, add-b-roll-over-dialogue, color-grading, youtube-research), not hand-written steps |
| A human | taste, via timeline comments in Kino |

## 3. Workflow (in order)

1. **Script** with `skills/anticipation-script-humbl-voice` (hook, anticipation, shareability). Fact-check every number against its
   source before voice (`noir/film4/FACTCHECK.md` shows the format). Keep it short: long scripts were rejected.
2. **Voice.** Artlist voice "Gloom" on Eleven v3, PRO_STUDIO, English (American), then 1.2x in post. Place pauses logically for
   impact (`noir/film4/audio/vo_paced.py`), cut with silence detection and 10 ms crossfades, change tempo with rubberband (formants
   kept), master two-pass. **Do not cut on ASR word times and do not hard-duck**: both caused audible glitches.
3. **Lock the voice.** Everything after is timed to it. Word times come from `faster-whisper` plus the script (`audio/cap_align4.mjs`).
4. **Stock board** (section 4) and owner approval.
5. **Kino cut.** The voice is the A-roll; inserted footage is muted. Check the effective transcript is unchanged afterwards.
6. **Captions** from `kino/film4/founded.tsx` (`Cap`, `Slate`, `Card`, `Count`, `Finish`). Check stills at the caption band for every
   bright or busy shot; dim the plate (`dim`) or reframe rather than move the caption.
7. **Motion pieces** (section 5), rendered to mp4 and imported as media.
8. **Review loop.** The owner leaves timeline comments in Kino. Fix, reply on the comment saying what changed, resolve it. Read all
   comments again before saying you are finished: new ones arrive while you work.
9. **Music and SFX** (section 6), master, mux.
10. **Render** locally with the bridge, check a contact sheet (one frame every 1.5 s) and the cuts, make a phone copy under 30 MB to send.

## 4. Footage and stock

- Every named person, company, product, place, number and document gets its receipt (the exact thing) or a built card. Generic
  stock is allowed only inside one metaphor world and only on a word of that world.
- Banned as mood: skylines for a country, smiling teams, AI brains and glows, binary rain, handshakes, lightbulbs, globes, arrows.
- Sources: official channels (Anthropic, Amazon/AWS, Google, Microsoft, Nvidia, Nasdaq), creator uploads (YouTube creator clips are
  fine), NASA and government media (public domain; no logos), licensed stock. **Never** news-broadcast frames or chyrons, burned-in
  subtitles, watermarks, a stock actor passed off as a real person, or an AI image passed off as a real person, event or document.
- **AI images (allowed from 20 Nov 2026, owner's decision):** generated characters, scenes, objects and backgrounds are fine as
  material for motion pieces, made with GPT Image through the Artlist MCP and always put through the house treatment. Rules and
  limits: `skills/motionmaxxing/house/humbl/GUARDRAILS.md` section 6.
- **Famous film scenes (allowed from 20 Nov 2026, owner's decision):** a recognisable scene can carry context or a metaphor the way
  the Rocky reference reel does. Rules: the audience must read it as *the film* (a famous scene, not an obscure clip standing in for
  a real event, which is why the Blackhat clip was pulled from Film 4); about 2 s per clip; graded like everything else; film and
  studio listed in the credits. Risk to know: this is not licensed footage, and studios can claim, mute or block a reel on Instagram
  and YouTube. For a client reel or an ad, ask the owner first.
- **The stock gate:** entity sheet, 2 to 3 candidates per span, an independent judge subagent scores them (it sees only the line, the
  candidates and `skills/stock-picker/SKILL.md`), then show a contact sheet with a keep/cut table. Build motion only after approval.
  We skipped this once (a Wall Street street-sign photo, a generic CPU) and the whole piece was rejected.
- 9:16: vertical-native first. Landscape clips get a full-height pan that tracks the subject, faces with the eyes 25 to 32 % down the
  frame and clear of the caption band (44 to 54 %).

## 5. Motion pieces

- Guardrails: `skills/motionmaxxing/house/humbl/GUARDRAILS.md` (12 rules plus a "human-made check" a judge applies).
- Always on a footage plate (blurred, darkened, slow drift), never a flat page, never black. No text of their own; the caption carries
  the words. Figures inside a piece sit in the 20 to 80 % band and must be the figure being spoken.
- Build as layered HTML with named layers and animate with the seek-safe runtime in `skills/motionmaxxing/runtime`. Copy that
  folder into a block as `runtime/` (the scene pages expect `./runtime/`). Render with `CHROME_PATH` set.
- Photos print as halftone (`noir/tools/halftone.py`) with cut-outs from rembg. Use official logos unrestyled.
- Approved references to match, in `noir/film4/blocks/`: `b24` (Azure halftone Dario, "choose a cloud" UI card, logo cards),
  `hook` (freeze to halftone with live cut-outs, then a $4.6B to $900B counter behind the dancers), `metered` (a real kWh meter whose
  last drum rolls once per spoken word), `m56` (revenue jump, seven buyers).
- **Rejected, do not repeat:** vox-style paper collage; floating GPUs on a blue grid (generic AI, no people, too dark and empty);
  white-page blocks; text on top of logos; black screens in the middle of a film; stacked blue effects (keep it basic and simple).

## 6. Audio

- Voice stem is locked first. Music is cut to the picture: lift on the turn line, a drop on the money beat, a hush before the reveal,
  fade after the last word. Check the beat grid (`earshot timeline` with a cue file, see `noir/film4/audio/score/cues.json`).
- Music at 10 to 19 dB under the voice, sidechain-ducked gently (threshold 0.03, ratio 3, attack 25 ms, release 600 ms).
- SFX are subtle and few: soft whoosh on cuts, a deep soft impact on the money slam and the last line, a short riser into the turn,
  quiet ticks for a counter. Levels around -11 to -27 dB peak. "Clean, subtle, luxury; less is more."
- Master: two-pass linear `loudnorm` to -14 LUFS, true peak -1.5 dB. Scripts: `noir/film4/audio/mix_power.py`.
- **Licences:** Artlist (SFX/music, from your own plan, inside your videos only), Epidemic Sound (licensed WAV from your own account;
  a YouTube rip is for previewing only). Never ship commercial film scores (we rejected "Odysseus").

## 7. Cost and tool rules

- Artlist image generation for motion-piece assets is approved (say the credit cost before each batch). Kino `fal` / `reapi`, and
  generated video, voice or music, stay off limits unless the account owner says yes for that task.
- Never drive artlist.io in a browser (its terms forbid automation); use the Artlist MCP.
- Do not push into or modify third-party repos; vendored copies in `skills/` keep their licences.

## 8. Where the details live

| Need | File |
|---|---|
| the caption, grade, card and counter kit | `kino/film4/founded.tsx` |
| how Film 4 was cut and why | `kino/film4/plan/*.md`, `noir/film4/*.md` |
| @founded measurements | `styles/FOUNDED_STYLE.md` |
| Edo pack (4:3 case-file look) and its reel machine | `edo/`, `skills/docu-reel` |
| Metromedia-style engine, templates, kit | `engine/`, `skills/docu-reel` |
| music tools | `skills/music-production`, `skills/earshot`, `skills/real-sound` |
| the repos our taste comes from, and how to use them | `docs/REPOS.md`, `docs/research/DIGEST.md`, `DIGEST2.md` |
| breaking down a reference video before copying its look | `skills/rea-video` (setup in `TEAM_SETUP.md` 4b) |
| research behind the stock rules | `study/research/` |

## 9. What a teammate must bring (not in this repo)

Footage and renders (live in Kino or on disk), your own Artlist plan and Epidemic licence, ElevenLabs/Artlist sign-in for voice,
Kino access to the team project, the Akira Expanded font if you use the Metromedia look (licence is not redistributable here),
and Chrome/FFmpeg/Node installed.
