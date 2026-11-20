# Third-party material in this repo

| Path | Source | Licence | What we changed |
|---|---|---|---|
| `skills/motionmaxxing` | github.com/Tejashmakwana/motionmaxxing (commit 8c8ec0f) | Apache-2.0 (`skills/motionmaxxing/LICENSE`) | Added `house/humbl/GUARDRAILS.md`, a "House packs" pointer in `SKILL.md`, and our verdicts in `taste/verdicts.md`. Upstream's demo videos (`docs/media`) were left out. |
| `skills/music-production` | github.com/owoevan-dev/music-skill 0.8.0 | MIT (its `surge_host.py` is GPL-3.0-or-later) | none |
| `skills/earshot` | github.com/Leonxlnx/earshot | MIT | none (the Python package installs from the upstream repo) |
| `skills/rea-video` | github.com/JuneYaooo/rea-video (commit 3669923) | Apache-2.0 (`skills/rea-video/LICENSE`, `NOTICE`) | none (the skill only; the CLI installs from the upstream repo; its instructions are in Chinese) |
| `skills/design-taste-frontend` | github.com/Leonxlnx/taste-skill (commit f6b7657) | MIT | text files only (no images or demos) |
| `skills/video-director` | github.com/SallyRS/video-director (commit 21efe30) | MIT | text files only; its vendored UI sound pack is left out |
| `skills-optional/design-taste` | github.com/madebymustafa/design-taste (commit c4a6bff) | MIT | the `skills/` folder only |
| `skills/real-sound` | github.com/Leonxlnx/earshot (`skills/real-sound`) | MIT | none |
| `assets/fonts/texgyreheros-*.otf` | TeX Gyre project | GUST Font License | none |
| `assets/fonts/InstrumentSerif-Italic.ttf` | Instrument Serif | SIL OFL 1.1 | none |
| `engine/kit/textures`, `engine/kit/icons` | ambientCG scans (CC0), Lucide (ISC) | see `engine/kit/CREDITS.md` | none |

Everything else is our own work. Not included on purpose: footage, renders, all audio (Artlist and Epidemic files stay licensed to
the account that downloaded them), the Akira Expanded font, API keys.

## Demo pictures with a licence

| File | Source | Licence | Note |
|---|---|---|---|
| `templates/motion/demo/mac.png` | Wikimedia Commons, "Macintosh 128k transparency.png" by User:Grm wnr (from "Macintosh 128k.jpg") | CC BY-SA 3.0 | made black and white and trimmed; this copy is under the same licence. Demo only: a film that shows it must credit it, so use your own cleared photo in a real film |
| `templates/motion/data/map.js` | Natural Earth 1:50m countries (naturalearthdata.com, via github.com/nvkelso/natural-earth-vector) | public domain | outer rings only, two decimals; rebuild with `templates/motion/data/map_prep.py` |
