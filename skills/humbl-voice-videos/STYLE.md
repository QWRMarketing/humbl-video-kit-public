# humbl.voice reel style, reverse-engineered

Measured from all 47 reels (2026-06-09 → 2026-10-09). The values here are what the engine in `src/Reel.tsx` and `tools/` uses.

## Format
| | Measured |
|---|---|
| Canvas | 9:16, delivered 1440×2560 (newer ones 1080×1920), 30 fps |
| Length | median 49 s (range 24–175 s); ~160 words |
| Cut rate | one visual change every **2.0 s** (26 per reel on average); hard cuts only |
| Screen mix | **69 % full-bleed footage**, 18 % white pages, 14 % black pages |
| Audio | voice from frame 0, no intro; integrated −14 LUFS, LRA ~1.6 LU; music bed ~8 dB under the voice, never silent |

## Voice
- ~**200 wpm** (median across 47), fast, confident narrator read; median pitch ~176 Hz.
- Pauses are cut tight: mean gap 0.31 s, longest gap in a reel ~0.6 s. No breaths left in.
- Structure (see the `anticipation-script-humbl-voice` skill): a big-contrast hook in the first sentence
  ("He applied for 30 jobs and got zero, then built a $400 billion company"), "Meet <name>" on line 2,
  number-heavy beats, a reframe at ~75 %, then either a one-line verdict or a **"Comment <WORD> and I'll send you…"** CTA (13 of 47).
- Replicating the exact voice needs the ElevenLabs voice the account uses: set `ELEVENLABS_API_KEY` and `HUMBL_VOICE_ID`.
  Without them `tools/voice.py` produces a macOS scratch voice at the same pace.

## Captions (the signature element)
- Font: tight neo-grotesk (Neue Haas / Helvetica Now look). The engine uses **Inter Tight 500, tracking −0.045em**, 47 px at 1080 wide.
- One caption = one script line of **3–7 words**. The *whole line is laid out centred* first, then words appear **as they are spoken**:
  each new word enters at ~32 % opacity and reaches full in 0.2 s; words not yet spoken are invisible.
  That is why a line can look left-aligned while it is still building ("to help the CIA …").
- The line clears ~0.35 s after its last word (or when the next line starts).
- Position: vertical centre (y = 50 %) on footage and black pages; 75.5 % under a hero image; 70 % under a band; 60 % under a logo.
- White text with a faint shadow on footage/black; near-black ink (#0B0B0C) on white pages.

## Page types
1. **Footage** — full-bleed archival or AI-generated video, slight push-in. Optional logo that wipes up from a mask (e.g. Palantir over a helicopter).
2. **Black text page** — caption alone on pure black for the punch lines ("There's a new mafia in town", "111 companies").
3. **Hero (white page)** — paper white `#FCF9FD`, landscape photo 90 % wide around y = 58 %, slides in from the right with motion blur (0.27 s, expo-out).
   Often a **name tag**: italic serif (Times) white on a black box, *typed* at ~13 chars/s with a blinking `|` cursor, plus a hand-drawn arrow drawing down to the photo.
4. **Collage (white page)** — photos pop in on a diagonal staircase (scale 0.15 → 1 in 0.18 s with a 2-frame inverted-colour glitch).
   Each has a label to its right whose first word is dark and the rest grey until spoken. The labels *are* the captions.
5. **Band (white page)** — a 16:9 clip strip across the middle, caption under it.
6. **Logo page** — a company logo centred on white or black, caption below.
7. **Chart card** — a white card with a soft shadow and a green line chart drawing on, serif labels.
8. **End card** — black; the slanted **H** for ~0.85 s, then the **HUMBL.** wordmark opens from the centre with blur,
   and `heyhumbl.ai` fades from grey to white. It starts 0.2 s after the last word and lasts ~2.65 s (older reels skip it).

## Persistent elements and finish
- **H badge** top-left on every frame: black box 126×68 at (153, 172) with the white slanted H.
- **Halftone dot screen** over everything: 6 px grid, dots ~6 % darker (visible on the white pages).
- **Chromatic fringe**: red channel −1 px / blue +1 px horizontally, plus light sharpening and slight contrast/saturation lift.
  This is what makes the type look "printed" (cyan on the left edge, warm on the right).
