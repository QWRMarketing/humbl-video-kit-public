# DIGEST 2: ten UI-design repos, filtered for HUMBL frames (9:16, 1080x1920, GSAP per frame)

Written 2026-11-19 from read-only shallow clones in `docu-reel/research/`. No code from them was run. Read DIGEST.md first: this file does not repeat it.

**Two repos were substituted, because the URLs given return 404.**
- Repo 7 `Hyperiux-Immersive/Hyperiux`: I read **`Hyperiux-Immersion-Labs/hyperiux-components`** ("Hyperiux Vault"), cloned to `research/Hyperiux`.
- Repo 10 `akaieuan/trickle`: I read **`akaieuan/trickle-UI-kit`** (the account's only trickle repo), cloned to `research/trickle`.

**Path keys**
- `SD/`: `superdesign/`
- `BD/`: `better-design/`
- `AT/`: `better-design/.agents/skills/animate-text/assets/`
- `DT/`: `design-taste/skills/`
- `CU/`: `canvas-ui/`
- `UL/`: `ui-layouts/`
- `HX/`: `Hyperiux/registry/effects/`
- `CY/`: `cursify/registry/components/cursor/common/`
- `TK/`: `trickle/`

**Tags.** `[house]` is my adaptation to HUMBL. `[computed]` is my arithmetic. `[untested]` is proposed and never rendered.

**Web px to frame px** `[computed]`. These repos design for a phone viewport about 390 CSS px wide, so a 1080-wide frame is ×2.77.
- 1 px hairline → 3 px
- 10 px radius → 28 px
- 8-20 px reveal travel → 22-55 px
- 24 px soft-shadow blur → 66 px
- 4/8 pt grid → a **24 px unit** `[house]`
- Every px value below is a web value unless it is marked "frame".

**HUMBL contrast** `[computed]`, WCAG:

| Pair | Ratio | Allowed use |
|---|---|---|
| Azure #2E86FF on paper #F3F4F6 | **3.20:1** | Large text only (≥3:1) |
| Azure on ink #06070B | 5.72:1 | Any |
| Ink on an Azure fill | 5.72:1 | Any |
| White on an Azure fill | 3.52:1 | Large text only |

So on paper, Azure carries only the giant word, a headline word, fills and marks. Small mono labels and UI-card text stay ink or white.

---

## 1. superdesign/superdesign: a design agent for VS Code (web UI; the process transfers)

1. **Three variations per ask.** Every design request produces 3 parallel versions, saved as numbered files that are never overwritten (`name_1.html`, then `name_1_1.html` when iterating on it) (SD/system-prompt.txt:7-12). This fits our Now/A/B option rounds.
2. **Fixed stage order.** Layout as an ASCII wireframe, then theme (colour, font, spacing, shadow), then animation, then build. Get a sign-off at each stage (SD/src/services/customAgentService.ts:361-376). For frames: sketch the 1080x1920 blocks in ASCII before any styling.
3. **Motion micro-syntax.** Spec every move on one line, as `name: 400ms ease-out [Y+20→0, X+10→0, S0.9→1]`, with `+200ms` for an offset (customAgentService.ts:525-531). Adopt it for motion-spec tables `[house]`.
4. **Black or white text only** (SD/system-prompt.txt:18). This matches HUMBL white/ink type: Azure is a fill or the accent word, never body copy `[house]`.
5. **Spacing grid.** 4 pt or 8 pt; every margin, padding, line-height and size is an exact multiple (system-prompt.txt:19). For frames, use the 24 px unit (above).
6. **Card style.** "Subtle shadows and modular card layouts", with refined rounded corners (system-prompt.txt:25). Light-theme shadow token: `0 1px 3px 0 hsl(0 0% 0%/.10), 0 1px 2px -1px hsl(0 0% 0%/.10)`; radius 0.625 rem (customAgentService.ts:333-336).
7. **Conflicts, not to import:**
   - "avoids using indigo or blue colors" (customAgentService.ts:231, 236). Azure is the owner's brand choice, so the owner's choice wins.
   - The `bounce` eases in its animation example (:526, :550) break the no-overshoot rule (DIGEST §2).

## 2. marvkr/better-design: design-system MCP plus a text-animation catalog

The main guidance (`get-motion-guide`, `get-ui-principle`) is served by an account-keyed MCP and is **not in the repo**, so I could not read it. The animate-text catalog and the design-system sources are local and transfer.

1. **Keep the brand.** Preserve the existing design system and never swap the brand for a catalog look (BD/skills/better-design/SKILL.md "Follow the interface workflow" 2). For us, HUMBL tokens win over every repo here.
2. **UI-card shadow (doubling radii).** A white card on paper takes six stacked shadows with radii 1→3→6→12→24→48 px at 2-4% opacity, plus a 1 px ring at 10% and an inset bottom highlight at 6%. Radius 10 px (BD/components/precision-light/components/ui/card.tsx:12-14).
   - *Frame* `[computed]`: radii ×2.77 (3→133 px), ring 3 px at 10% ink, radius 28 px. Use it for prompt boxes, selectors and chart cards on #F3F4F6. Tint the shadow with ink #06070B, not the source's #333 `[house]`.
3. **Input and prompt box.** No border: a 1 px ring `rgba(51,51,51,.1)`. The focused state is a 1.5 px accent ring plus a 4 px halo at 12% (BD/components/precision-light/components/ui/input.tsx:6-25).
   - *Frame* `[house]`: the prompt box rests with a 3 px ring at 10% ink. Its "active" beat is a 4 px Azure ring plus an 11 px halo at 12% Azure.
4. **Kinetic word build (layout-aware).** One word appears centred. Each next word enters from the right and pushes the line until the phrase locks centred.
   - Enter: 360 ms, `cubic-bezier(.2,.8,.2,1)`, from y 6, scale .992, blur 3.5.
   - Exit: 260 ms, `(.4,0,.2,1)`, to y −6, blur 2.5.
   - Source: AT/specs/kinetic-center-build.json.
   - Don't flatten it into a plain stagger (BD/.agents/skills/animate-text/references/implementation-notes.md "Layout-aware Effects").
5. **Calm reveals.**
   - Per-word crossfade: 700 ms, stagger 70 ms, `(.16,1,.3,1)`, y 8→0 (AT/specs/per-word-crossfade.json).
   - Line mask-up: 760 ms, stagger 90 ms, `(.22,1,.36,1)`, y 30, blur 6 (AT/specs/mask-reveal-up.json).
   - Focus pull: 760 ms, blur 14→0, y 14, scale 1.01→1 (AT/specs/focus-blur-resolve.json).
   - Hard-cut word staircase: 180 ms `steps(1)`, 78 ms apart (AT/specs/shared-axis-y.json).
6. **Exits and swaps.**
   - Exits run about 0.7x the entrance and use an accelerating ease `(.64,0,.78,0)` or `(.7,0,.84,0)` (all specs above).
   - Swaps are "exit-before-enter" with a 20-70 ms micro-delay (implementation-notes.md "Current Showcase Swap Semantics").
7. **UI-state timings for card demos** (BD/scripts/transitions-src/).
   - Modal open 250 ms / close 150 ms, scale .96, `(.22,1,.36,1)` (modal-transition.tsx:13-17).
   - Panel open 400 ms / close 350 ms, y 80, blur 2 (panel-reveal.tsx:13-17).
   - Card resize 300 ms `(.22,1,.36,1)` (card-resize.tsx:13-14).
8. **GSAP port rules.** Convert ms to s; use `CustomEase` for cubic-beziers; never combine per-keyframe durations with a top-level duration (implementation-notes.md "Stack Notes").
   - *Conflict:* `number-pop-in` uses `(.34,1.45,.64,1)`, which overshoots (number-pop-in.tsx:17). Keep its 500 ms, 70 ms digit stagger and 2 px blur, and swap the ease for `expo.out` `[house]`.

## 3. madebymustafa/design-taste: 24 anti-slop skills (the closest match to HUMBL)

Note this is not the taste-skill in DIGEST.md, which is Leonxlnx. Its `cinematic-motion` pack is nearly HUMBL: paper, ink, one electric blue, grotesk, mono kickers.

1. **Accent budget.** One accent with four jobs: "the accent word, one hairline, stats, one fill". One accent word per headline, never two (DT/cinematic-motion/SKILL.md:26, :33). The accent may appear about 4 times per viewport at most (DT/design-taste/SKILL.md:107). taste-color puts the accent at 10% (DT/taste-color/SKILL.md:24).
2. **Grounds as rhythm.** Paper scenes alternate with ink scenes and **one** full-accent scene; at most two ink scenes per piece (cinematic-motion/SKILL.md:27).
   - HUMBL `[house]`: in each reel, alternate paper and ink chapters, and give exactly one frame a full Azure ground (the giant-word beat).
3. **Display type.** Genuinely large, leading 0.94-1.05, tracking −0.04 em (cinematic-motion:33; design-taste/SKILL.md:60).
   - Headlines ≤24 characters per line, broken by hand.
   - No widows.
   - Each step down shrinks in size *and* weight (DT/taste-typography/SKILL.md:45, :55, :57).
   - At most three weights (taste-typography:40).
4. **Mono micro-label.** Mono caps tracked 0.08-0.15 em, muted, numbered like "01 —" (design-taste/SKILL.md:61; cinematic-motion:35 uses 0.14 em).
   - **Conflict:** DIGEST.md §5 (Leonxlnx) bans tracked capitals. The HUMBL mono micro-label is the owner's choice, so this rule wins for that one role `[house]`.
5. **Depth from structure, not shadow.** Use hairlines, inset panels, offset blocks and tonal grounds. Shadows only on floating elements, soft (blur ≥24 px, low opacity) (design-taste/SKILL.md:84). Hairlines at 10-20% ink (:77).
   - *Frame:* hairline 3 px at 14% ink `[computed]`.
6. **The still frame must carry it.** "If the still frame is boring, it fails" (cinematic-motion:62, :80). Every held frame has to work as a poster.
7. **Halftone and print.**
   - Dot field `radial-gradient(ink 1.2px, transparent 1.3px)` on an 8-12 px grid; at most about 2 panels per piece (DT/retro-print/SKILL.md:38).
   - Photo prints get a 1.5 px ink frame (retro-print:50). *Frame:* 4 px ink keyline on photo prints `[computed]`.
   - *Conflict:* its warm paper #F7F5E7/#F4EDDE, riso red and sepia duotone are all banned in HUMBL. Keep only the grid and frame numbers.
8. **Never list.**
   - Blue-to-purple gradients and gradient text.
   - Glassmorphism.
   - `rounded-2xl` on everything, or shadow as the only depth.
   - Screenshot-in-browser-chrome mockups as the hero; build the UI card instead.
   - More than 2 meaning-carrying colours.
   - Source: design-taste/SKILL.md:38-50, :86, :103-107. Motion numbers (taste-motion, taste-gsap) are in §12.

## 4. DavidHDev/canvas-ui: mostly web-only

- 35 WebGL/WebGPU effects that redraw the **live DOM** under a **pointer**, via the experimental html-in-canvas API (Chrome 157+) (CU/README.md; CU/public/llms.txt "Notes").
- Licence: MIT + Commons Clause.
- Nothing here is seek-safe as shipped, and most effects need a cursor.

1. **Named anti-patterns for HUMBL** (CU/public/llms.txt "Components"): Glitch (RGB-split tears), VHS (chroma bleed), Particle Reveal (chromatic aberration), Blaze (fire), Droplets. Under DIGEST.md, glitch and aberration are banned.
2. **The one look that transfers: a 1-bit object.** Dithered Object defaults to a grayscale Bayer dither with **one** highlight colour (#066aff, close to our Azure) on #ffffff or #0a0a0a, grid size 4 (CU/src/demos/dithered-object-demo.tsx:15-46).
   - Use only as a pre-rendered still or a sequence of a real product model, never live `[house]`.
   - DIGEST §4-E `image-dithering` does the same for photos.

## 5. paper-design/shaders: see DIGEST.md §4

The only change is the paper ground. DIGEST's parameter sets assume ink.
- **`halftone-dots` defaults to warm cream** (`colorBack #f2f1e8`, `colorFront #2b2b2b`) (shaders/packages/shaders-react/src/shaders/halftone-dots.tsx:27-28). On HUMBL paper, override it to `colorBack #F3F4F6` and `colorFront #06070B` (or #2E86FF) `[house]`.
- **`paper-texture`, rejected in DIGEST as "cream", has overridable colours** (`colorBack/colorPaper/colorShadow`, defaults #d3d2ab/#fff/#ccc; paper-texture.tsx:32-34). Recoloured cool (#F3F4F6 / #FFFFFF / #D5D8DE) with `crumples` and `folds` low, it can back a framed photo print `[house, untested]`.

## 6. ui-layouts/ui-layouts: a web component library

I sampled 1 of 74 `design.md` files. They are templated briefs ("Design thesis / Do not") with little numeric content (UL/packages/blocks/src/stats-section/stats-bold/design.md). These rules come from the component source instead.

1. **Numbers are the artwork.** Oversized editorial figures on a flat ground with hairlines and muted labels; "rely on scale and spacing rather than effects" (stats-bold/design.md "Background construction").
2. **Stacked prints.** Each card sits 25 px lower and scales by `1 − (n−i)·0.05` (UL/apps/ui-layout/registry/components/external/stacking-card.txt:70, :138).
   - *Frame:* 70 px offset `[computed]`, scale step 0.05, at most 3-4 prints `[house]`.
3. **Photo trail.** At most 5 images. A new one spawns every `viewportWidth/20` of travel, scales 0→1 over 500 ms ease-out-expo, and leaves over 300 ms (UL/apps/ui-layout/components/ui/mousetrail.tsx:19-21, :91).
   - Use it as authored keyframes for a founder-photo burst `[house]`.
4. **Focus one of many.** The others go to blur 4 px and opacity 0.6 (UL/packages/blocks/src/team-section/team-clippath.tsx:94-95). This is DIGEST device #6 on a paper ground.
   - *Conflict:* its width ease `[.5,.85,.25,1.15]` and caption ease `[…,1.8]` overshoot (team-clippath.tsx:100, :134).
5. **Staged reveal.** Items enter with blur 10→0, y −20→0, 0.5 s each and 0.4 s apart (UL/apps/ui-layout/registry/components/timeline-animation/index.tsx:96-108).
6. **Web-only, skip:** smooth scroll, sticky and horizontal scroll, sparkles, liquid glass, mesh-gradient backgrounds, R3F blob (UL/apps/ui-layout/public/llms.txt).

## 7. Hyperiux (substituted: Hyperiux-Immersion-Labs/hyperiux-components): GSAP effects

GSAP-native, so the closest to our runtime. Every effect is ScrollTrigger- or pointer-driven; re-key it to the film clock.

1. **Grey-block word reveal = `rectangular-text-reveal`** (HX/text/rectangular-text-reveal/index.tsx:17-21, :160, :265-330).
   - A block scales `scaleX 0→1` over the line in 0.34 s. The text switches on at the end of the cover. The block then retracts from the opposite edge in 0.42 s, starting 0.22 s later.
   - Lines start 0.2 s apart. Ease `(0.4,0,0.2,1)`. Block inset 0.08 em.
   - One line takes about 0.98 s `[computed]`.
   - HUMBL `[house]`: the block is #D9DCE2 on paper or #1A1D24 on ink. Azure only for the key line.
2. **Block wipe between scenes** (HX/transitions/block-transition/index.tsx:16-18, :66-96). Bars cover in 0.72 s and uncover in 0.68 s, `power3.inOut`, 0.12 s stagger per bar. A paper/ink chapter change.
3. **Photo pop for founders and prints** (HX/cursor/phantom-image-trail/index.tsx:441-472).
   - Scale 0.2→1 over 1 s `expo.out`, then a fade of 0.7 s `power4.inOut` to scale 0.
   - Start rotation is random ±35°, settling to ±15°.
   - *Frame* `[house]`: replace the random rotation with a seeded ±3-8° per print. ±35° reads as chaos at 9:16.
4. **Focus text.** Characters go scale 0.4→1 and blur 18→0, 0.05 s apart, over 3.2 s on `CustomEase "0.16,1,0.3,1"` (HX/text/focus-text/index.tsx:11, :33, :41-43).
   - *Conflict:* 3.2 s is too slow for a reel. Cut it to 0.8-1.0 s and keep the curve `[house]`.
5. **Digit roll.** Each digit scrolls over 2 s `power1.out`, 0.1 s apart, left to right (HX/text/number-counter/index.tsx:31, :41).
   - Meets DIGEST's count budget only at ≤1.2 s `[house]`.
6. **Web-only or banned, skip:** chromatic-text, flickering-text, glowing-text (on paper), liquid-glass-cursor, milky-way, spider-particles, aurora-ribbon, and every carousel or slider (HX/ directory listing).

## 8. ibelick/motion-primitives: see DIGEST.md §2-3

Nothing new changes the rules. On a paper ground:
- `Spotlight` and `GlowEffect` have no job, because glow is for dark grounds only (DIGEST §5).
- `TextShimmer`'s band should be ink at 30-40% over grey text, not white `[house]`.

## 9. ui-layouts/cursify: cursor effects (web-only, except the UI-demo cursor)

Most of the 38 cursors are decoration that follows a real pointer: fairy dust, rainbow, snowflake, neon, glitch (cursify/public/llms.txt). None of those transfer. What transfers is the anatomy of a cursor in a product demo:

1. **Two-part cursor.** An 8 px dot plus a 28 px ring that grows to 44 px over 0.3 s on a target. The ring trails the dot: lerp 0.1 against the dot's 0.2 (CY/smooth-cursor-follower.tsx:14-15, :77-93).
   - *Frame:* dot 22 px, ring 78→122 px `[computed]`.
   - The lerp is frame-rate dependent. Author it as two tweens, the ring running about 2 frames behind `[house]`.
2. **Click feedback.**
   - Ring: scale 0→2.5, opacity 1→0, 0.8 s easeOut.
   - Press: scale 1→1.5 on a spring 500/28/m 0.5 (ζ 0.885, overshoot ≈0.3%, acceptable `[computed]`).
   - Source: CY/clickeffect-cursor.tsx:84-90, :115-118.
   - Its 12-dot burst (:132-140, pink-purple gradient) is banned.
3. **Hover scale.** A 24 px cursor scales ×2 over 300 ms on a target (CY/scaling-cursor.tsx:24-26, :39).
4. **Banned spring:** `magnetic-cursor` 80/10 (ζ 0.56, about 12% overshoot `[computed]`; CY/magnetic-cursor.tsx:17-18).

## 10. trickle (substituted: akaieuan/trickle-UI-kit): 47 pure-CSS text animations

- CSS `@keyframes` run on the browser clock, so they are **not seek-safe in a GSAP-per-frame render**.
- Port the keyframes into GSAP timelines, or drive `Animation.currentTime` per frame `[house]`.
- Several loop forever (`infinite`); make them one-shot.

1. **Trail ghosts for the giant accent word = `echo`** (TK/registry/default/echo/echo.tsx:17-38; TK/public/r/echo.json).
   - 5 ghosts, each starting 180 ms after the last, duration 1.6 s + 0.15 s per ghost.
   - Peak opacity 0.55 − 0.05 per ghost, reached at 15% of the run, then fading to 0 with blur 0→4 px.
   - Offset `(layer/5)·32 px`; scale out to 1 + 0.18·layer/5.
   - HUMBL `[house]`:
     - Play it once, not `infinite`.
     - Ghosts in Azure at the listed opacities, behind a solid word.
     - Frame offset 32 px → 89 px.
     - Choose one trail direction per film.
2. **Grey-block or highlight sweep.** A per-word `background-size 0%→100%` over 0.35 s ease-out, 180 ms between words, with `box-decoration-break: clone` so the block wraps across lines (TK/public/r/highlighter-sweep.json; highlighter-sweep.tsx:35).
   - Swap the yellow `oklch(80% .18 80/.45)` for grey #D9DCE2 or Azure `[house]`.
3. **Underline draw.** `background-size 0→100%` over 0.6 s `(.16,1,.3,1)`, thickness 2 px (TK/public/r/underline-draw.json). This is DIGEST's "drawn mark" with numbers.
4. **Word cascade.** Words rise 0.5 em over 0.5 s `(.16,1,.3,1)`, 80 ms apart (TK/public/r/word-cascade.json; word-cascade.tsx:20).
5. **Ink-bleed reveal.** `clip-path: circle(0→120%)` with blur 8→2→0, over 1.2 s `(.4,0,.2,1)` (TK/public/r/ink-bleed.json). Use it for a logo card or photo print uncovering from a point.
6. **Banned for HUMBL:**
   - `scale-slam` and `stamp` use `(.34,1.56,.64,1)` plus bounce keyframes.
   - `fade-scale` overshoots.
   - Also out: neon-flicker, rainbow-roll, aurora, glitch-split, decrypt-scramble.
   - Source: TK/public/r/*.json; DIGEST §5 "Never".

---

## 11. Frame checklist (one 1080x1920 frame, 15 checks)

1. **Still-frame test.** Would this frame work as a poster with no motion? (DT/cinematic-motion:62)
2. **Ground.** Exactly one: paper #F3F4F6, ink #06070B, or (once per film) full Azure. No warm tints, cream, red or gradients (DT/cinematic-motion:27-28) `[house]`.
3. **Accent budget.**
   - Azure on at most 4 things in the frame (design-taste:107), and on one word per headline (cinematic-motion:33).
   - On paper, Azure only on large type (3.20:1) `[computed]`.
4. **Type families and weights.** Only TeX Gyre Heros Bold, Instrument Serif Italic and the mono label. At most 3 weights (taste-typography:40).
5. **Type scale.** Each level ≥1.3x the next (DIGEST §5). Suggested `[house]`:

   | Role | Frame size |
   |---|---|
   | Giant word | 300-420 px |
   | Headline | 120-150 px |
   | Caption | 60-66 px (58 floor) |
   | Serif | ×1.13 |
   | UI-card text | 40-48 px |
   | Mono label | 30-36 px, tracked 0.08-0.14 em |

6. **Line breaks.** ≤24 characters per headline line, broken by hand. No widows. Leading 0.94-1.05 (taste-typography:45, :57).
7. **Text colour.** Black/ink or white only; Azure is never body text (SD/system-prompt.txt:18).
8. **Spacing.** Every margin, padding and gap is a multiple of the 24 px unit (SD/system-prompt.txt:19) `[house]`.
9. **Depth.** It comes from hairlines (3 px at 10-20% ink), tonal panels and offsets. A shadow only on a floating card (design-taste:77, :84).
10. **UI card spec.**
    - Radius 28 px.
    - Doubling-radii shadow stack at ≤4% plus a 3 px 10% ring (BD precision-light card.tsx:14) `[computed]`.
    - Ink text inside, not white on Azure (5.72:1 vs 3.52:1).
11. **No fake browser chrome or emoji icons.** Use Lucide or typographic marks; never glass or gradient fills (design-taste:38-50, :86).
12. **Photos.**
    - Real photos only.
    - A print gets a 4 px ink keyline (retro-print:50) `[computed]`.
    - Halftone cells are large and in one ink (DIGEST §4-D); duotone uses ink plus Azure, never sepia.
    - Stacks are ≤3-4 prints, 70 px offsets, scale −0.05 per step (UL stacking-card).
13. **One focus per frame.** Everything else is dimmed (opacity 0.6, blur 4 px; UL team-clippath:94-95) or absent.
14. **Hierarchy steps.** Each step shrinks in size *and* weight (taste-typography:55). No more than 3 text sizes in one frame `[house]`.
15. **Banned looks.** No glitch, RGB split, chromatic aberration, neon flicker, scramble, sparkles or confetti (CU llms.txt; TK; DIGEST §5).

## 12. Motion checklist (GSAP, seek-safe)

**Clock**
- Every effect is a pure function of the timeline: no CSS keyframes, `setInterval`, `Math.random`, `Date.now` or pointer lerp.
- Seed any per-print randomness (DIGEST §3 "Not seek-safe") `[house]`.

**Duration bands** (taste-motion:20-27)

| Band | Duration | Use |
|---|---|---|
| Micro | 100-150 ms | Cursor states |
| Base | 200-300 ms | UI-card state changes |
| Slow | 400-600 ms | Panels and reveals |
| Hero | 600-900 ms | One hero sequence |
| Signature | 0.9-1.6 s | Cinematic-motion moments (cinematic-motion:61) |

Nothing runs over about 1.5 s except a deliberate count (taste-motion:84).

**Eases**

| Job | Ease | Source |
|---|---|---|
| Entrances | `(.22,1,.36,1)` or `(.16,1,.3,1)` | taste-motion:32; AT specs |
| Fast arrivals | `expo.out` / `power3.out` | cinematic-motion:61 |
| Block wipes | `(.4,0,.2,1)` / `power3.inOut` | HX |
| Exits | `(.4,0,1,1)` / `(.64,0,.78,0)`, about 0.7x the entrance length | taste-motion:33 |

No overshoot anywhere: reject every `1.15 / 1.45 / 1.56 / 1.8` bezier and any spring with ζ < 0.85.

**Stagger.** 60-120 ms between hierarchy stages (taste-motion:45; taste-gsap:54). Words 70-90 ms apart (AT). Blocks or lines 0.12-0.2 s apart (HX).

**Travel.**
- 8-20 web px → 22-55 frame px (taste-motion:46) `[computed]`.
- Line masks use `yPercent 110→0` (taste-gsap:46).
- Blur 3-14 px on entry, ≤4 px on ghosts.

**Device timings**

| Device | Timing | Source |
|---|---|---|
| Grey-block reveal | 0.34 s cover → text on → 0.22 s → 0.42 s uncover; lines 0.2 s apart | HX |
| Giant word ghosts | 5 ghosts, 180 ms apart, once, peak 0.55 → 0.35 | TK echo |
| Kinetic word build | 360 ms in / 260 ms out, exit-before-enter | AT |
| Photo/print pop | scale 0.2→1, 1 s `expo.out`, seeded ±3-8° | HX |
| Logo-card uncover | ink-bleed circle 0→120% over 1.2 s | TK |
| UI demo | Prompt box ring on 250 ms. Cursor ring trails the dot by about 2 frames, grows 28→44 web px over 0.3 s. Click ring 0→2.5x over 0.8 s | BD, CY |
| Chapter change | Block wipe 0.72 s + 0.68 s `power3.inOut`; bars 0.12 s apart | HX |

**Holds.** Hold every frame still for ≥1 s after it lands. Nothing loops and nothing floats; the "stillness between moments" is the point (taste-gsap §5; DIGEST §2).
