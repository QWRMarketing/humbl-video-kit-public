# DIGEST: four repos, filtered for Azure Noir (9:16 docu reels, 60-75 s)

Written 2026-11-19 from read-only clones. Nothing from the repos was run.

**Path keys.** Every rule cites one of these.
- `VD/`: `video-director/skills/video-director/`
- `SH/`: `shaders/packages/shaders/src/` (vanilla)
- `SHR/`: `shaders/packages/shaders-react/src/` (defaults, presets, param→uniform maps)
- `MP/`: `motion-primitives/components/core/`
- `MPD/`: `motion-primitives/app/docs/`
- `TS/`: `taste-skill/skills/taste-skill/`
- `MM/`: our own motionmaxxing code. Read only so that §4 and §6 fit it: `docu-reel/mm/chip-race-2/film/runtime/motion.js` and `~/.claude/skills/motionmaxxing/scripts/render.mjs`.

**Tags.**
- `[house]`: my adaptation, not in the source.
- `[computed]`: my arithmetic.
- `[untested]`: proposed code, never run.

---

## 1. Direction process worth adopting

**Core idea.** Nothing is animated until the user has approved it as stills, and every visual decision is a pick from 2-3 real options drawn as frames. The process exists to prevent "it feels like slides": layouts replacing each other with the same blur, everything on screen at once, then a frozen picture (VD/SKILL.md:20-22).

**Minimum stages for our reels.** From VD/SKILL.md:71-84, with gate wording from VD/references/checkpoints.md. Stop at each gate.

| # | Step | What to make | Gate |
|---|---|---|---|
| 1 | Brief | Type (explainer, borrowing brand-film rules); 9:16; VO; footage plus mographs; real founders (real photos only); official logo files; posted to IG, so captions are burned in (VD/SKILL.md:86-101; VD/references/text-and-captions.md "Captions") | "Brief right?" |
| 1b | Style | Skip: Azure Noir is locked. Name it in one line so the user can correct it (VD/SKILL.md:105) | (none) |
| 2 | Script | Hook in the first 1-3 s is the strongest picture, not a logo. One promise by the 2nd beat. One job per beat; the key beat gets about 2x the time. One turn past the middle. Opening and closing devices chosen on purpose (VD/SKILL.md:109-116) | "Lock this script?" |
| 4 | Direction options | 2-3 directions that differ in idea, not colour. Each gets a `plan` with: the idea in one sentence, one lead medium (≥50%), the drawing style named exactly, the recurring element, one way of moving between ideas, the end line (VD/SKILL.md:126-133). For shorts they differ by the hook picture and the repeated beat (VD/references/types/social-short.md "Direction options differ by"). Five checks: one sentence; the turn needs this subject; the end line equals the turn; it reads muted; one thing to follow (VD/references/visual-ideas.md:33-38). Draw start and end frames of scenes 1-2 | "Which direction?" |
| 5 | Look decisions | One decision per page, 2-3 options on the same frames, the current frame labelled "Now". Order: colour treatment, then the signature scene, then where text sits (VD/references/options-rounds.md) | Each pick |
| 6 | Storyboard | Every scene's start and end frame, plus an in-between frame when the change can't be pictured. Each scene change is shown as the last frame beside the next first frame. Pins plus "Copy all notes". Answer every note in a numbered list before redrawing (VD/SKILL.md:156-165). Frames are HTML at `BRAND.size=[1080,1920]` (VD/references/frame-kit.md) | "Approve or add pinned notes?" |
| 7 | Motion spec | **Scene lengths first**, set by reading time; tell the user the new total (VD/references/motion-spec.md §3). Then a named move, time, ease and "what carries over" for every change inside and between scenes (§5-7). List every conflict between the storyboard notes and the library first (§1). Use the timed-table format (§5, §8) | "Approve?" |
| 8 | Animated test | The 2-4 hardest scenes with their transitions (hook, first chapter change, one mid scene). Open the report with the scenes covered and the placeholders (VD/references/build-and-qa.md "Animated test") | "Does it move right?" |
| 9 | Full build | All §6 checks, plus a **fresh read**: a new agent gets only the render, the script and the rules, and returns the 3 worst problems with timestamps; repeat until minor (build-and-qa.md "The fresh read") | "Final or notes?" |
| 10 | Polish rounds | See the polish-round rules below | "Approve this round?" |

**Polish rounds** (VD/references/polish-rounds.md §1-6):
- Locate each timestamped note in frames before touching anything. Pull frames at `fps=8`, ±1 s, and say back the moment by what is on screen.
- Show design changes as stills first: "Now / A / B".
- Make one new numbered render per round, plus a phone copy under 30 MB and one build-log line.
- When a check disagrees with a choice the user made on purpose, list it as "your call" with the measured number.
- After every third round, run an **ideas pass**: the beat method gives ≥8 ideas per key line; show the best 1-3 as stills.

**Process rules to adopt as they are:**
- **Versioning.** Version every page and render; the builder refuses to overwrite (VD/SKILL.md:30).
- **Decision log.** Every pick or correction becomes a dated line with exact values in `direction-notes.md`, which later sessions read instead of the chat (VD/SKILL.md:31).
- **Reading option answers.** If an answer is ambiguous, say which option you took it to mean. "Like 1 and 3 but too X": fix X on both and show both again. If the user dislikes all options, name what they shared first (VD/references/options-rounds.md "Reading the answer").
- **Beat method.** Before each scene, write ≥8 one-line ideas for the key line. First check: "what does the picture say before anyone reads the line?" Drop nouns-as-pictures (a rocket for "launch"). The picture leads the spoken word by 0.5-2 s, and its label lands on the word (VD/references/visual-ideas.md §3).
- **Missing coverage is a hold, not a pass.** Exceptions: the motion watch ("not watched in motion") and the fresh read (skipped only with a logged reason) (VD/references/checkpoints.md, last paragraph).
- **Pre-show checklist** (VD/references/pre-show-checklist.md). The items that apply to us:
  - #1: no cards or accent borders.
  - #3: the type's numbers.
  - #4: what carries into the next shot.
  - #5: the logo has a job.
  - #7: readable at phone size; nothing in the picture reads like script.
  - #8: every colour has a job.
  - #9: the picture says its line.
  - #11: every cut strip opened.
  - #17: phone copy.
  - #18: fresh read.

  Then report what changed, what could not be checked, and the open questions.
- **What we can drop:**
  - Style page (1b).
  - Reference study (3), unless a film is named.
  - The SFX sound stage.
  - Action strips: we have no clicks, so `actions.json` is `[]` (build-and-qa.md "Action moments").
  - Continuity sheets: real footage, no generated recurring people.

## 2. Caption and text-treatment rules

**Position and size**

