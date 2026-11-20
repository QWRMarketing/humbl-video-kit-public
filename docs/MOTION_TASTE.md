# Motion taste: what to make and how it should move

Distilled from the design and motion repos we studied (full notes with file-level sources: `digest-video.md`, `digest-ui.md`), the
owner's references (`owner-refs.md`) and the owner's verdicts on Film 4. Numbers are starting values that were measured or
cited there, not laws.

**When sources disagree, this order wins:** the owner's decisions (`CLAUDE.md`, `guardrails.md`) > the owner's references > this
file > the outside repos. Known house overrides of the repos: we *do* print photos as halftone; a planted cut-out *does* get a
contact shadow; AI images are allowed for characters and props (never real people); grounds are footage plates and paper, not
flat colour; the flash-cut sting is allowed once per film.

## 1. Decide in stills before anything moves (video-director)

1. One line per beat: what must the viewer **believe** at this word? If the beat only decorates, it gets footage, not motion.
2. Draw **2 or 3 options that differ in idea**, not in colour, as still frames in house colours. Label the current one "Now".
3. The owner picks. Only then write the motion spec: **a named move, a duration, an ease and what carries over** for every change.
4. Build the hardest piece first, render stills (entrance, settle, last frame), look, then render the clip.
5. After a full cut: a fresh reader (a new agent with only the render, the script and the rules) names the 3 worst problems.

## 2. Pick the device from the line (never from habit)

| The voice... | Device | Where |
|---|---|---|
| introduces a person or thing | cut-out on a stage; specimen cut-out with one drawn mark; picture "develops" from grey (once per film) | `cutout-on-stage`; digest-video 3.1, 3.5 |
| names a place, era or moment | framed print; pull-back reveal from a detail; photo chapters wipe (3 to 5 places) | `framed-print`; 3.9, 3.11 |
| says a number or claim | the real document with highlighter; serif count that lands and holds; odometer roll for a jump; one-against-many for scale | `document-highlight`; 3.14 to 3.16 |
| reads out a list | tile grid, one per name; faces roll call at about 0.13 s each | `tile-grid`; 3.8 |
| singles one out of a group | dim all but one, soft Azure light behind it; selective Azure on one element | `tile-grid` hero; 3.6, 3.12 |
| turns the story | ink slate with one line; foreground floods the frame (at most twice); type carry | 3.19 to 3.21 |
| needs a hook | flash-cut sting, once; or the strongest picture in the first 1 to 3 s, never a logo | `flash-sting` |
| names a company | the official logo arrives fast and small on a white chip, then holds 1 s or more; no glow | 3.23 |
| shows a product working | real UI as a card: prompt ring, cursor that parks before it clicks, press then answer one frame later | digest-ui 12 (UI demo) |

Never use the same device twice within 10 s, and never the name's first association (a brain for AI, a rocket for launch).

## 3. How it moves (numbers)

**Durations** (taste-motion): micro 100-150 ms (cursor) · base 200-300 ms (card state) · slow 400-600 ms (panels, reveals) ·
hero 600-900 ms (one sequence) · signature 0.9-1.6 s (a cinematic moment). Nothing runs past about 1.5 s except a deliberate count.

**Eases:** entrances `(.22,1,.36,1)` or `(.16,1,.3,1)` (runtime: `softLand`, `glide`) · fast arrivals (chips, logos, faces)
`expo.out` / `power3.out` (`snapSettle`, `whip`) · block wipes `power3.inOut` · exits about 0.7x the entrance, accelerating
(`accelExit`) · loops and drifts linear (`cruise`). **No overshoot anywhere:** no bounce, no elastic, no spring with damping under 0.85.

**Stagger:** 60-120 ms between stages; words 70-90 ms apart; blocks or lines 120-200 ms apart. Vary it (2, 3, 2, 4 frames):
identical gaps read as machine-made. No two elements land on the same frame unless they are one object.

**Travel:** 22-55 px in a 1080 frame for entrances; line masks slide 110 % of their height; blur 3-14 px on entry.

**Holds:** after a thing lands, the frame holds still for 1 s or more with **one** living thing (a slow push on the ground, the
picture inside a print, or the push on a document). Nothing loops, nothing floats.

