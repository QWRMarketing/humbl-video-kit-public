# 3x3 Angle Sheet & Ad Sequence (Cinematic Sheet Composer method)

Mirrors ReelStack's **Cinematic Sheet Composer (#37)** — compose one LOCK + controlled variation across 9 shots. Best for product pages and ad sequences.

## Step 1 — Build THE LOCK (never changes across the 9)
- **Subject identity:** the exact subject (same product/model, same wardrobe, same finish).
- **Environment base:** e.g. seamless sweep / pure white infinity / a fixed location.
- **Base style string:** the full CineSpec (camera + lens + film + lighting). This is locked.
- **DO NOT CHANGE list:** identity, base style string, any palette the user specified.

## Step 2 — Choose 3 axes to vary (3 values each)
Common picks:
- **Angle:** three-quarter front / profile / low hero / overhead / macro detail.
- **Lighting:** soft key / hard rim / backlit silhouette.
- **Distance:** wide establishing / medium / extreme close-up.

## Step 3 — Choose the method
- **Controlled Evolution (ads):** Row 1 = setup (clean hero), Row 2 = escalation (detail/feature), Row 3 = payoff (in-use / context). Change ONE axis per row.
- **True 3x3 matrix (exploration):** each cell combines one value from each axis for maximum controlled diversity.

## Step 4 — Write 9 prompts
Each shot = subject+action, environment, angle/composition, lighting, the locked base style string, atmosphere, then `[aspect ratio]`. Change only 1-2 variables per shot. Think editing sequence, not 9 random images.

```
SHEET: [Subject] — base style locked
LOCK: [base style string: camera + lens + film + lighting + any palette]

SHOT 1 (hero):      three-quarter front, soft key + rim, medium. 1:1
SHOT 2 (alt angle): profile, same light. 1:1
SHOT 3 (low hero):  low angle, backlit rim. 1:1
SHOT 4 (detail):    extreme macro of a key feature, raking key. 4:5
SHOT 5 (detail):    macro of a second feature/texture. 4:5
SHOT 6 (texture):   surface/material macro. 4:5
SHOT 7 (in-use):    subject in its target environment, documentary light. 3:2
SHOT 8 (context):   wider environment shot. 3:2
SHOT 9 (exploded):  exploded / breakdown view (products) or wide hero. 1:1
```

## After generation
Generate the sheet as one 3x3 image, then use **Auto Grid Splitter (#03)** or **Image Splitter (#02)** to cut into 9 frames. Verify colors against any intended palette with **Color Palette Extractor (#07)**.