- **Safe box (9:16).** Text, faces and logos sit between about 15% and 65% of frame height, 6% from the left and 12% from the right (the frame kit's value). Meta publishes a top 14% and bottom 35% (VD/references/text-and-captions.md "Safe areas"; VD/references/frame-kit.md "Rendering"; VD/references/types/social-short.md "Safe zones").
- **49% fits every source.**
  - Brand film: type "in the middle band, about 40-57% down (default 42-52%)", in a quiet part of the picture. *Reframe the picture to make room rather than moving the type* (VD/references/types/brand-film.md "Type and footage").
  - Frame kit `CAPTION` mode `mid` = 47% (frame-kit.md "Helpers").
  - Shorts: "centered (about 42-60% down) when a picture fills the frame" (social-short.md).
- **Size floor.** In a vertical frame every role except legal and UI must be ≥3% of frame height, which is **57.6 px at 1920** (VD/scripts/check_render.py:206-215). This is an exact error and cannot be waived (check_render.py docstring). So 55 px fails (2.86%); **58 px is the minimum** and 60-62 px is the safe range `[computed]`. A hook line should be about 4-5% (77-96 px) (text-and-captions.md "Size and position").
- **One size per role** for the whole film. Mixed sizes inside one `line` or `opening` element are flagged (check_render.py:282-292). See §7 for how the two-face caption passes.
- **Lines.** At most 2 caption lines, broken at phrase boundaries. Captions follow the narration word for word (text-and-captions.md "Captions").
- **What lines may cover.** A line never covers eyes, a mouth, a logo or the thing being taught. Type over a picture needs a quiet area, a pill, an outline or a soft shadow (text-and-captions.md "Size and position").
- **Home position.** One home position for the film. Move a line only for a real collision, then keep it moved for that whole line. Never stack three text systems at once (text-and-captions.md).
- **Units.** A number never breaks from its unit (TS/references/system.md "Type"), so "$40 billion" stays in one caption chunk `[house]`.
- **Capitalisation.** One rule for every on-screen line; the render check prints a NOTE (VD/references/build-and-qa.md).

**Timing**

- **One cadence per film.** Either a steady sweep with words **0.1-0.3 s apart**, or each word landing with the voice. Each word's fade is about **0.4 s**. A pause before the key word may run up to about 0.9 s. Never pause inside a phrase where the voice doesn't (VD/references/text-treatments.md "How lines arrive"). Words arrive in the order spoken (social-short.md "Rules").
- **Spoken vs unspoken lines.** Spoken words stay up about as long as they are spoken. The floor of **1.0 s + 0.045 s per character** (0.6 s base for 1-3 words) applies to unspoken lines; a 40-character slate line needs 2.8 s. Text is flagged "long" when it is over 2.5x the floor *and* over floor + 3 s (text-and-captions.md "Reading time"; check_render.py:218-220).
- **Too much text.** Cut words or split the beat; never speed up the reveal (text-and-captions.md).
- **Captions of speech.** 2-6 word chunks, cut on every 0.5-2 s; the spoken word may light up (text-treatments.md "Treatments"). Narration runs about 2.5 words/s for explainers (VD/references/sound-and-voice.md:8). At our ~3.1 words/s a word lands about every 0.32 s `[computed]`.
- **At a hard cut.** The line cuts with the picture, and the new line fades up **0.2-0.25 s** later. Lines stay in their home position, and two lines never cross (VD/references/motion-spec.md §4 "Lines of text").

**Easing numbers on offer**

- **video-director**
  - Small fades and labels: `power2.out` or `power1.out`. Fast arrivals: `expo.out`. Converging into a cut: `power3.in`/`power4.in` (motion-spec.md §4 "Eases" table).
  - Whole line fading with a small rise: 0.4-0.5 s, rising about 1% of frame height (about 19 px) (text-treatments.md).
  - Words rising from a mask: 0.3 s per word, 0.1-0.3 s apart (text-treatments.md).
- **taste-skill.** Words rise out of masks at 700 ms per line, lines 80 ms apart. Following items fade up 12 px over 520 ms, 60 ms apart. Settle ease `cubic-bezier(.22,1,.36,1)`; UI ease `cubic-bezier(.2,.8,.2,1)`; travel ease `cubic-bezier(.65,0,.35,1)`; no curve passes its mark (TS/references/motion.md:51-58, 93-101).
- **motion-primitives `TextEffect`**
  - Staggers: 0.05 s per word, 0.03 per character, 0.1 per line; each segment runs 0.3 s.
  - `blur` preset: opacity 0→1 and blur 12→0 px. `fade-in-blur` adds y 20→0. `slide` is y 20→0 (MP/text-effect.tsx:41-110, 236-262).
  - The component sets no ease, so Motion's library default applies (not verified here).
  - Line demo: y 40→0 over 0.4 s, stagger 0.2 s, inside an overflow-hidden wrapper (MPD/text-effect/text-effect-line.tsx).
- **`AnimatedGroup`.** `blur` is 4 px; `blur-slide` is 4 px plus y 20 (MP/animated-group.tsx:43-60).

**Azure Noir word entrance** `[house]`, assembled from the above:
- Each word goes opacity 0→1, y +10 px→0 and blur 6-8 px→0 over **0.30-0.36 s** on `expo.out`, or the runtime's `softLand`.
- Onset is the VO word start, minus 1-2 frames.
- No exits inside a phrase. The chunk leaves on the cut.

A short text blur is allowed (VD/SKILL.md:235).

**Smooth vs jumpy** (thresholds in VD/scripts/motion_check.py:31-43)

| Failure | Threshold | Notes for captions |
|---|---|---|
| **stall** | Words of one line arriving ≥0.1 s and <1.5 s apart are flagged for review (`WORD_GAP`) | Voice-locked captions *will* trip this. Record "voice-synced" as the disposition. An unvoiced gap inside a phrase is the real jump |
| **pop** | One frame carries >60% of a tween's change (`POP_SHARE 0.6`), on tweens ≥6 frames and ≥6 px or 0.25 opacity | |
| **stepping** | A drift slower than 0.5 px/frame for more than 1 s | Never slow-drift captions |
| **abrupt** | Opacity jumps ≥0.5 in one frame away from a cut | A cut-on word mid-shot reads as a blink |
| **flash** | Two light elements, each ≥10% of frame, both at opacity 0.2-0.8 and overlapping | Crossfading caption plates |

- **Holds are still.** No breathing or floating text (motion-spec.md §4).
- **No bounce.** No bounce or elastic easing on text; replace `back.out` with `power3.out`, `expo.out` or a critically damped spring (VD/SKILL.md:230).

**Emphasis that fits Azure Noir.** Pick one marking per film (VD/references/text-treatments.md "Emphasis").
- **"The house colour"** (on a highlight bar or underline), and "a colour matched to what the word labels", are both sanctioned. So **Azure key words are on-rule**.
- **Tint that settles.** The key word starts lighter and settles to its colour over about 1 s. For us `[house]`: land at #3D9BFF with glow, settle to resting Azure over about 1 s.
- **Read-along highlight.** From taste's `word-highlight`: the statement rests at half ink (about 4:1), turns to ink word by word, and a strong word turns to the accent (TS/assets/moments/word-highlight/meta.json). For us `[house]`: upcoming words at about 45% white, spoken words at 100% white, the key word in Azure.
- **Drawn mark.** A circle or underline drawn on in about 0.5 s (text-treatments.md).
- **One light sweep.** `TextShimmer` sweeps a band across text, linear over 2 s, band width = characters × 2 px (MP/text-shimmer.tsx:18-47). Use it **once** on one key word, never as a loop `[house]`.
- **Glow limits.** taste allows a glow "only on a dark ground, once, behind the key object, still, never spilling onto text" (TS/references/effects-creative.md:27). VD also says neon "does not authorize glowing logos or glowing text" (VD/references/animation-styles.md:127). Word glow is therefore an owner override: keep it tight (blur ≤0.25 em, alpha ≤40%) and static `[house]`. See §7 row 6.

## 3. Motion devices that fit Azure Noir

Each entry gives what it is, when to use it, its timing and ease, and its source. Timing comes from timed sources (motion-spec, text-treatments, taste moments, motion-primitives). VD/references/animation-styles.md:40 forbids inferring motion from its still pictures, so its looks are cited for appearance only.

### Photo and portrait

**1. Picture develops ("film").** A founder photo rises out of a flat grey print: darks first, colour last, settling from 1.06 zoom.
- *Timing:* 1.6 s total on `cubic-bezier(.3,.2,.3,1)`. Keyframes:
  - start: `grayscale(1) contrast(.55) brightness(1.32)`, scale 1.06
  - @30%: `grayscale(.8) contrast(.82) brightness(1.14)`
  - @62%: `grayscale(.35) contrast(.95) brightness(1.04)`
  - end: `none`
- *When:* a named founder's first appearance; once per film (`maxPerPage 1`).
- *Src:* TS/assets/moments/picture-develops/moment.js:138-146 and meta.json.
- *Azure Noir* `[house]`: start at brightness ≤1.0 so it rises out of ink rather than flashing pale, and end on the cool house grade, not full colour.

**2. Halftone print develops (Azure).** The same moment's "print" look. Azure dots on ink; the darkest cells appear first, each dot grows over a short span, and from 58% of the run the print fades away to the photograph.
- *Timing:* 1.8 s default (picture-develops/moment.js:24, 44, 80-109).
- *Build:* Paper `halftone-dots`, tweening `u_radius 0→1.2` and `u_contrast 0→0.55`, then fade up the photo (§4).
- *When:* the founder's origin beat. See §7: taste bans halftone on photographs.

**3. Azure duotone/halftone window.** A rectangle on the quiet side of the portrait shows the same photo in Azure halftone or duotone. The face stays photographic and is never under the window `[house]`.
- *Timing:* the window opens with a clip-path inset wipe, 0.5-0.8 s `power3.out` (the "slab/panel arriving" values in VD/references/motion-spec.md §4).
- *Src:* clip mechanism `inset(0 0 0 x%)` from MP/image-comparison.tsx:105-118. Duotone as "photos printed in two brand colors… making mixed photos match" (VD/references/animation-styles.md:55).

**4. Held portrait, type carries.** Stills are held still with a locked crop and the eyes about 1/3 down on every founder portrait. The caption and the transition do the moving.
- *Why:* "A film of stills falls into a slideshow when every still gets the same slow push" (VD/references/types/brand-film.md "Generated stand-ins…" and Rules 5-6).
- *Optional push:* 1.00→1.04 on `sine.inOut`, on a wrapper (motion-spec.md §4 "Photos"); at most 1 in 3-4 stills `[house]`.

**5. Specimen cut-out.** The person or object is cut out on an ink field, and the key part is marked by an Azure circle or underline drawn on in about 0.5 s.
- *Src:* "a photograph treated as a specimen: cut out on a flat field, labeled, the key part marked" (VD/references/types/explainer.md "Examples"); drawn mark ≈0.5 s (VD/references/text-treatments.md "Emphasis").
- Cut-outs get no fake shadow (TS/references/photos.md:197).

**6. Dim-all-but-one.** In a group or board photo, everything except the subject dims, and a soft Azure radial light sits behind the subject.
- *Timing:* 0.4-0.6 s `power2.out` `[house]`, from motion-spec's small-fade ease.
- *Src:* "Highlighting by dimming everything except one item" (VD/references/types/event-recap-data.md "Examples"). Light: a `radial-gradient(circle, …, transparent 80%)` plus `blur-xl` (MP/spotlight.tsx:72).

**7. Layered parallax still.** An archival photo split into 2-3 depth layers. One camera leg, then a hold of ≥1 s.
- *Timing:* camera leg 1.0-1.4 s `power2.inOut`.
- *Depth:* far layers blur 3-6 px per depth step, 8-12 px at most, at about 0.55 opacity.
- *Src:* look from VD/references/animation-styles.md:50; numbers from motion-spec.md §4 "Depth of field" and "Speed range".

**8. Faces roll call.** Single faces replace each other in one locked frame at about **0.13 s each**, or a counter pinned to faces changes person as it climbs.
- *When:* "40 engineers left with him".
- *Src:* motion-spec.md §5 "Build-ups" (the client-logo exception); "Every 19 Seconds" in event-recap-data.md "Examples".

### Building and place

**9. Pull-back reveal.** Open tight on a detail (the HQ sign, one window); one slowing pull-out reveals the whole building.
- *Timing:* about 1.0 s on `expo.out` or `power4.out`, then hold.
- *Src:* motion-spec.md §4 "Eases" and "Speed range", §7 "Pull back reveal"; VD/references/motion-library.md `zoom-out-workspace-reveal`.
- Needs a 4K still or a vertical-native shot, never a centre-cropped 16:9.

**10. Fluted-glass clear.** The building is seen through ribbed glass that clears to the sharp photo.
- *Timing:* tween `u_distortion 0.5→0` and `u_blur 0.1→0` over 0.8-1.0 s `power2.out` `[house]`.
- *When:* entering a company's chapter. Transitional only.
- *Src:* Paper `fluted-glass` (SHR/shaders/fluted-glass.tsx defaults). taste calls it a "quiet ground" (TS/references/effects-usage.md:100).

**11. Photo chapters wipe.** The next photo uncovers the last one from its foot upward while settling from a slight zoom. The chapter title sits on a small panel at lower left. The wipe takes under half the beat; the hold takes the rest.
- *Timing* `[house]`: the scroll is mapped to the timeline. Wipe 0.6-0.9 s `power3.inOut`; zoom 1.05→1.00 over 1.1 s `cubic-bezier(.22,1,.36,1)` (taste's hero photo settle, TS/references/motion.md:97-101).
- *When:* 3-5 places or eras in one company's story.
- *Src:* TS/assets/moments/photo-chapters/meta.json.

**12. Selective Azure.** A building or city in cool black and white, with one element in Azure (a window, the logo, a route).
- *Timing:* that element colours in over 0.4-0.6 s `[house]`.
- *Src:* "Selective color… pointing at one thing" (VD/references/footage-looks.md).

**13. Focus band (tilt-shift).** A narrow sharp band across a city or campus overview.
- *Build:* stacked `backdrop-filter` layers, each masked by a 4-stop gradient, at 8 layers with blur = index × 0.25 px (MP/progressive-blur.tsx:20-55). Scale the blur 4-8x for a 1080 frame `[house]`.
- *Src:* the look is "Tilt-shift miniature: cities, logistics" (VD/references/footage-looks.md).

### Number and data

**14. Serif money count with an Azure bar.** The form first, then the number lands, then it holds still. The hero number is large with the unit small beside it.
- *Count:* about 30/s for under a second, or a swap once a second; 6-40% of frame height (VD/references/types/event-recap-data.md Rules 8-10; VD/references/text-treatments.md "Giant number").
- *Budget:* taste allows one count per page, 1000 ms (≤1.2 s), with the final figure always present (TS/references/motion.md "Tech budget").
- *Timing:* bar 0.5-0.8 s `power3.out`, then the count over about 1 s with no overshoot. `AnimatedNumber` uses a spring with bounce 0 over 1000 ms and `tabular-nums` (MPD/animated-number/animated-number-counter.tsx:19-21; MP/animated-number.tsx).
- *Build:* write the digits as a pure function of t (MM motion.js:478-492, `count`), not a live spring.

**15. Odometer roll.** The digits roll once like an odometer, the right-most digit turning most. The strips rest on the real figures before and after, never on zeros.
- *When:* a valuation that jumps ($1B to $10B).
- *Timing:* `SlidingNumber`'s spring 280/18/0.3 has ζ≈0.98, so no overshoot ≈ `expo.out` over 0.35-0.5 s `[computed]`.
- *Src:* TS/assets/moments/counter-rolls/meta.json; MP/sliding-number.tsx:13-16.

**16. One against many.** Show scale as one bar rising out of twelve, or 30 blocks beside "30".
- *Timing:* an item-by-item build runs at 0.3-1.0 s per item. A "too much" build speeds up or lands in one burst. The first item stays sharp until the build is done.
- *Src:* event-recap-data.md "Examples"; motion-spec.md §5 "Build-ups"; VD/SKILL.md:229.

**17. Ghost year.** A giant serif year at 12-80% of frame height, at low opacity behind the photo or chart, so few labels are needed.
- *Timing:* cut on, hold 1-2 s.
- *Src:* event-recap-data.md "Examples"; text-treatments.md "Giant single word".

### Transitions and slates

**18. Hard cut on motion, words carried.** The default join for footage: a plain cut mid-move with speed matched on both sides, while the caption line survives the cut. No crossfades in shorts.
- *Src:* motion-spec.md §6-7; VD/references/reference-films.md "Techniques"; VD/references/types/social-short.md.

**19. Ink slate pivot.** A #06070B slate with a radial Azure glow and a serif line.
- *Glow recipe:* 4-6 stops in one hue, then grain at 4-10% and a static dither (against banding). For a corner glow: radius 110-130% with five eased stops, so no ring shows (TS/references/backgrounds.md:87-100).
- *Timing:* the line fades with a small rise, 0.4-0.5 s, about 1% of frame height, and holds 1.5-2.5 s (VD/references/text-treatments.md "Spec or chapter card").
- *Build:* Paper `static-radial-gradient` (§4).

**20. Foreground floods the frame.** An Azure disc, an ink shape or the key word scales through the camera past **all four corners**, with the next scene already behind it.
- *Timing:* about **0.3 s** to cover; `power3.in` into the cut.
- *Limit:* at most twice per film.
- *Src:* motion-spec.md §6 and §7. taste's `iris-opens` variant adds a hairline accent ring on the disc edge (TS/assets/moments/iris-opens/meta.json).

**21. Type carry.** A word from the caption becomes the slate title, or scales to fill the frame in 0.3 s and becomes the next scene.
- *Src:* motion-spec.md §7 "Type carry"; text-treatments.md "Text that becomes an object".

**22. Dip through black.** Use it where footage brightness jumps a long way (the Canva short measured about 100-120 grey levels).
- *Timing:* about 6-10 frames through #06070B `[house]`.
- *Src:* VD/references/visual-ideas.md §2.

### Logo moments

**23. White logo chip lands.** The official mark arrives fast and small, then holds ≥1 s. Every logo appearance has a job (VD/SKILL.md:253).
- *Timing:* `expo.out` over about 0.45-0.5 s (motion-spec.md §4: "Fast arrival (chips, logos, faces) `expo.out`"; §5 example "0.5 · `expo.out`").
- No glow on logos (VD/SKILL.md:247). For chip colour see §7.

**24. Carrier resolves into the logo.** The recurring element (the Azure bar, or the founder window) closes into the mark at the close.
- *Timing:* the logo holds 1-4 s (median 2.7 s), small, 44-76% down, on the film's own surface.
- *Src:* VD/references/types/brand-film.md "The logo moment"; event-recap-data.md "Close"; motion-library.md `logo-assemble-lockup` (4.5-11 s).

**25. Liquid-metal mark** (optional, at most once). Paper `liquid-metal` "Noir" on a one-colour logo for one hero moment (§4).
- *Risk:* taste treats liquid effects as a tech-only "graphic trick" (TS/references/moments.md:27-35).

### Not seek-safe as written

These motion-primitives components need rewriting as pure functions of t inside the runtime's renderer clock (MM motion.js:3-7) `[house]`:
- **Random:** `TextScramble` uses `Math.random` and `setInterval` (MP/text-scramble.tsx:42-72). taste bans scrambled text anyway (TS/references/motion.md "Never").
- **Interval-driven:** `TextLoop` uses `setInterval`.
- **Infinite loops:** `GlowEffect`, `BorderTrail`, `SpinningText` and `InfiniteSlider` repeat forever.
- **Pointer-driven:** `Spotlight`, `Tilt` and `Magnetic`.
- **Real-time springs:** `AnimatedNumber`, `SlidingNumber` and `TextMorph`.

**Spring presets that break the no-bounce rule** `[computed]` (ζ = c/(2√(k·m))):
- `AnimatedGroup` zoom/flip (300/20): ζ 0.58, 10.8% overshoot.
- `rotate` (200/15): ζ 0.53, 14%.
- `bounce` (400/10): ζ 0.25, 44%.
- `swing` (300/8): ζ 0.23, 47% (MP/animated-group.tsx:60-95).

`TextMorph` and `SlidingNumber` at 280/18/0.3 are fine.

## 4. Shaders for a dark noir reel (paper-design/shaders)

### Package facts

- **Package.** `@paper-design/shaders`, the vanilla build: Apache-2.0, "use in … videos … without visible attribution" (shaders/README.md:80-84).
- **Version.** 0.0.82 at clone. Pin it: "we will ship breaking changes under 0.0.x" (shaders/README.md:14).
- **Format.** ESM only (`"type":"module"`, `exports → ./dist/index.js`) with no dependencies (shaders/packages/shaders/package.json).
- **Getting the files.** The clone has `src/` only, no `dist/`. So run `npm i @paper-design/shaders@0.0.82` and copy `node_modules/@paper-design/shaders/dist/` to `film/vendor/paper-shaders/`. A CDN path such as jsDelivr `…@0.0.82/dist/index.js` would likely work but is not verified.
- **Serving.** Chrome won't load module scripts from `file://`. Our KNOWN-LIMITS says the same for hero3d (`~/.claude/skills/motionmaxxing/docs/KNOWN-LIMITS.md:52`), so render through `render.mjs` or a local server.
- **Constructor.** `new ShaderMount(parent, fragmentShader, uniforms, webGlContextAttributes?, speed=0, frame=0, minPixelRatio=2, maxPixelCount=1920*1080*4, mipmaps=[])` (SH/shader-mount.ts:41-64).
  - `frame` is in **milliseconds**, and `u_time = frame*0.001` (:321).
  - It creates a `webgl2` context (:94).
  - The parent must have an explicit size; Paper's injected style makes it `position:relative` (:695-701).
- **Methods.** `setFrame(ms)` (:511), `setUniforms(partial)` (:560), `setSpeed` (:518), `getCurrentFrame` (:506), `setMinPixelRatio` (:553), `dispose()` (:579).
  - With speed 0 there is no rAF loop.
  - `setFrame` and `setUniforms` draw synchronously (`renderUnlessAnimating`, :568).
- **Uniforms.** The vanilla package exports shaders and helpers only; the param→uniform map lives in each React wrapper (`SHR/shaders/<name>.tsx`, `const uniforms = {…}`). Copy that map:
  - Colours: `getShaderColorFromString(hex)`, 8-digit alpha OK, so `#00000000` gives a transparent back.
  - Enums: `GrainGradientShapes`, `HalftoneDotsTypes`/`HalftoneDotsGrids`, `DitheringTypes`/`DitheringShapes`, `GlassGridShapes`/`GlassDistortionShapes`, `LiquidMetalShapes`.
  - Sizing: `u_fit` (`ShaderFitOptions`: none 0, contain 1, cover 2), `u_scale`, `u_rotation`, `u_offsetX/Y`, `u_originX/Y`, `u_worldWidth/Height`, from `defaultObjectSizing` or `defaultPatternSizing` (SH/shader-sizing.ts).

### Determinism rules for a seek renderer

1. **Speed.** Always construct with **speed = 0** and drive from the film clock with `setFrame(tq*1000*k)`, where `k` is the "speed" you'd have used and `tq` is t quantised to the film frame.
2. **Static shaders.** These have no `u_time` (grep): `halftone-dots`, `image-dithering`, `static-radial-gradient`, `static-mesh-gradient`, `paper-texture`, `fluted-glass`. Their animation means **computing uniforms from t** and calling `setUniforms`.
3. **Textures must be loaded.** A texture uniform must be a fully loaded `HTMLImageElement`, or `setTextureUniform` throws (SH/shader-mount.ts:350). `await img.decode()` before construction. Do the same for `getShaderNoiseTexture()`, which `grain-gradient` and `god-rays` need; it returns an `Image` of a data URL (SH/get-shader-noise-texture.ts). React also upsizes images under 1024 px (SHR/set-min-image-size.tsx); do that for SVG logos.
4. **Images only.** Textures accept **`HTMLImageElement` only** (shader-mount.ts:163, 430). That covers founder and building stills, but **not video footage**: pre-render stills or fork `setTextureUniform`.
5. **Canvas size.** The canvas size comes from a `ResizeObserver` (:190). Await 2 rAFs after mounting before declaring ready. Never `display:none` the host (that gives a 0×0 canvas); hide with visibility or opacity.
6. **Pin the pixel ratio to 1.** Set `minPixelRatio=1` (the default is 2) and `maxPixelCount=1080*1920`, and render with `render.mjs --scale 1`. Grain is computed from `gl_FragCoord` (SH/shaders/grain-gradient.ts:22), so grain size changes with DPR.
7. **`preserveDrawingBuffer: true`** (4th argument).
   - `render.mjs` grabs compositor screenshots (`page.shot`, render.mjs:162), which don't need it.
   - `Motion.selfTest` hashes every canvas through `drawImage` into a 2D canvas (MM motion.js:541-544), which does.
   - hero3d sets it too (runtime/hero3d/hero3d.js:622).
8. **Paper grain is static** in grain-gradient and mesh-gradient: computed from position only, not time (SH/shaders/mesh-gradient.ts:96-151). On video it reads as dirt on the lens. Keep `grainOverlay ≤0.06`, and get film grain from **`render.mjs --grain 0.03-0.06`**: seeded per-frame luma noise that "kills banding" (render.mjs:25-27).
9. **Colours.** Override every colour; several defaults are violet (grain-gradient `#7300ff`, mesh-gradient `#9f50d3`, god-rays `#6200fff0`; SHR/shaders/*.tsx).
10. **Contexts.** Keep at most about 4 live WebGL contexts per composition, after taste's web budget (TS/SKILL.md §2, "four live WebGL contexts at most"). Reuse one mount per shader per scene.
11. **Holds.** Animated grounds break "holds are still" (VD/references/motion-spec.md §4). Move them during entrances and transitions; in holds set k≈0, or use the exception "a carrier may keep moving while a number holds".

### Hookup to motionmaxxing `[untested]`

This borrows the runtime's renderer-clock trick: a setter on a plain object, tweened by the film timeline (MM motion.js:105-108). `Motion.last` exposes `tl`, `fps`, `duration` and `ease` (motion.js:527).

The runtime's own renderers also run from `seek()` directly: it calls `renderAt(t)` right after `tl.time(t)` (motion.js:112-116). Our tween is added late, after the awaits. So a seek to the time the playhead is already on, such as frame 0 after the load-time `seek(0)`, may not fire the setter. That is why the snippet paints once right after adding the tween, and why the `__seek` wrapper below is offered as belt and braces.

```html
<div id="win" style="position:absolute;left:0;top:0;width:1080px;height:1920px"></div>
<script type="module">
import { ShaderMount, halftoneDotsFragmentShader, HalftoneDotsTypes, HalftoneDotsGrids,
  getShaderColorFromString as col, ShaderFitOptions, defaultObjectSizing } from './vendor/paper-shaders/index.js';
const sizing = (o = {}) => { const s = { ...defaultObjectSizing, ...o }; return { u_fit: ShaderFitOptions[s.fit],
  u_scale: s.scale, u_rotation: s.rotation, u_originX: s.originX, u_originY: s.originY,
  u_offsetX: s.offsetX, u_offsetY: s.offsetY, u_worldWidth: s.worldWidth, u_worldHeight: s.worldHeight }; };
const raf2 = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
const ready = (async () => {
  const img = new Image(); img.src = 'assets/founder.jpg'; await img.decode();
  const mount = new ShaderMount(document.getElementById('win'), halftoneDotsFragmentShader, {
    u_image: img, u_colorBack: col('#06070B'), u_colorFront: col('#3D9BFF'), u_originalColors: false,
    u_inverted: false, u_type: HalftoneDotsTypes.classic, u_grid: HalftoneDotsGrids.hex,
    u_size: 0.4, u_radius: 0, u_contrast: 0, u_grainMixer: 0, u_grainOverlay: 0, u_grainSize: 0.5,
    ...sizing({ fit: 'cover' }),
  }, { preserveDrawingBuffer: true }, 0 /*speed*/, 0 /*frame ms*/, 1 /*minPixelRatio*/, 1080 * 1920);
  await raf2();                                            // ResizeObserver has sized the canvas
  const M = window.Motion.last, T0 = 12.0, DUR = 1.0;      // develop starts at 12.0 s
  const drive = {}; let cur = 0;
  Object.defineProperty(drive, 't', { get: () => cur, set: t => {
    cur = t; const tq = Math.floor(t * M.fps + 1e-6) / M.fps;
    const p = M.ease.softLand(Math.min(1, Math.max(0, (tq - T0) / DUR)));
    mount.setUniforms({ u_radius: 1.2 * p, u_contrast: 0.55 * p });   // static shader: tween uniforms
    // animated shader instead: mount.setFrame(tq * 1000 * 0.2);       // k = 0.2
  } });
  M.tl.fromTo(drive, { t: 0 }, { t: M.duration, duration: M.duration, ease: 'none',
    immediateRender: false, lazy: false }, 0);
  drive.t = M.tl.time();                                   // paint now: the playhead may already sit at 0
  const seek0 = window.__seek;                             // belt and braces: repaint after every seek
  window.__seek = t => { const r = seek0(t); drive.t = t; return r; };
})();
window.__ready = Promise.all([window.__ready, ready]);     // render.mjs awaits __ready (render.mjs:41, 90)
</script>
```

Set `window.__ready` synchronously at module top level, with no top-level await. A film built with hero3d already sets `__ready` (motion.js:523), so chain onto it as above.

### Shaders that fit, with Azure Noir parameter sets

Defaults are from `SHR/shaders/<name>.tsx`; uniform ranges from the doc comments in `SH/shaders/<name>.ts`. Every Azure Noir value below is `[house]`.

**A. `static-radial-gradient`: the ink slate glow** (no time). Device #19.
- *Params:* `colorBack`, `colors` (≤10), `radius` 0-3, `focalDistance` 0-3, `focalAngle`, `falloff` −1..1, `mixing` 0-1, `distortion`, `distortionShift`, `distortionFreq` 0-20, `grainMixer`, `grainOverlay`.
- *Azure Noir:*
  - `colorBack #06070B`
  - `colors [#3D9BFF, #2E86FF, #123A73, #0A1730, #06070B]` (one hue, 5 stops, per TS/references/backgrounds.md:91-92)
  - `radius 1.1`, `focalDistance 0`, `falloff 0.25`, `mixing 0.9`, `distortion 0`
  - `grainMixer 0.08`, `grainOverlay 0.05`
  - `fit cover`; nudge `offsetY` so the centre sits 35-42% down (taste "lit studio sweep"). Check the sign in a still.
