---
name: humbl-voice-videos
description: humbl.voice videos — make a finished humbl.voice-style vertical reel (Instagram Reels / Shorts / TikTok) from a topic, a script or a voiceover. Covers the script in the HUMBL voice, sourcing real photos/clips/logos, word-by-word captions, the white/black page system, the H badge, the typed serif name tag, photo collages, the HUMBL. end card and the halftone+RGB-fringe finish, rendered with Remotion. Use whenever the user says "humbl.voice video", "humbl voice reel", "make a reel/video like our reels", "in humbl.voice style", or hands over a script or voiceover and wants the video, even without naming this skill.
---

# humbl.voice videos

A Remotion engine reverse-engineered from all 47 humbl.voice reels. `STYLE.md` holds the measured spec
(caption mechanics, page types, sizes, timings, audio); read it once if you need to change the look. Don't re-derive it.

## Compute rules (ponytail: lazy about the solution, never about completeness)
- **Do only what was asked.** No extra versions or alternate cuts unless requested; say what you skipped.
- **Reuse before you build.** Reuse an existing project folder, its `words.json` (transcripts are cached) and assets from
  earlier projects (`cp` from `public/projects/*/img|clips`) before sourcing anything new. Never re-transcribe an unchanged voice.
- **One sourcing agent, one lean brief**, exact filenames, clips 3–8 s and ≤1080 px, temp files deleted. Don't fan out.
- **Check with stills, not renders.** `npx remotion still … --scale=0.3` at the frames in question; full render once at the end.
  For a finish-only tweak use `SKIP_RENDER=1 tools/finish.sh <slug>`.
- **Fix the root cause in the engine once** (`src/Reel.tsx`), not per project.
- **Never cut:** fact checks on load-bearing numbers, the legibility check, the loudness check.
- Concurrency is 3 in `remotion.config.ts`: 8 GB Macs are OOM-killed (exit 137) at 6.

