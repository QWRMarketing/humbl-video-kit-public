# Azure Noir: the block framework

How every 3–5 second block of a HUMBL reel gets made, so the style stays the same from film to film.

Proof: `film4/blocks/b1/` (0:00–0:06 of the Anthropic IPO film).

## The look (fixed)
- **Ground:** ink (#06070B) with depth: a radial lift, a faint Azure glow behind the hero, and a receding Azure floor grid. The ground is never a flat void.
- **Colour:** white type and one accent, Azure (#2E86FF, #3D9BFF on dark). No red, cream, yellow or warm grey.
  - Photos and cut-outs are graded black and white (grayscale, contrast 1.25–1.3) with an Azure rim light.
  - Official logos are the one exception: shown as published, never recoloured.
- **Type:** TeX Gyre Heros Bold for content words, Instrument Serif Italic for connectors.
  - Captions are 60 px at 49 % H. Every word is placed from the start and rises in on its onset, so the line never jumps.
  - One hero number or word per block, up to 330 px, in Azure.
- **Finish:** grain once at render (`--grain 0.04`), vignette, and no other overlays.
- **Sound:** VO plus music bed, no SFX.

## The block recipe (every 3–5 s)
1. **Spec.** Write the line, what the viewer must believe, the one hero (number, face or object), and the receipt (where the fact comes from).
2. **Hunt: 3–6 real images per block.** Use the subject's own media, Commons/CC, official press kits, and our licensed library. Log each image's licence. No AI images, no news frames, no stand-ins (stock-picker rules).
3. **Prep.** Cut out with `rembg` (isnet-general-use) and crop to the bounding box. Then grade to B&W in CSS, add the Azure rim (drop-shadow), and add a drop shadow for depth.
4. **Compose.** Use three layers:
   - the world: ground and floor;
   - the hero: a cut-out in 3D (perspective 1400), or a B&W photo with a push;
   - type: the hero number and the caption.
   Exactly one hero per frame, placed in the upper 45 %, with the caption band kept clear.
5. **Animate,** using only the motion vocabulary below. Frame 0 is already moving. Cut on motion every 0.8–2 s.
6. **Check.** Render stills at each beat and look at them: is the caption readable, is there one hero, is anything red, is anything empty. Then have the independent judge score the picks, then render with the audio.

## Motion vocabulary (pick from these, never invent per film)
| Device | Use | Timing |
|---|---|---|
| **Slam with trails** | the hero number or word lands with 2 Azure ghosts lagging behind | crashIn 9 f; ghosts +1/+2 f; drift apart 30 f |
| **Turning object** | a real cut-out (chip, card, product) turning slowly in 3D | rotationY over the whole shot, cruise |
| **One becomes many** | the native move: one object multiplies into a swarm flying in from depth | 28 copies, staggered 0.7 f, softLand 16 f |
| **Receipt block** | the filing or headline sentence set in serif; an Azure block sweeps under the key figure | scaleX 0→1, softLand 12 f |
| **Photo push + bar** | B&W photo pushing in; an Azure bar wipes across it on the key word | push 1.12→1.2; bar whip 8 f |
| **Source tag** | a pill naming the source and owner of the photo | softLand 8 f |
| **Word captions** | the line fixed at 49 %, words rise 12 px and fade in on onset | 4–6 f |

## Tools
- Runtime: the motionmaxxing seek-safe GSAP (`runtime/`). Render with `render.mjs --fps 24 --crf 16 --grain 0.04`.
- Cut-outs: `rembg`, run from `C:/Users/Asus/tools/docu-reel-py`.
- Stock: `engine/tools/stock.mjs` (Commons, Archive, NASA), with licences logged.
- Captions: `film4/audio/captions_v3.json` (the script's words timed to the VO).
- Taste: design-taste-frontend plus `research/DIGEST.md`. Founder photos are shown clean before any treatment.