- *Animate:* `radius 0.6→1.1` over 1.0 s `power2.out` on entrance only.

**B. `grain-gradient`: living ink ground** (`u_time`; needs the noise texture).
- *Params:* `colorBack`, `colors` (≤7), `softness` 0-1, `intensity` 0-1, `noise` 0-1, `shape` (wave 1, dots 2, truchet 3, corners 4, ripple 5, blob 6, sphere 7).
- *Azure Noir:* `colorBack #06070B`, `colors [#0A1730, #2E86FF, #123A73]`, `shape sphere` or `blob` (object sizing), `softness 0.8`, `intensity 0.2`, `noise 0.12`, k 0.15-0.25. Keep the Azure area small (≤3% of the frame outside slates, per TS/references/system.md "Colour").

**C. `mesh-gradient`: ink smoke** (`u_time`).
- *Params:* `colors` (≤10), `distortion`, `swirl`, `grainMixer`, `grainOverlay` (all 0-1).
- *Base:* the "Ink" preset (`#ffffff/#000000`, distortion 1, swirl 0.2, rotation 90).
- *Azure Noir:* `colors [#06070B, #0A1730, #06070B, #2E86FF]`, `distortion 0.8`, `swirl 0.1`, `grainOverlay 0.04`, k 0.1-0.2. Use behind a slate line, never behind captions over footage.

