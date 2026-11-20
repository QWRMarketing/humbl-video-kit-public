# @founded style kit: measured, for Film 4's picture layer
Measured 19 Nov 2026, following `skills/video-style-reference`. The numbers live in code in `/style.ts`.

## References
| Project | Id | Aspect | Length |
|---|---|---|---|
| Dario Amodei - founded cut | `S3CpFx2l0P` | 9:16 | 1726 f |
| Anthropic - the queue (founded) | `JbcLWXfDsO` | 9:16 | 1705 f |
| Anthropic IPO - the blob (founded look) | `Yh8h8tJDym` | 16:9 | 1412 f |

All three render footage through the same `Shot` + `GradeLayers` code in `founded.tsx`. This project's `founded.tsx` has a byte-identical copy (lines 28–77).

## Rhythm (timelineGet, picture shots only; cards, slates, motion and captions excluded)
| | Dario | Queue | Blob | **Pooled (102 shots)** |
|---|---|---|---|---|
| Picture shots | 59 | 27 | 16 | 102 |
| Median | 21 f | 28 f | 21 f | **24.5 f (1.02 s)** |
| P10 / P25 | 14 / 16 | 19 / 22.5 | 12.5 / 15.8 | **14 / 17** |
| P75 / P90 | 32 / 37.6 | 35 / 43 | 36 / 41.5 | **33 / 41** |
| Min / max | 8 / 101 | 16 / 79 | 11 / 52 | 8 / 101 |
| First cut | 16 f | 16 f | 21 f | **16 f** |
| Cuts per second | 0.92 | 0.53 | 0.85 | |

- **Holds:** Dario interview shots hold 35–52 f. Cards and slates hold about 28 f (median). Long holds (69–101 f) are rare and reserved for one big image.
- **Moves:** every shot moves. In the Dario cut: 50 `in`, 7 `out`, 3 `none`. In the queue: 19 `in`, 12 `out`. Push rate is Shot's default 0.035/s; there are 6–7 punch-ins per cut.

## Look (projectScreenshot pixels, caption band excluded)
| | Mean luma | Black floor (p2) | Highlight ceiling (p98) | Saturation | Warmth (R−B) |
|---|---|---|---|---|---|
| Dario cut, 4 footage frames | 0.205 | 0.061 | 0.633 | 0.350 | +0.057 |
| Queue cut, 5 footage frames | 0.325 | 0.091 | 0.656 | 0.313 | −0.016 |
| My first pass (colorCorrection sat 0.6) | 0.30–0.36 | **0.03–0.06** | **0.75–0.79** | **0.19–0.27** | +0.01–0.06 |

- **What the founded look is:** low-key and warm, with blacks lifted (about 16/255, from a `lighten` layer at rgb(15,11,10)) and highlights held near 0.65. White type stays the brightest thing on screen. Natural saturation (about 0.33), a light warm overlay, a cool soft-light layer, a vignette, and scanlines plus grain from FINISH.
- **Why my first pass missed it:** the first brief's "cool, saturation 0.6, exposure −0.1" grade crushed the blacks, let highlights run to white, and desaturated the footage. It did not match the references.
- **The fix:** render every footage shot through `<Shot>` from `./founded`. That gives brightness 0.86, contrast 1.07, saturate 1.06 and the GradeLayers stack: one grade, identical to the references. Bright plates (white UI, sky, lit aisles) get `dim` 0.8, as the references do (0.68–0.9).

## Framing
- 9:16 throughout, faces high: eyes 25–32 % down the frame (the references sit at 0.23–0.32), with the caption band at 44–54 %.
- Landscape sources are reframed on the subject with `Shot`'s `cx`/`cy`/`zoom` (crop window plus scale origin), not centre-cropped.