## House rules (the user's standing preferences; they override STYLE.md and the defaults below)
- **Real, cinematic footage only.** Real people, places and events (interviews, news b-roll, keynotes, documentaries,
  the subject's own videos) with a film look. No stock-looking clips: no posed corporate stock, glowing networks, server-rack
  clichés or hooded hackers. Generic footage only when nothing real exists, and then cinematic (natural light, handheld, 24 fps look).
- **Video, not stills.** Every shot is moving footage. No photos, Ken Burns pans or `hero` photo pages; logos and the `quote`
  card are the only exceptions.
- **Every shot fills the 9:16 frame.** Never letterbox landscape footage (no `band` strips, no black bars). Source vertical
  clips first; when only landscape exists, use it as full-bleed `footage` and set `"focus":[x,y]` (percent) so the crop
  sits on the subject. Extract a frame, look at it, pick x so faces are never half cut. If no crop keeps the subject whole,
  find another clip. Exception: `band` shots whose on-screen text must read (see the jobs-flash lessons).
- **No camera movement.** Footage is static (engine default `zoom` is now [1,1]). No `punch`, `shake`, `kinetic`, `parallax`,
  `ramp` or slow zooms.
- **Headlines are plain humbl.voice text pages.** Punch lines go on `text` + `bg:"black"` with the normal white caption.
  No red words and no kinetic slam. Unspoken `title` lines take `"calm":true` (fade, no scale).
- **No SFX** unless asked.
- **No background music by default** (Oct 2026: a classical bed at −18 dB under the voice was inaudible on a phone, so the user
  had it removed; voice only). Add music only when asked. Then use a public-domain/CC classical recording (Satie, Chopin,
  Beethoven 5 I, Vivaldi "Winter" I, from Wikimedia/Musopen/Archive), sit it **about 10 dB under the voice**
  (musicDb = (voice LUFS − 10) − music LUFS, measured with `ebur128`), and check it is audible before delivering. If music is used,
  make it land: start on a downbeat at frame 0 and splice the final chords (`atrim` + 0.5 s `acrossfade` at a quiet passage,
  measured envelope, not guesses) so the last hit lands on the payoff line and rings through the end card.
- **Always end on the HUMBL. end card**, even when a production brief says "no static end card" (the user corrected this;
  `"endCard": false` exists in the engine but use it only if the user asks in chat for that reel).
- **Visual hook.** Frame 0 is the story's main person on camera (an Elon story opens on Elon), trimmed so the first frame
  is already strong. Not unrelated spectacle: the user cut a Starship-catch opener from the Musk reel ("put just elon video,
  remove that rocket video"). When the user's brief asks for 4–6 changes in the first 7 s, cut that fast; otherwise holding the
  person until the first claim is fine. A calm 4–7 word title naming the stake may sit on the hook shot
  (`"title":[{"text":…,"at":0,"size":84}],"calm":true,"captionY":0.78`) unless the brief says not to.
- **Screenshots, articles and tweets become black quote cards, never scroll recordings.** The user rejected moving
  screen recordings of TechCrunch/Infillion pages ("find a more engaging way of showing the screenshot"). Use
  `kind:"quote"`, `"bg":"black"`, `"calm":true` with the source's exact sentence (fetch it, quote verbatim, source + date line)
  and a `highlights` swipe timed to the spoken word (numeric `at` = absolute seconds from `words.json`).
- **Show the proof when the claim is spoken.** A tweet appears on the line that states its content ("He says lenders…"),
  not on "just tweeted this"; keep the speaker on screen until then.
- **Footage must literally match its line.** "Reported revenue" gets footage showing revenue (a news wall reading
  "74% revenue growth"), "pivoted to location data" gets a segment saying so ("Staying in the data biz"). The user flags
  vaguely related office b-roll as wrong. Two back-to-back clips from the same source/set read as no cut; vary the source.
- **Use the user's script verbatim.** Never rewrite, tighten or "improve" a script they hand over (the user: "Dont write the
  script, i have already given you the script"). Only split it into caption lines. A placeholder such as
  `[Put recent elon tweet]` means find the real item and show it on screen, not new narration.
- **Use whatever voice file the user sends** (their own recording, an ElevenLabs export, a WhatsApp .mpeg). Keep the previous
  voice and its `words.json` under `voices/` so switching back is one render.
- **Loudness: about 5% above −14 LUFS** (the user asked for +5%). `tools/finish.sh` applies `GAIN=1.05` plus a limiter by default
  (≈ −14.7 LUFS voice-only, peaks ≈ −1.2 dB); pass a different `GAIN` when the user asks for louder or quieter.

## Lessons from the jobs-flash build (the project lives in `~/humbl-reel/public/projects/jobs-flash/`)
- **Crop vs landscape:** crop 9:16 with the subject centred; if the subject moves too much or screen text would be cut, use `kind:"band"` full landscape (`aspect`, `bg:"black"`, `calm`, `captionY:0.7`). The user asked for this; it overrides "never letterbox" for those shots. News segments whose burned-in headline is the point (CNBC/Bloomberg/CBS lower thirds, stat walls) always go `band`.
- **Captions on footage** sit at y=0.74 with a dark rounded box and white 54 px text (engine already does this); never mid-frame over faces, never dark text on footage.
- **Look at frames across the whole used window** of every landscape clip before choosing `focus`. Thumbnails scaled to 16:9 hide the real position of faces in 4:3 or tightly framed clips; re-render a still after setting `focus` (Jensen and a PBS student needed two passes).
- **Worked example:** the jobs-flash project folder has the script, storyboard, source list, music splice recipe and (copyrighted) clips so the same reel can be rebuilt exactly.

## Lessons from the Foursquare and Musk AI-debt builds (Oct 2026; `public/projects/foursquare-zero`, `musk-ai-debt`)
- **Caption spellings vs spoken words:** keep the read words in `script_spoken.txt` ("forty billion dollars") and the on-screen
  spelling in `script.txt` ("$40B", "$600M", "$400M+", "1,600"). `align.py` aligns the spoken file; `make_plan.py` maps the display
  tokens onto it. Without the split, numerals mis-time whole lines.
- **Confirm a new voice file is the script.** Forced alignment places every token even on the wrong audio, so transcribe once
  (faster-whisper on ffmpeg PCM: `av.open` in this venv rejects file paths) and compare before re-timing.
- **On every voice swap re-time absolute numbers:** quote `highlights` `at` values and the music splice points (if music is used).
- **Hedge wording stays exact:** "reportedly", "he claims", "the sale price stayed private", "Reuters couldn't establish what
  'closed' meant". The captions and the Instagram caption keep the same hedges.
- **Footage agent briefs:** list already-used sources so they are not repeated, and say what each shot must literally show.
  Scroll recordings come back at 608×1080 and look soft; don't ask for them.
- Engine options added: `captionSize` (px, one-line captions), `quote` with `bg:"black"`/`calm` (no push zoom), storyboard
  `"endCard": false` (only on request), frame-snapped duration (no blank last frame), `GAIN` in `finish.sh`.

## Lessons from the Flam build (2026-10-30, Windows PC; `public/projects/flam-ad-that-learns`)
- **A celebrity / investor line gets a motionmaxxing insert, not a news clip.** The user rejected a news-anchor clip for
  "Shah Rukh Khan wrote a cheque" ("not the correct SRK clip ... use motionmaxxing and use SRK image and do some crazy motion
  graphics around it") and approved the result ("really good"). Recipe in `~/humbl-reel/mg/srk/` (index.html + NOTE.md):
  the person cut out (`docu-reel/engine/tools/cutout.py`, BiRefNet) on a yellow halftone disc, real investor names on paper
  cheques, the round's stamp counting to the real total, his cheque written on the spoken word, ~4 s at 1080x1920, rendered
  with motionmaxxing `render.mjs` (set `CHROME_PATH` to Chrome on this PC) and dropped in as `footage` with `captionY` ~0.87.
  Keep word frames in one `W` object so a voice swap is a one-line re-time. Amounts that were not disclosed say "Undisclosed".
- **Use the person's photo the user sends** ("USE THIS IMAGE") even if small; upscale with Lanczos + light unsharp, never an
  AI upscaler on a real face. Commons photos are fallbacks (credit the licence).
- **Stock goes through the Artlist stock MCP** (`artlist-stock`: `stock_add_need` -> pick from artlist.io search -> the
  user clicks Download HD -> `stock_ingest`). Search pages render only with the Browser pane visible
  (`mcp__ccd_view__show_pane` "preview"). Check `~/docu-reel/stock-library/artlist/footage` first: an already-licensed master
  often fits (the instant-photo hands clip covered "childhood photographs").
- **Stills catch trims:** sponsor/intro cards (Turbostart's first ~4 s), demo text colliding with the caption ("Noise
  Cancellation"), near-black UI windows. Check every footage shot's frame before the full render.
- **Progress:** the user asked for an update every 10 minutes on long builds.

## Setup (once per machine)
```bash
W=~/humbl-reel                                   # or the user's chosen folder
cp -R ~/.claude/skills/humbl-voice-videos/engine "$W" && cd "$W" && npm install
python3 -m venv .venv && .venv/bin/pip install faster-whisper numpy torch torchaudio
```
If `$W` already exists with `node_modules`, skip this.

**On the Windows PC** (run everything from Git Bash): `python`/`python3` are Store stubs, so create the venv with
`py -m venv .venv` and call `.venv/Scripts/python` wherever this file says `.venv/bin/python`. There is no macOS `say`:
for a scratch voice use the `voice-and-captions` skill (Chatterbox) and save it as `voice.mp3`. ffmpeg, node and yt-dlp are installed.
`export PYTHONUTF8=1` before the Python tools, or scripts with €, — or curly quotes are read as cp1252. Workspace is set up at
`~/humbl-reel` (torch CPU build; align, plan, stills, `finish.sh` and loudness all verified 2026-10-30).

## Workflow
1. **Script.** If the user gives one, use it word for word (see House rules). Otherwise write it with the `anticipation-script-humbl-voice` skill
   (big-contrast hook, "Meet <name>", numbers, ~150 words, optional "Comment <WORD>" CTA). Quick-verify the load-bearing facts
   with web search. Save as `public/projects/<slug>/script.txt`, **one caption line of 3–7 words per line**, plus
   `script_spoken.txt` (same lines, numbers written as read) whenever captions show numerals.
2. **Voice.** Prefer the voice file the user sends: `ffmpeg -i <file> -ar 44100 -b:a 192k public/projects/<slug>/voice.mp3`.
   With no file yet, build on a scratch voice, say so, and ask for their recording when delivering.
   Else `.venv/bin/python tools/voice.py public/projects/<slug>` (ElevenLabs if `ELEVENLABS_API_KEY`+`HUMBL_VOICE_ID`, else a scratch
   `say` voice: `SAY_VOICE="Reed (English (US))"`). Do not clone voices.
3. **Lines.** For a real recording, first `.venv/bin/python tools/align.py public/projects/<slug>`: it forced-aligns script.txt
   to the voice (≈30 ms; Whisper drifts 0.15–0.5 s and captions visibly lag). Then `.venv/bin/python tools/make_plan.py public/projects/<slug>` gives `lines.txt` (L0, L1, …) with times. The
   script's spelling is what shows on screen.
4. **Assets** (start in the background as soon as the script is locked): one agent, filenames from the storyboard you're about to
   write. Wikimedia/press for people and logos (transparent PNG), `yt-dlp --download-sections` for real footage (news, interviews, the subject's own site), Pexels only as a cinematic last resort.
   Ask for vertical where it exists and for subject position in landscape clips (see House rules). Music goes in the same brief only if the user wants music.
5. **Storyboard** `storyboard.json`: about one shot per line, so the picture changes every ~2 s. See `examples/figma.storyboard.json`; `examples/musk-ai-debt.storyboard.json` (tweet quote cards, Elon-only hook, band news shots, no music) and `examples/foursquare-zero.storyboard.json` (black quote cards for articles, band stat walls) are the current house style.
   Anchors: `"L3"`, `"L3:w2"` (a word in the line), or seconds. Kinds and when the reels use them:
   - `footage` (almost every shot): full-bleed clip with `focus` for landscape sources, optional `logo` that wipes up, `trim`, `rate`.
   - `text` with `bg:"black"`: punch lines and numbers alone.
   - `hero`: a landscape photo on white, optional typed `tag` (italic serif + arrow) for introducing a person.
     It finishes typing within half the shot, but give it at least ~1 s.
   - `collage`: portraits popping in a staircase with labels that act as captions. Labels must match spoken words.
   - `band` (letterboxed strip; `aspect`, `calm`): only for shots whose on-screen text or subject a 9:16 crop would cut (see jobs-flash lessons). `logo` (centred logo, white or black), `chart` (line chart card).
   - `loop`: three round nodes (`items` with `src`, `label`, `at`) and `beats` (`text`, `at`): each beat punches a big keyword
     and draws the next arrow; after the third, $ coins circle the loop. For circular-money / "each other's X" lines.
   - Hook (first ~4 s): cut every 0.7–1 s on real footage (no punch/flash, see House rules).
   - Never reuse a clip or image within one reel: extend the previous shot or source a new one.
   - `quote`: the source's verified sentence, `highlights` swipe a yellow marker on cue. Proof beats stock footage. For this user
     always `"bg":"black","calm":true` (tweets, articles, filings, blog posts).
   - Punch lines: `"kinetic":true` (92 px slam-in caption), `"red":[words]`, `"shake":true` for the heaviest line.
     `text` cards can carry their own unspoken `title` lines (CTA). Storyboard `"tail"` adds room after the last line.
   - Loop extras: `nodes` (`icon:"person"|"you"`, `logo:true`), explicit `arcs`, `coins` (`kind:"bill"`, `stop`, `floats`,
     `sfx` clink per pass), `short` (all red), `alarm` (one node rings). Use it as a motif: set up, break, then put YOU in it.
   - Footage polish: storyboard `"grade":true` (one dark money-green look), `"move":"parallax"` on stills,
     `"ramp":{"at","from","to"}` speed ramps that land the slow part on the key word.
   - Sound: storyboard `"sfx":[{src, at, until?, db}]`. Whooshes on section cuts, a hit on the heaviest word, silence before
     the last line. Cut the music so its climax lands on the peak line (measure the track's envelope, don't guess).
   - Captions fail on bright footage: set `"dark":true` or move them with `captionY`.
6. **Plan + check.** Re-run `make_plan.py`. Fix every MISSING/SHORT it prints. Render stills of **every landscape-sourced shot** (to check the
   crop keeps faces whole) plus the risky moments (white UI, logos under captions) and read them.
7. **Render.** `tools/finish.sh <slug>` writes `out/<slug>.mp4` at 1080×1920. Verify: `ffmpeg -i out/<slug>.mp4 -af ebur128=peak=true -f null -`
   should give about −14 to −13.7 LUFS (GAIN 1.05) and peak ≤ −1 dB. Check a 1 fps contact sheet, and scan for stray white frames at cuts
   (`signalstats` YAVG > 140 outside white pages and bright real footage; the engine's Sequence rounding is fixed, so any hit is a real bug). Deliver with SendUserFile.
8. **Report** what's a stand-in (scratch voice, substituted clips) and what's copyrighted (YouTube/press footage needs replacing or licence before posting).
9. **Instagram caption.** The user asks for one after each reel; offer it with delivery. Shape: the hook contrast in line one,
   3–4 short paragraphs retelling the beats with the video's exact hedges, a closing question CTA with 👇, a `Sources:` line
   naming the primary sources with dates, a `Music:` credit line only if the reel has music (licence-required credit), then about
   8 hashtags ending with `#humblvoice`.