**D. `halftone-dots`: the Azure window, and the print develop** (no time). Devices #2-3.
- *Params:* `image`, `colorFront`, `colorBack`, `originalColors`, `inverted`, `type` (classic 0, gooey 1, holes 2, soft 3), `grid` (square 0, hex 1), `size` 0-1, `radius` 0-2, `contrast` 0-1, `grainMixer`, `grainOverlay`, `grainSize`.
- *Azure Noir:* `colorBack #06070B`, or `#00000000` to lay dots over the photo; `colorFront #3D9BFF`; `originalColors false`; `type classic` (crisp) or `soft`; `grid hex`; **`size 0.35-0.45`** (large cells read as deliberate; taste found fine halftone "broken and low-res"); `radius 1.2`; `contrast 0.55`; grain 0; `fit cover`.
- *Animate:* tween `radius` and `contrast` from 0 (see the code above).

**E. `image-dithering`: 1-bit Azure archive** (no time).
- *Params:* `colorFront`, `colorBack`, `colorHighlight`, `originalColors`, `inverted`, `type` (random 1, 2x2 2, 4x4 3, 8x8 4), `size` (px 0.5-20), `colorSteps` 1-7.
- *Azure Noir:* `colorBack #06070B`, `colorFront #2E86FF`, `colorHighlight #2E86FF` (strict 2-colour) or `#FFFFFF`, `type 8x8`, `size 2-3`, `colorSteps 2`, `originalColors false`, `fit cover`.
- *When:* archival press photos inside a window.