**Device timings worth reusing:** grey-block word reveal 0.34 s cover, text on, 0.22 s, 0.42 s uncover (Hyperiux) · print pop
scale 0.2 to 1 over 1 s `expo.out`, seeded ±3-8° · logo chip 0.45-0.5 s `expo.out` · drawn mark (ring, underline) about 0.5 s ·
count about 1 s, final figure always present, tabular digits · pull-back reveal about 1 s `expo.out` then hold · foreground flood
about 0.3 s `power3.in` into the cut · dip through black 6-10 frames when footage brightness jumps.

**Cuts:** hard cut on motion, on a word onset; the caption line survives the cut; no crossfades in a short.

## 4. One frame, fifteen checks (design-taste, taste-skill, better-design)

1. **Poster test:** does the frame work as a still?
2. **Ground:** a footage plate, paper `#F3F4F6`, ink `#06070B`, or (once per film) full Azure. No cream, no red, no decorative gradient.
3. **Accent:** Azure on at most 4 things, under about 3 % of the frame outside a slate; one Azure word per line.
4. **Type** appears only in the caption system (Heros Bold + Instrument Serif Italic). A figure inside a piece sits in the 20-80 % band
   and is the figure being spoken.
5. **Scale:** each type level at least 1.3x the next; no more than 3 sizes in a frame; large type tracked -0.5 % to -4.5 %.
6. **One focus:** exactly one hero; everything else smaller, greyer, stiller (dimmed to about 0.36-0.6).
7. **Light:** one direction (top-left); every shadow falls the same way; shadow only on things that float.
8. **UI cards** stay straight: radius about 28 px, soft stacked shadow, ink text inside, never white on Azure.
9. **Prints** are never at 0 degrees: -2.5° to +2.5°, each different; stacks of at most 3-4, offset about 70 px.
10. **Photos:** one grade and one register across the film; black and white for the past, colour for the present; never the same
    frame twice (a crop or mirror counts).
11. **Margins** 48-90 px; cards align to shared edges; nothing floats centred with no relation to anything. **Logo and UI cards sit
    in one symmetric, centred block on a true grid** (owner, 20 Nov 2026); only photo prints are hand-placed.
12. **Text over picture** only on the quiet part, with contrast 4.5:1 or better: shade the plate, never add a box behind captions.
13. **Real things stay real:** people, documents, logos, products.
14. **Halftone** in one ink, large cells; duotone is ink plus Azure, never sepia.
15. **Banned looks:** text-heavy document images, white borders and outlines on photos and cut-outs, glow and neon, lens flares, particles, bokeh, gradient blobs, glass, grid floors, floating 3D chips, glitch,
    scramble, typewriter, sparkles, hue cycling, gradient text, accent stripes, labels above headlines.

## 5. Motion checklist before you render

- Every value is a pure function of the frame: author through `M.*` / `Kit.*`; no timers, no randomness, no CSS animation.
- The first frame already shows the scene moving; the last frame is a held, readable state.
- One mover while holding. One count per beat. One sting per film. A flood at most twice.
- Each cue lands 0-2 frames before its syllable.
- Stills checked at the entrance, mid-move, settle and last frame; captions readable over all of them (`?guide=1`).
- Then the human-made check in `guardrails.md` section 3.

## 6. Where each part of this comes from

video-director (process, device names, timings from measured films) · taste-skill (anti-slop rules, eases, moments) ·
design-taste (frame checks, duration bands, cinematic-motion) · motion-primitives (number and text mechanics) ·
hyperiux (block reveals, print pop) · better-design (card shadows, UI demo) · paper shaders (halftone, grain; parameters in
digest-video 4) · trickle and ui-layouts (word builds, stacks) · the owner's seven references (print collage, sting, tiles).
Licences and links: `docs/REPOS.md` in the team repo.

## 7. Owner verdicts (newest first)

- **20 Nov 2026, APPROVED TEMPLATE "route map"** (`templates/motion/route-map.html`): the third reference rebuild, approved on
  the first showing. The map shot of the telex reel (33.6 to 37.5 s): hard cuts between city close-ups (big dot, big name on a
  pale strip, the map turned a few degrees), great-circle routes growing out of a hub and landing with a pulse ring, then a
  pull-back to a wide view where routes land on city after city; a thin printed network and unnamed dots so no view is empty.
  Accepted house changes: cool paper and Azure routes, caption fixed mid-frame on a soft pale patch with the focused city
  above it. **City names on the map were accepted** as part of the picture: this is the one place besides the orbit caption
  where words sit in the piece. Facts on a map (which cities) need a source before a film ships.
