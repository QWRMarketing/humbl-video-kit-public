# HUMBL house guardrails (owner rules, 19 Nov 2026)

These rules apply on top of the main skill for every HUMBL / humbl.voice reel. They are **hard rules**: a render that breaks one is not finished. The owner's look is @founded footage (about 80 % of the film) plus short motion-graphics pieces (10–15 s per 65 s) in the AGI-Money card language. Reference frames: `docu-reel/noir/film4/board/frames_v4` (F3, F4, F5b, F6, F7).

## 1. Text: captions only (the @founded rule)
- **The only words on screen are the spoken words.** They sit as one caption line at mid-frame (centre 44–54 % H), in TeX Gyre Heros Bold for content words and Instrument Serif Italic for connectors, with one Azure accent word per line.
- **No text in the top 20 % or the bottom 20 % of the frame. Ever.** That rules out:
  - name tags;
  - source chips and "Source: …" lines;
  - mono micro-labels and dates;
  - watermarks and handles;
  - corner labels, counters and progress bars.
- **Credits and sources go in the post caption, not on screen.** A number's source is shown by the receipt itself (the real filing or the real logo), never by a label.
- **Figures and words inside a motion piece are allowed only in the middle band.** A figure on a card (`$110B`) or a giant hero number counts as picture, but it must sit between 20 % and 80 % H and must be a figure the voice is saying at that moment.
- People are named by the voice ("Meet Dario Amodei."), so no name tag is needed.

## 2. Made by hand, not by AI (motion guardrails)
AI-made motion is even, symmetric, glowing and busy. Human-made motion is uneven, physical, purposeful and quiet. Every motion piece must pass all of these:

**Timing**
1. **No even rhythm.** Stagger offsets inside a group vary: use 2, 3, 2, 4 f, never a constant step. No two elements land on the same frame unless they are one object.
2. **Asymmetric eases only.** Use a fast start with a long settle (softLand / glide), with 70–80 % of the travel in the first third. No ease-in-out on entrances. No bounce, no overshoot "pop", no elastic.
3. **Hits land on the voice.** A figure or word arrives 0–2 frames before its syllable. A cut lands on the music grid (115 BPM: 0.522 s) or on a word onset, never mid-syllable.
4. **Hold, then move.** A piece settles and then HOLDS long enough to read: 0.6 s or more for a figure. Endless floating drift on everything is forbidden. At most one element drifts per frame.

**Physics**
5. **Objects have weight and one light.** Prints and cards enter from a direction that makes sense (from below, or from where they "were"). They settle with a 1–3 px secondary move, not a bounce. All shadows fall the same way (light from the top-left), with the same softness.
6. **Hand-placed imperfection.** Prints sit at slightly different angles (between −2.5° and +2.5°, never all equal, never 0° for a print). Tiles do not snap to a perfect grid: offsets vary by 4–20 px. UI cards stay perfectly straight, because real UI is straight.
7. **Real material only.** Use real photos (halftone-printed or graded), official logos unrestyled, the real filing text, and real product UI. **Banned:**
   - glowing neon, lens flares, light leaks used as decoration, particles, bokeh;
   - abstract gradient blobs, glassmorphism;
   - floating 3D chips or servers, blue grids or "Tron" floors;
   - generic icons standing in for real things;
   - typewriter text, glitch, RGB split, scramble.

**Design**
8. **One hero per frame.** Exactly one thing is the point: the biggest, and the only accent colour. Everything else is smaller, greyer and still. Azure budget: one accent word per line, and one full-Azure moment per film (the turn).
9. **A built grid, not a scatter.** Margins are 60–90 px. Cards align to shared edges. Type comes from the house scale only (60 caption, 90–130 figure, 150–330 hero). Nothing is centred and floating with no relation to anything else.
10. **Never the same device twice in a row.** The same entrance, transition or layout may not repeat within 10 s. Vary the entry direction from piece to piece.

**Finish**
11. **Matches the footage.** The same grain and the same grade family as the @founded footage around it. Paper is cool white (#F3F4F6), never cream. Cut from footage to paper with a hard cut or a print-out, never a dissolve, zoom-blur preset or swipe.
12. **Motion blur only where something really moves fast** (shutter on whips). Nothing is blurred as decoration.

## 3. The human-made check (before anything is sent)
For each motion piece:
1. Render a contact sheet plus three mid-move frames.
2. The independent judge answers each question yes or no, with the frame number.
3. Any "yes" is fixed before the owner sees the piece.

The questions:
- Is there any text outside the 44–54 % caption band other than a spoken figure inside the 20–80 % band?
- Do two or more elements move with identical timing, or land on the same frame?
- Is there any bounce, overshoot, glow, particle, blob, grid floor, neon, glitch or typewriter?
- Does anything float or drift without stopping, or is there more than one drifting element?
- Is there more than one hero or more than one Azure accent in a line?
- Would a stranger say "AI made this"? Name the frame and the reason.

## 4. Where these rules came from
- The owner's rejections on 19 Nov 2026: the collage ("too generic"), and block 1 ("generic AI look, no real people, motion feels cheap, too dark and empty").
- The owner's picks: the F3–F7 frames.
- The owner's @founded preference: "only the text that is in our style … no text on the top or bottom".
- Research: `docu-reel/research/DIGEST.md` and `DIGEST2.md`, which give the Hyperiux block-reveal timings, the better-design card shadows, and the design-taste accent budget.

## 5. Approved reference
`docu-reel/noir/film4/blocks/b24/index.html` is the owner-approved motion: the first 25 s of film 4, called "great" on 19 Nov 2026. Match its motion language. Do not rework it.

## 6. AI-generated images (owner decision, 20 Nov 2026)
The owner opened AI images up so motion pieces can use characters, scenes and objects we could not photograph. This replaces the
"real material only" ban in rule 7 **for generated characters, scenes, objects, illustrations, backgrounds and textures**.

- **Allowed:** generate with GPT Image, then cut out, treat and animate like any other material. Two routes: your own ChatGPT
  account through the Codex CLI (`scripts/gpt_image.sh` in the team repo; no API key, uses your plan's limits), or the Artlist MCP
  (uses Artlist credits: say the cost first).
- **Never:** an AI image of a real, named person, or of a real event, place, document, product or logo shown as if it were real.
  Real people stay real photos and footage (cut-outs, halftone). Logos stay official files. Numbers stay real receipts.
- **One look per film.** Write a one-line style for the film's characters and reuse one reference image, so every generated
  character looks drawn by the same hand.
- **Never raw.** Every generated image goes through the house treatment (print or halftone, grain, the film's grade, one Azure
  accent) and sits on a footage plate or paper ground. No text inside a generated image: the captions carry the words.
- **Check before use:** hands, faces, repeated patterns, melted details, stray lettering. Regenerate or retouch.
- **Cost:** check the credit cost before each batch and say it; small batches (2 to 4 candidates per need).
- **Log it:** each generated asset, its prompt and model go in the film's credits file. Use Instagram's AI label when a reel
  contains realistic AI imagery.
- The human-made check in section 3 still applies to the finished motion piece.