**F. `fluted-glass`: glass clears** (no time). Device #10.
- *Params:* `image`, `colorBack/Shadow/Highlight`, `shadows`, `size`, `angle`, `distortion`, `shift`, `blur`, `edges`, `stretch`, `highlights`, `shape` (lines 1, linesIrregular 2, wave 3, zigzag 4, pattern 5), `distortionShape` (prism 1, lens 2, contour 3, cascade 4, flat 5), `margin*`, `grain*`.
- *Azure Noir:* `colorBack #00000000`, `colorShadow #06070B`, `colorHighlight #3D9BFF`, `highlights 0.05`, `shadows 0.25`, `size 0.4`, `shape lines`, `distortionShape prism`, `edges 0.25`.
- *Animate:* `distortion 0.5→0` and `blur 0.1→0`.

**G. `dithering`: Azure dither orb on a slate** (`u_time`).
- *Params:* `colorBack`, `colorFront`, `shape` (simplex 1, warp 2, dots 3, wave 4, ripple 5, swirl 6, sphere 7), `type`, `size`.
- *Azure Noir:* `colorBack #06070B`, `colorFront #2E86FF`, `shape sphere`, `type 4x4`, `size 2`, `scale 0.6`, k 0.1-0.2. Once per film at most.

**H. `god-rays`: light from above, end slate only** (`u_time`; needs the noise texture).
- *Params:* `colorBack`, `colorBloom`, `colors` (≤5), `bloom`, `intensity`, `density`, `spotty`, `midSize`, `midIntensity` (all 0-1).
- *Azure Noir:* `colorBack #06070B`, `colorBloom #2E86FF`, `colors [#3D9BFF59, #2E86FF33, #FFFFFF1A]`, `density 0.25`, `spotty 0.3`, `midSize 0.15`, `midIntensity 0.25`, `intensity 0.45`, `bloom 0.3`, `offsetY -0.55` (the default), k 0.2.
- Once per film; VD avoids "lens flares" (VD/references/motion-library.md:43).

