# Motion templates

![The three templates](../../docs/img/motion_templates.jpg)

Fill-in motion pieces in the house look. Each is one HTML page (1080x1920, 24 fps): **edit the `CFG` block at the top, nothing else**,
render it to mp4, and drop the clip on the Kino timeline under the caption that speaks it. The templates carry **no text**:
captions come from the caption kit (`kino/film4/founded.tsx`) and stay fixed mid-frame.

| Template | Use it when the voice... | You supply |
|---|---|---|
| `cutout-on-stage.html` (**owner-approved style**, 20 Nov 2026) | introduces a person or a thing | a transparent PNG cut-out (and a still of the place for the ground) |
| `framed-print.html` | names a place, an era, an object; or says a number about a thing | one photo; optionally a second print, or a `figure` that lands under it |
| `many-grid.html` | says a quantity ("fifty computers") | one clear picture of a single unit; it repeats that many times, slowly then in a rush |
| `document-highlight.html` | says a number or claim that lives on a short, mostly visual document | the **real** document cropped to the one line (never a page of text), and where the figure is on it |
| `tile-grid.html` | reads out a list (companies, products, people), then singles one out or says the number for the whole list | one image per name (`prints` for photos, `cards` for official logos); optional `figure` with `layout: above` |
| `flash-sting.html` | needs a 1 to 2 s hook or turn, **once per film** | 4 to 8 stills; each gets a hard black-and-white, Azure halftone or window look |
| `orbit.html` (**owner-approved**, 20 Nov 2026) | says "X made / owns / changed N things" | one cut-out of the subject, 4 to 6 pictures of the things (PNG cut-outs read best), optionally one small related object and one logo; the caption rides the ring, so add no other caption. A canvas page: `render(t)` draws any frame from time alone |
| `blueprint-build.html` (**owner-approved**, 20 Nov 2026) | says "X built / invented / designed this object" | one cut-out of the real object for the end, and the object redrawn as 6 to 9 simple parts in the file's `PARTS` list (about 20 minutes per object). A canvas page; caption stays fixed mid-frame |
| `route-map.html` (**owner-approved**, 20 Nov 2026) | says "from one place to many places": reach, expansion, a network | no pictures: a hub, 3 or 4 close-up cities, the cities of the wide view (name, longitude, latitude, the second its route lands) and the wide view's centre. City names show on the map; the caption stays mid-frame. Map data: `data/map.js` (Natural Earth, public domain) |

They come from the owner's references (`docs/references/owner_refs_2026-11-20.md`): prints, white-outline cut-outs and marked
documents, in our colours (Azure highlighter, not yellow).

## Use one

```powershell
$env:CHROME_PATH = "C:\Program Files\Google\Chrome\Application\chrome.exe"
node skills\motionmaxxing\scripts\render.mjs templates\motion\cutout-on-stage.html out\intro.mp4 --fps 24
node skills\motionmaxxing\scripts\render.mjs templates\motion\cutout-on-stage.html --still 0.3,1.0,2.9 out\stills   # check first
```

1. Copy the template next to your film's assets (keep the relative paths to `kit.css`, `kit.js` and the runtime, or copy those too).
2. Set `frames` to the length of the caption window, and each `at` / `cue` to the **frame the word is heard** (word times come from
   the locked voice).
3. Open the page with `?guide=1` to see the caption band (blue) and the no-text zones (red). Keep the hero clear of the band, or
   make sure a white caption reads over it (`shade`, `falloff`).
4. Render stills, look at them, then render the clip. Import it into Kino and place it at the cue.

## Rules baked in (do not undo them)

- **No white borders or outlines** (owner, 20 Nov 2026: they look bad and AI-made). Prints are borderless photos with a soft shadow;
  cut-outs have no outline.

- **No text-heavy images, ever** (owner, 20 Nov 2026): no advert pages, articles, filings or screenshots full of words. Turn the fact
  into a picture plus the spoken figure. Crop any real document to one short line.
- Every template takes `captions` for a preview with the house caption (fixed mid-frame). In a film the captions come from the edit.

- Fast start, long settle, no bounce; things arrive from a direction that makes sense; shadows fall down-right.
- One thing drifts while the frame holds (the ground, or the picture inside the print, or the push on the document).
- Photos print in black and white unless it is a present-day shot (`colour: true`).
- The marked figure on a document must be readable on a phone: raise `docW` until the text is at least 4 % of the frame height.
- The tile grid keeps the caption band empty on purpose: tiles sit above and below it. Do not add a middle row.
- Logo and UI cards form one symmetric, centred block on a true grid (`kind: 'cards'`, `layout: 'above'`). Only photo prints are
  hand-placed and rotated, and only prints may sit either side of the caption band.
- The sting is the only place fast flashes are allowed. Never run two, and cut out of it on a word.
- A bare dark stage reads as empty: give `cutout-on-stage` a still of the real place as its ground.
- On a light paper ground, use the caption kit's `dark` style or the template's shade so the caption reads.

## Images

- **Real people, documents, logos and products: real files only.** Cut people out with rembg.
- Characters, scenes and props may be generated (`scripts/gpt_image.sh`, prompts written with `skills/image-prompt-builder`):
  see `CLAUDE.md` 4b. One look per film.
- The files in `demo/` are placeholders: the shopkeeper and the store are **AI-generated** (GPT image via ChatGPT, prompts in the
  commit that added them), and the ledger is generated sample data that says so. Replace all three in a real film.

## Add a template

Build it on `kit.css` and `kit.js`, keep every value in a `CFG` block, author motion only through `M.*` / `Kit.*` (no timers, no
randomness), render stills at the entrance, the settle and the last frame, and add a row to the table above.
