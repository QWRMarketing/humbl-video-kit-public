---
name: humbl-motion
description: Design and build motion graphics for HUMBL / humbl.voice reels with house taste. Use this whenever a reel needs a motion piece, an animated card, a hook, a sting, a counter, a logo or list moment, a cut-out or print treatment, a new motion template, or when someone says a motion piece looks generic, cheap or AI-made, and before animating anything for a HUMBL video. It decides WHAT to make from the spoken line, shows still options first, picks or builds a template, and checks the result against the house guardrails and the taste distilled from the design repos (video-director, taste-skill, design-taste, motion-primitives, hyperiux, better-design, paper shaders) and the owner's references.
---

# HUMBL motion

You design motion the way a director does: decide what the line needs, show stills, then animate with measured timing, and
look at the render before anyone else does. The taste is written down; use it instead of your first idea.

## Read first (in this order)

1. `references/guardrails.md`: the owner's hard rules for motion (captions only, hand-made look, AI-image limits, the human-made check).
2. `references/motion-taste.md`: what device fits which line, the numbers for how it moves, the frame and motion checklists.
3. `references/owner-refs.md`: the reels the owner pointed at, the devices to borrow, and the decisions already made.
4. Only when you need a source or a parameter: `references/digest-video.md` (video-director, taste-skill, motion-primitives, shaders)
   and `references/digest-ui.md` (ten UI repos, frame and motion checklists).

The owner's decisions beat everything; then the owner's references; then motion-taste; then the outside repos.

## Workflow

1. **Get the line and its time.** The motion piece exists for a caption window on the locked voice. Note the frame each word is heard.
2. **Say what the viewer must believe** at that line, in one sentence. If nothing needs proving or showing, use footage instead:
   motion is 10 to 15 s of a 65 s film.
3. **Choose the device from the table** in motion-taste section 2. Prefer an existing template in the team repo
   (`templates/motion/`: cutout-on-stage, framed-print, document-highlight, tile-grid, flash-sting; or the Film 4 pieces in
   `noir/film4/blocks/`). Do not repeat a device within 10 s.
4. **Show stills first** when the look is new or the piece is a hero moment: 2 or 3 options that differ in idea, rendered as frames
   in house colours, for the owner to pick. For a routine use of an approved template, one still for confirmation is enough.
5. **Get the material.** Real people, documents, logos and products are real files (cut people out with rembg). Characters, scenes
   and props may be generated: write the prompt with the `image-prompt-builder` skill, generate with `scripts/gpt_image.sh`,
   one look per film, and put every generated image through the house treatment.
6. **Build.** Fill the template's `CFG`, or build a new piece on `templates/motion/kit.css` and `kit.js` with the motionmaxxing
   runtime. Use the durations, eases, staggers and holds from motion-taste section 3. No text in the piece: captions carry the words.
7. **Look.** Render stills at the entrance, mid-move, settle and last frame; open with `?guide=1` to check the caption band; run the
   frame checks (motion-taste section 4) and the motion checklist (section 5). Fix what fails before showing it.
8. **Human-made check** (guardrails section 3): an independent judge answers the six questions from a contact sheet. Any "yes" is fixed.
9. **Deliver** the mp4 for the Kino timeline plus one line on what it shows and what you did not check. If you made a new reusable
   piece, add it to `templates/motion/` with a `CFG` block and a row in its README.

## What good looks like here

- One idea per piece, read in under a second, performing the claim instead of captioning it.
- Real material treated as a physical thing (a print, a document, a cut-out), on a footage plate or paper, under one light.
- Fast arrivals with long settles, uneven staggers, then stillness with one living thing.
- One Azure accent with one meaning. Nothing that glows, floats, bounces or flickers.
- It would pass as hand-made by a small studio, and it could only belong to this film.

## When the owner gives a new reference

Break it down with the `rea-video` skill plus your own look at a contact sheet, write what it does and what conflicts with the
rules into `docs/references/` in the team repo, and ask the owner to decide each conflict. A device becomes house style only
when the owner says so; then add it to motion-taste and, if reusable, build it as a template.