**I. `liquid-metal`: logo moment** (`u_time`).
- *Preparation:* the logo needs `toProcessedLiquidMetal(url)` → `{pngBlob}` → `URL.createObjectURL` → `Image.decode()` (SH/shaders/liquid-metal.ts:391; SHR/shaders/liquid-metal.tsx:142-170). Then `u_image`, plus `u_isImage: true`.
- *Noir preset:* `colorBack #000`, `colorTint #606060`, `softness 0.45`, `repetition 1.5`, `shiftRed 0`, `shiftBlue 0`, `distortion 0`, `contour 0`, `angle 90`.
- *Azure Noir:* `colorBack #06070B`, `colorTint #606060`; `#3D9BFF` gives an azure chrome (the tint uses colour burn). k 0.3-0.5.

**J. `static-mesh-gradient`** (no time). An alternative still ink field. Use the A palette: `positions 2`, `mixing 0.9`, `waveX/waveY 0.3-0.6`, `grainOverlay 0.05`.

**Unfit for Azure Noir:**
- `halftone-cmyk`: subtractive inks on paper; needs a light ground.
- `paper-texture`: cream paper.
- `heatmap`: rainbow ramp.
- `lens-distortion`: chromatic aberration reads as glitch (VD/references/motion-library.md:43 "avoid … glitch effects").
- Also: `water`, `neuro-noise`, `smoke-ring`, `gem-smoke`, `metaballs`, `voronoi`, `dot-orbit`, `dot-grid`, `swirl`, `spiral`, `waves`, `warp`, `perlin-noise`, `simplex-noise`, `color-panels`, `pulsing-border`. These are abstract sci-fi decoration with no job on real footage.

## 5. Taste rules that transfer to video frames

**Typography**
- **Families.** One family, or one display face plus one text face with fixed jobs. Never three faces; at most four font files. Azure Noir's two faces pass (TS/references/layout-v4.md §5).
- **Scale.** Each type level is ≥1.3x the next. Large type takes tight tracking: −0.5% to −4.5% at 40 px and up. No light weight under 20 px (layout-v4.md §5).
- **Case.** Sentence case everywhere; never tracked capitals or small caps for labels (TS/references/system.md "Type"; VD/references/text-and-captions.md "one capitalization rule").
- **Consistency.** One size per kind of element across the piece. Every word is live text, never baked into a picture. Text never shrinks to fit (system.md "Type"). VD agrees: shorten words, never shrink type (VD/references/build-and-qa.md "Cutdowns").