- **20 Nov 2026, APPROVED TEMPLATE "blueprint build"** (`templates/motion/blueprint-build.html`): the second reference rebuild,
  approved on the first showing ("yes"). The blueprint shot of the shopping-cart reel (15 to 20 s) with the first Macintosh: two
  drawing sheets fly in and leave, a card lands, eight parts wait in a tray below and fly up one by one, each leaving a dashed
  imprint, measuring lines draw on, the real object rises at the end. What made it pass first time: the reference shot was
  studied frame by frame before building, every layer was kept, and the lower half was never empty (the parts tray). House
  changes that were accepted: Azure line art, no border on the card, no labels, no text document at the end, caption fixed
  mid-frame. Drawing rules taken from lemo-opuscar's blueprint recipe (line weights, paper fill before outline, centre line,
  hatching, one real thing once).
- **20 Nov 2026, APPROVED TEMPLATE "orbit"** (`templates/motion/orbit.html`): "yes, see, this is better", after three rejected
  attempts. What was wrong before, in the owner's words: small round product photos "look very bad when you make them small";
  the big-cut-out version was built on a guess ("rea video thing didn't give you proper instructions"); a clean poster-style
  montage was "very easy". What was approved: the reference shot itself (hex_creatives, Elon reel, 2.7 to 4.6 s) rebuilt **layer
  for layer**: ring sweep, head pop that keeps nodding, six badges popping with shock rings and a ring pulse, inner orbits with
  travelling nodes, a turning "satellite", a ringed "moon", soft dots at several depths, a needle stand, a slow push and turn,
  and the caption curving along the ring. **Lessons:** (1) `rea-video` without a vision model records pixel statistics only, so
  pull dense frames of the exact shot (15 fps sheet plus four large frames) and list every layer before building; (2) do not
  replace a reference shot with a simpler idea; "complex" means many small related things moving at once on one system;
  (3) a photo that must be small needs help to read: a cut-out that overflows its disc, a pop, a shock ring; (4) build such
  pieces as one Canvas 2D page the lemo-opuscar way (`render(t)` is a pure function of time). The curved caption is specific
  to this template: everywhere else captions stay fixed mid-frame.
- **20 Nov 2026, APPROVED STYLE "cut-out on a plate"** (the first two seconds of the Steve Jobs test, `tests/jobs-hex-build.py`
  shot s1): "I liked the first two seconds, that's more than enough for one of the styles". What it is: a **real photo of the
  person, cut out, printed black and white, no outline**, rising onto its mark (12 frames, soft landing) in front of a **blurred,
  darkened, black-and-white still of a real place** that drifts slowly; a soft contact shadow; the house caption fixed mid-frame
  over the body. Template: `cutout-on-stage.html` with `outline: false` and a place still as `ground`. Use it to introduce a
  person. The other four shots of that test (print on paper, fifty-grid, two prints, board plus figure) were **not** singled out:
  treat them as untested, show stills before using them.
- **20 Nov 2026, Steve Jobs style test (hex_creatives look):** two hard rules from the owner.
  1. **Never put a text-heavy image on screen** (an advert page, an article, a filing, a screenshot full of words): "these will never
     work". Turn the fact into a motion graphic: the object as a picture plus the spoken figure landing, or crop a real document to
     one short line.
  2. **No white borders or outlines**: a white frame around a photo or a white outline around a cut-out "looks very bad and AI".
     Prints are borderless photos with a soft shadow; cut-outs have no outline. (The reference reels use both; the owner does not
     want them.)
- **20 Nov 2026, Film 4 "seven buyers": the owner kept the OLD piece** (`noir/film4/blocks/m56/index_v3.html`) over a rebuild made
  with this skill and the tile-grid template (`blocks/buyers_v2`). Old: straight white logo chips, the "four more" smaller beneath
  the named three, all above the caption band, and a big Azure `$26B` sliding in from the right with ghost trails. New: rounded cards
  around the band, empty slots, the figure centred under the list with no trail, cards stepping back. The owner's reason: **symmetry and logo placement.** The old piece keeps all seven logos in one centred, symmetric block
  (three large, four smaller directly beneath), with the number as a second centred element; the rebuild split the list across the
  caption band and nudged each card off the grid.
  **What to take from it:** logos and UI cards form **one symmetric, centred block, aligned on a true grid**; never split a list
  across the caption band; hand-placed offsets and rotation are for photo prints only. Do not rebuild a piece the owner already approved; a clean template version is not automatically
  better than a piece with one distinctive move (the trailing figure). Offer a rebuild as stills first, next to the current frame.
