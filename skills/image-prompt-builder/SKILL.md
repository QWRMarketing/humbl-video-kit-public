---
name: image-prompt-builder
description: Build director-grade cinematic AI image prompts using the ReelStack 13-axis formula. Use whenever the user wants to create an image, an image prompt, a hero/product/lifestyle shot, a 3x3 angle sheet, an ad sequence, or wants to reverse an image into a prompt. Trigger on "image prompt", "make an image", "cinematic prompt", "product shot", "hero render", "prompt for Midjourney/Flux/Imagen/DALL-E/Seedance/Runway/Sora/Kling/ComfyUI", "angle sheet", "3x3 grid", "shot sheet", or "image to prompt". Produces deterministic, paste-ready prompts grounded in real cinematography vocabulary.
---

# Image Prompt Builder

A formula-based image-prompt composer modeled on the **ReelStack Prompt Builder** (reel-stack.com/toolkit). It turns a one-line idea into a director-grade prompt for Midjourney, Flux, Imagen, DALL-E, Runway, Sora, Veo, Kling, Seedance, or ComfyUI.

This is a **deterministic template fill**, not a chat wrapper: pick the axes, drop in subject + environment, get a clean prompt in the structure pro commercial workflows use. Same selections always produce the same prompt, and it's fully editable afterward.

## When to use
- Creating any single image / image prompt.
- Building a 3x3 angle sheet or ad sequence for one subject.
- Reverse-engineering a reference image into a reproducible prompt.

## How to apply a brand or style
This skill is brand-agnostic. If the user has a brand palette, typeface, or look, ask for it (or read their provided style guide) and feed those values into the relevant axes — accent color into Lighting/Filter, surface into Environment, mood into Atmosphere/Look & Feel. Do not assume any brand.

---

## THE FORMULA (13 axes + subject)

ReelStack exposes 13 axes. Fill the ones that matter, in this assembly order:

```
[STYLE] of [SUBJECT + ACTION], set in [ENVIRONMENT].
Captured with [CAMERA BODY], [FOCAL LENGTH], [LENS TYPE], [FILM STOCK].
[LIGHTING SOURCE], [LIGHTING STYLE], [ATMOSPHERE] mood.
[SINGLE ANGLE / MULTI ANGLE]. [LOOK & FEEL]. [FILTER / EFFECT]. [ASPECT RATIO] format.
```

The 13 axes: **Style · Camera Body · Focal Length · Lens Type · Film Stock · Lighting Source · Lighting Style · Atmosphere · Single Angle · Multi Angle · Look & Feel · Filter/Effect · Aspect Ratio** — plus **Subject·Action** and **Environment**.

Every option (real cameras, 50+ lenses, 100+ film stocks, lighting, atmospheres, 30+ film-reference looks, filters, ratios, environments) with its exact prompt fragment is in `references/cine-libraries.md`. Select from there — do not invent technical terms.

**Filled example:**
> A cinematic film still of a detective walking rain-soaked streets at night, set in neon-lit Tokyo. Captured with ARRI ALEXA 35, 35mm standard lens, Cooke Anamorphic/i, CineStill 800T. Neon lights, low-key lighting, mysterious mood. Eye-level medium shot. Blade Runner 2049 aesthetic. Halation, anamorphic oval bokeh. 2.39:1 format.

### Coherence rules (so choices reinforce each other)
- Anamorphic lens → 2.39:1 ratio. Night/neon → CineStill 800T or Vision3 500T (never 50D).
- Golden hour → warm atmosphere (epic/nostalgic), not cold. 16mm → gritty/raw, not pristine.
- No high-key + ominous. No overcast + lens flare (no light source = no flare). Look & Feel drives lighting + film stock + atmosphere together.
- Pick deliberately; the optical imperfections (halation, anamorphic bokeh, grain) are what make output read as film, not generic AI.

---

## WORKFLOWS

### 1. Single image
1. Read `references/cine-libraries.md`.
2. Pick the axes that fit the shot (skip what doesn't matter).
3. Assemble using the formula. Output the paste-ready prompt + a one-line note of the style and aspect ratio.

### 2. 3x3 angle sheet (one subject, 9 controlled shots)
Modeled on ReelStack's **Cinematic Sheet Composer**. Lock identity, vary controlled axes. Full method in `references/sheet-composer.md`. Best for product pages and ad sequences.

### 3. Reverse (image → prompt)
Describe the reference along the 13 axes, then output the assembled prompt (mirrors ReelStack's "Image to Prompt" tool).

---

## THE REELSTACK PIPELINE (which free tool for which step)

These prompts feed a full free pipeline on reel-stack.com/toolkit (45 browser tools). Map in `references/reelstack-pipeline.md`. Short version:
- **Prompt Builder (#34)** → this skill's job: the prompt.
- **Cinematic Sheet Composer (#37)** → 3x3 / 9x9 / ad-sequence prompts.
- **Image to Prompt (#36)** → reverse a reference.
- Generate in Midjourney/Flux/Imagen/Seedance.
- **Auto Grid Splitter (#03) / Image Splitter (#02)** → cut a 3x3 sheet into 9 frames.
- **Color Palette Extractor (#07)** → check output colors against an intended palette.
- **LUT Studio (#45)** → apply a film-stock grade for consistency.
- **Background Remover (#26)** → isolate product renders.
- **Image Compressor (#01) / Format Converter (#04)** → ship as web .webp.

---

## OUTPUT STYLE
- State the style and aspect ratio with each prompt.
- Give the prompt as one clean paragraph, paste-ready — no markdown inside the prompt itself.
- For multiple images, number them and keep the locked DNA identical across the set.
- If the user names a target model, keep the natural-language phrasing (it translates across all of them); only append model-specific flags (e.g. `--ar 16:9 --style raw` for Midjourney) when asked.