**Colour and contrast**
- **Neutral share.** The frame stays 90-95% neutral. One accent; outside the slates and windows it covers under 3% of the frame. The accent needs ≥3:1 on its ground and any label on it 4.5:1 (system.md "Colour"). `[computed]`:
  - #3D9BFF on #06070B: 7.03:1. #2E86FF on #06070B: 5.72:1. Both fine.
  - White on #2E86FF: 3.52:1, so it passes only for large text.
- **No violet.** OKLCH hue 270-330 is banned (system.md "Colour"). `[computed]`:
  - #2E86FF is at H 257.8; #3D9BFF at 252.9. Both outside the band.
  - #06070B is at H 271.9 but C 0.010, so it is effectively neutral.
  - Never mix Azure with magenta or red in a glow.
- **Dark gradients.** Build them light-first as a radial in one hue with 4-6 stops. Then add grain at 4-10% plus a static dither (against 8-bit banding). Never a two-stop linear gradient as decoration (TS/references/backgrounds.md:87-95).
- **Glow.** Only on a dark ground, once, behind the key object, still (TS/references/effects-creative.md:27).
- **Text over effects.** Text sits only on an effect's quiet part, at ≥4.5:1 (TS/references/effects-usage.md:147).
- **No gimmicks.** No gradient text, no colour accent bars or stripes, no small labels above headlines (VD/SKILL.md:247). Taste adds: no glass/frosted look and no blend modes on text (effects-usage.md:166).

**Photographs**
- **One visual world.** One light, one grade, one register across the set. Black and white is one deliberate frame. Never the same frame twice; a crop or mirror counts as the same frame (TS/references/photos.md:179-182).
- **No mood stock as a stand-in:** a curtain, plant shadows, sky, fog, aurora (photos.md:257-259). VD adds the stock opener: boardroom, hands on a laptop, a city time-lapse (VD/references/reference-films.md "Default versus better").

**Motion restraint**
- **No overshoot.** No curve passes its mark. Eases: settle `(.22,1,.36,1)`, UI `(.2,.8,.2,1)`, travel `(.65,0,.35,1)`, linear for loops (TS/references/motion.md:54-58).
- **Entrances.** About 1.1 s each, transform/scale/opacity only, once (motion.md:93-101).
- **Never** (motion.md:220-233): random blinking, twinkle, glitter, flicker, hue cycling, scrambled text ("every change shows a state, a step or real data"); a loop that plays once; a second underline or indicator style.
- **One mover.** Never two self-moving things in one 900 px window (motion.md "Tech budget"). For us: at most one ambient mover, a shader ground, beside the subject `[house]`.
- **One count per page.** For us: one count per beat; the final figure always present (motion.md "Tech budget").

**Anti-slop for on-screen words.** These apply to slate lines and any written-for-screen text; captions stay verbatim.
- **Banned words** (TS/references/copy-tells.md "First generation"): delve, tapestry, testament to, realm, embark, beacon, multifaceted, paradigm, myriad, meticulous, elevate, unlock, unleash, empower, harness, seamless, effortless, cutting-edge, revolutionary, transformative, game-changer, state-of-the-art, leverage, reimagine, powerful, robust, unparalleled.
- **Banned stock lines:** "Imagine a world where", "It's not just X, it's Y", "Here's the thing", "Let that sink in", "The future of X is here".
- **Banned shapes:** the colon reveal ("One thing changed: X"), and the question answered at once.
- **VD bans** (VD/references/text-and-captions.md "Writing lines"): stacked fragments ("Four villains. One draft."), triplets of parallel lines, "Meet X", "Introducing".

## 6. QA checks worth automating

| Check | What is measured | Threshold | Source |
|---|---|---|---|
| Text size | font px ÷ frame height, per `data-text-role` | ≥3% in a vertical frame for all roles but legal/UI (58 px at 1920); `ui-read` ≥4%. Exact error | VD/scripts/check_render.py:206-215 |
| One size per role | distinct sizes per role across the film; inside a `line`/`opening` | 1. Exact error | check_render.py:282-292 |
| Reading time | time fully visible (opacity ≥0.95) | short < 1.0 s + 0.045 s/char (0.6 s for ≤3 words); long > 2.5x the floor **and** > floor + 3 s. Spoken captions are judged against the VO instead | check_render.py:16-19, 218-220 |
| Unroled text | visible text without `data-text-role` | 0. Exact error | check_render.py docstring |
| Capitalisation | patterns across on-screen lines | 1 (NOTE only) | build-and-qa.md |
| Pop | share of a tween's change in one frame | >0.6 on tweens ≥6 frames; min change 6 px / 0.25 opacity | VD/scripts/motion_check.py:31-33 |
| Stall | gap between words of one line; stop-restart inside a move | ≥0.1 s and <1.5 s apart | motion_check.py:34, 142-154 |
| Stepping | slow drift | <0.5 px/frame for >1.0 s | motion_check.py:35-36 |
| Abrupt | opacity change in one frame, element ≥0.5% of frame, away from a cut (±1.5 frames) | ≥0.5 | motion_check.py:37-38, 62-92 |
| Edge-on | 3D turn while visible | narrow side <15% | motion_check.py:39 |
| Flash | two light elements (lum ≥0.8), each ≥10% of frame, both at opacity 0.2-0.8, overlapping ≥50% | any | motion_check.py:40-41, 104-115 |
| Flicker | a region's mean grey changes on one frame and returns (A-B-A) | Δ ≥6.0/255; return within 0.35 of Δ | motion_check.py:42-43 |
| Empty frame in a strip | per-channel stddev | <6 | check_render.py:442 |
| Blank storyboard frame | stddev; file size | <2.0, or PNG <12 KB | VD/scripts/render_frames.py:74-83 |
| Safe box (9:16) | element boxes | inside 15-65% of height, 6% left, 12% right | VD/references/frame-kit.md "Rendering" |
| Frozen time | stretch with no motion | >0.6 s, except the final hold (≥1.0 s) or one deliberate stop | VD/references/build-and-qa.md "Other checks" |
| Hold length | final state still | ≥1.0 s per scene; payoff ≥1.5 s in shorts | VD/references/motion-spec.md §4; types/social-short.md |
| Frame 0 | first frame | finished picture, not blank or a fade-in | build-and-qa.md; social-short.md |
| Cut strips | frames around each cut | −0.2, −0.07, +0.07, +0.2 s; cuts from `select='gt(scene,0.3)'` | VD/scripts/cut_frames.py:25; build-and-qa.md "Check against the type's numbers" |
| Brightness jump between media | mean luma either side of a cut | ~100-120 levels → shared ground or dip through black | VD/references/visual-ideas.md §2 |
| Repeated frames (choppiness) | `mpdecimate,showinfo` gaps | >1 frame while something should move | VD/references/polish-rounds.md §5 |
| Loudness | `ebur128=peak=true` | −14 LUFS integrated; true peak ≤ −1 dBTP | VD/references/sound-and-voice.md:70 |
| Voice vs music | momentary loudness (0.4 s window every 0.1 s) of stems | voice ≥6 dB above music (`--voice-gap 6`); music fader under VO 0.12-0.18; dip about 8 dB under lines; fade in 0.2-0.4 s / out 0.8-1.5 s | VD/scripts/sound_balance.py:13-22, 43-47, 116; sound-and-voice.md:23, 66-72 |
| Phone copy | file bytes | ≤30 MB (`-crf 25 -preset slow`, +2 crf if over) | VD/references/polish-rounds.md §3; VD/scripts/check_delivery.py |
| Fresh read | a new agent's 3 worst problems | repeat until minor | build-and-qa.md "The fresh read" |
| Muted watch | first-time viewer, sound off | can say what this is | build-and-qa.md |

