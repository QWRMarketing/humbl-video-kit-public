# ReelStack Toolkit — full image pipeline

reel-stack.com/toolkit ships 45 free browser tools. These are the ones relevant to creating images, in pipeline order. (Most run in-browser, no signup; some are rate-limited cloud tools.)

## 1. Compose the prompt
- **#34 Prompt Builder** (Image, 60/hr) — the 13-axis cinematic formula. This skill replicates it. https://reel-stack.com/toolkit/prompt-builder/
- **#37 Cinematic Sheet Composer** (Image, 10/hr) — 3x3 angle sheets, 9x9 storyboards, ad sequences, 5-cut briefs.
- **#35 Camera Movement Builder** (Video) — add motion (pan/dolly/speed/duration) for image-to-video.
- **#38 AI Film Storyboard** (Video) — storyline -> shot list with image/video/sound prompts.
- **#36 Image to Prompt** (Image, 15/hr) — reverse a reference image into a prompt.

## 2. Generate
Paste the prompt into Midjourney, Flux, Imagen, DALL-E, Seedance, Runway, Sora, Veo, Kling, or ComfyUI. (ReelStack composes prompts; it does not generate images.)

## 3. Cut & process
- **#03 Auto Grid Splitter** (Image) — auto-detect a 3x3 grid, pick cells, download individual frames.
- **#02 Image Splitter** (Image) — split into NxN grids manually.
- **#26 Background Remover** (Image, 10/hr) — isolate a product render onto a clean background.
- **#45 LUT Studio** (Image) — apply / build / extract 3D LUTs (film-stock grades) for consistency across a set.

## 4. Verify & ship
- **#07 Color Palette Extractor** (Image) — confirm the output's dominant colors match an intended palette.
- **#16 Aspect Ratio Calculator** (Video) — confirm crop dimensions.
- **#01 Image Compressor** (Image) — shrink for web, zero upload.
- **#04 Image Format Converter** (Image) — export to .webp / other formats.
- **#40 Alt Text Generator** (SEO) — WCAG alt text for each shipped image.

## Other toolkit categories (not image-creation, for reference)
Video: YouTube transcript/thumbnail/tags, call sheet. Audio: transcriber. Text: summarizer, translator, screenplay formatter, counter. SEO: title analyzer, meta tags. Social: carousel splitter, hashtag/repurposer, top-videos analyzer. Dev/Utility: JSON, regex, QR, invoice, etc.

## Suggested flow
1. This skill -> prompt.  2. Generate in your model of choice.  3. (If a sheet) Auto Grid Splitter -> 9 frames.  4. Background Remover for product renders.  5. Color Palette Extractor to confirm palette.  6. Compressor + Format Converter -> web format.  7. Alt Text Generator.