**Compatibility with our runtime** (observation only `[untested]`):
- `motion_check`'s probe finds the root by `[data-composition-id]`, steps `window.__timelines`, and reads `data-start`/`data-duration` (motion_check.py:46-62).
- Our runtime sets `__timelines.main`, `data-composition-id`, `data-start`, `data-duration`, `data-width` and `data-height` (MM motion.js:118-122).
- So `check_render.py --motion` could plausibly probe our films once captions carry `data-text-role`.
- Our own `look.py`/`lint.mjs` remain the primary gates.

**Cheap wins to add to our pipeline** `[house]`:
- the 3% vertical size floor;
- the WORD_GAP/abrupt/flash tests on caption spans;
- cut strips at ±0.07/±0.2 s;
- the brightness-jump test;
- voice-gap ≥6 dB;
- phone copy ≤30 MB.

## 7. Conflicts with Azure Noir, and what to do

**Rule of thumb.** VD/references/animation-styles.md:127: "An explicit user instruction can override a skill rule; record that instruction and preserve its scope." Log each override below in `direction-notes.md`.

| # | Conflict | Source says | Recommendation |
|---|---|---|---|
| 1 | **Second typeface** (Instrument Serif connecting words) | Bans "accent words in a second typeface"; "an emphasis word keeps the size of its line" (VD/references/text-and-captions.md "Writing lines"); mixed sizes inside a `line` are an exact error (check_render.py:282) | **Keep it**: it is the owner's choice and the house signature. Scope it: serif only on connecting words, never on key words or numbers. Tag bold key words `data-text-role="emphasis"` and serif words `caption`, each at one fixed size. Read, not run: the probe sizes each roled element by its own computed font-size and checks mixed inner sizes only for `line`/`opening` (check_render.py:101-134, 282), so a `caption` container (serif size) holding `emphasis` spans (bold size) should give one size per role `[untested]`. If it still flags, list it as "your call" with the numbers (VD/references/polish-rounds.md §4). Note: VD's ban targets *accent* words; ours puts the second face on the *quiet* words |
| 2 | **55 px bold** | Vertical floor 3% = 57.6 px (check_render.py:213) | Raise the minimum to **58 px**; 60 px recommended. Serif ×1.13 → 66-68 px |
| 3 | **Word-by-word on the voice** | `WORD_GAP 0.1` stall candidates (motion_check.py:34) | Expected. Disposition "voice-synced (text-treatments.md: each word lands with the voice)". Remove only gaps the VO doesn't have |
| 4 | **Bold weight** | taste: never 700/800; size and tracking carry headlines (TS/references/layout-v4.md §5) | Web display rule. VD's video rule wins: "Use a heavier weight… Light, small type doesn't survive a phone feed" (VD/references/types/social-short.md "Rules") |
| 5 | **Azure accent words** | taste: "Highlight by contrast, never by colour… colour inside a word once a page at most" (TS/references/system.md "Type") | VD sanctions "the house colour" as the film's one marking (text-treatments.md "Emphasis"). Keep it; cap at about 1 Azure word per caption chunk and never on serif words `[house]` |
| 6 | **Glow on accent words** | taste: glow never spills onto text (effects-creative.md:27). VD: no gradient text or logo glow, and "neon… does not authorize glowing text" (VD/references/animation-styles.md:127) | Both sources say no. The owner chose it, so keep it under the explicit-user-instruction clause (VD/references/animation-styles.md:127) and log it. Scope: **tight, static, words only** (≤0.25 em blur, ≤40% alpha); **never on logos** |
| 7 | **Halftone/duotone over founder photos** | taste: "No print, grade or effect on any photograph: no halftone, dither, duotone…" (TS/references/photos.md:227); "a halftone over the hero photograph read as broken and low-res" (effects-creative.md:120-121) | VD lists Duotone as a valid style (animation-styles.md:55). Keep the window, bounded: a window or a transitional develop (devices #2-3), never a whole-film filter. Large cells (size ≥0.35, checked at phone size). Never over eyes or mouth. Each founder is seen as a clean photograph at least once |
| 8 | **White logo chips** | Don't recolour official marks (VD/references/media.md:127); real logos keep their own full colours (TS/references/system.md:71) | Use the brand's own published one-colour or reversed mark where one exists. Otherwise the **chip** is white and the logo keeps its official colours. Record the source in `assets/logos/SOURCES.md` |
| 9 | **Real outlets and headlines** | "Media outlets: never real names or logos. Invent outlets" (VD/references/media.md:129) | Written for fictional ads. Documentary receipts must be real and cited; never invent. Ignore this rule for docu reels |
| 10 | **Ink slates with radial glow** | Designed grounds are flat; gradient or glow only if the brand uses one (VD/SKILL.md:250; VD/references/frame-kit.md "grounds") | The brand uses it, so allowed. Use one glow per slate, built per TS/references/backgrounds.md:87-100 (single hue, 4-6 stops, grain plus dither) |
| 11 | **Animated shader grounds and photo pushes** | "Holds are still… no slow drift, breathing, floating" (VD/references/motion-spec.md §4); "every still gets the same slow push" = slideshow (brand-film.md) | Shaders move only during entrances and transitions; k≈0 in holds. Push at most 1 in 3-4 stills |
| 12 | **Narration on screen** | "Never print the narration as on-screen lines" (VD/references/types/explainer.md Rule 3) | Captions are a separate system, allowed burned in for Reels (text-and-captions.md "Captions"). Keep them verbatim and never add a second on-screen line that repeats them. Slates carry only names, numbers and quotes |
| 13 | **Caption at 49% vs faces** | "A line never covers eyes, a mouth…" (text-and-captions.md) | Practical clash with mid-frame portraits. Reframe the photo so the eyes sit about 25-32% down, or put the face below the band, rather than moving the type (brand-film.md "Type and footage") |
| 14 | **Sound effects** | VD has a full sound stage with library effects (VD/SKILL.md:81, stage table "7-9 Sound") | Owner: no SFX. Keep only the VO/music measures (§6). Consistent: "Never a sound on text, a line arriving, or the logo" (sound-and-voice.md:49) |
| 15 | **Scrims over footage** | taste: no scrim or gradient over a photograph (TS/references/photos.md:192) | Prefer a quiet area or a soft local shadow behind the caption block (VD: "pill, outline or soft shadow"). If footage is busy, use a local soft shadow, not a full-frame gradient `[house]` |
| 16 | **Spring presets** | motion-primitives demos use bouncy springs (MP/animated-group.tsx:60-95) | Banned for text (VD/SKILL.md:230). Use ζ≥0.95 or `expo.out` (§3) |
| 17 | **Opening frame** | Frame 0 is a finished picture, never a fade-in, title card or logo (VD/references/types/social-short.md "Rules") | If an Azure Noir cut opens on an ink slate fade-up, move the slate after the hook picture |
| 18 | **Captions in a medium weight with a box** | "Captions… medium-weight sans; a compact backing only when contrast fails" (text-and-captions.md table) | Superseded by #4. Keep the bold-plus-serif style; add backing only where measured contrast fails |
