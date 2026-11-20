# Film 4 · Metered: sourcing notes (picture layer, on HOLD)

Line by line: the best clips and moments I found, with a media id, a source in-point and the reason. Use these to cut to the new timing.

- **Times** are seconds into the source clip. **trimBefore** = seconds × 24, in composition frames.
- **Framing** uses the helper in `picture_layer_snippet.tsx.txt`. `z` is zoom over cover-fit, `fx`/`fy` is the source point to frame on, `ty` is where that point lands vertically. Faces were tuned so the eyes sit about 25–32% down the frame, clear of the 44–54% caption band.
- **Grade on every shot:** `colorCorrection({ saturation: 0.6, contrast: 1.1, exposure: -0.1 })`. All clips muted.
- **Checked on screen:** every primary pick marked ✔ was verified in the scratch review project `d80c778d-cb30-4ccc-a153-0b491ff56387` with contact sheets (subject, eyes clear of the caption band, no channel logo, subtitles or watermark). That project is cut to the 1843-frame (~75 s) mix currently in App.tsx. If that's the re-pace you mean, `picture_layer.json` already fits it.

## Source clips (all already in the Kino library)
| Key | Media id | What | Channel / licence |
|---|---|---|---|
| COF | `f862f338-9642-4d3d-a4d6-6c674c01ef5e` | Building Anthropic, co-founders round table (4-min excerpt) | Anthropic (om2lIWXLLN4) |
| DWK | `be27693e-e731-42e0-8a81-99644e263941` | Dario on the Dwarkesh Podcast (3-min excerpt, 4K) | Dwarkesh (n1E9IZfvGMA) |
| BBG | `078703f6-7720-491e-a007-adae5891928e` | The Circuit, Dario + Emily Chang (6-min excerpt, 4K) | Bloomberg (x2VHFgyawPE), corner icon top-right, keep fx < 0.7 |
| RAIN | `661396c6-55d8-4478-a1dd-e83ae5705eac` | Inside Amazon's new AI supercomputer (Project Rainier, 30 s) | Amazon News (0TnHSRNqDqM) |
| GDC | `ff33b1fd-1a45-4da8-88ca-31233738fcfd` | Inside a Google Cloud TPU Data Center | Google Cloud (FsxthdQ_sL4) |
| TRN | `15cff828-42cb-40f1-ade5-4f4feb3c6c23` | AWS Trainium3 / Trn3 UltraServers (product renders) | AWS (4y3pMGIS6DU) |
| NVDA | `01096f97-82c6-42f7-94af-e9fa48583999` | NVIDIA keynote, COMPUTEX 2023 | NVIDIA (i-wpzS9ZsCs), already in library |
| MSDC | `48d20f04-ceee-4ed4-8589-3f9f254b9b26` | Working at a Microsoft Datacenter (real footage) | Microsoft Datacenters (Q1jFvJ7urdQ) |
| NDQ | `0a20a06e-cf35-474d-8ba1-954aff83ad68` | Nasdaq MarketSite (2015) | Nasdaq (4YRfh1PuatQ) |
| CLAI | `c34639e2-866b-4f3a-bd62-81ed7e789396` | Getting started with Claude.ai (screen recording) | Anthropic (0vZ_UVLhSQQ) |
| PM | `7611f2c5-6700-4dc7-b74f-e23e4208ab17` | How Anthropic uses Claude in Product Management | Claude (91AJ0cpgLlQ) |
| PENG | `10a14094-2961-4b39-850d-513d7b073e6a` | How Anthropic uses Claude in Product Engineering | Claude (ma7oe_5h0ag) |
| ICOM | `c3bdcdfc-2523-4acf-95fe-2ccd5f95daf0` | How Intercom is redefining customer support with Claude | Anthropic (WSkmFZsUpf0) |
| NUC | `362962f7-b3af-4bbd-84c6-d828c7126916` | Brandon brings nuclear know-how to Amazon's data centers | Amazon Sustainability (3piEtGHodl8), **subtitles burned in at bottom**, crop z ≥ 1.4 |
| PYL | `90346963-4126-4bd2-af5b-926f929cb09c` | Drone, power station transmission towers | Artlist, licensed (6204056) |
| NASA | `web-e6270bb8-b8a2-4b5a-869d-61045301c840` | San Juan night lights before/after Hurricane Maria (4K) | NASA SVS 30908, public domain. 1080p copy `web-93983d5d-ca5c-4d77-8eca-5525e6b4bd97`; island-wide version `web-66886afe-ba23-427d-b7b4-73d344fc8c6e` |

## Line → picks (✔ = verified on screen)
**"A company that took in"**
- ✔ COF 171.2 s (trimBefore 4109): wide round table, all founders. Anthropic itself, not named yet. fx .42 fy .45, z 1. Clean from 170.96 to 176.9.

**"…$900 billion of computing."** (whatever isn't covered by your motion)
- ✔ RAIN 0.1 s (2): sunset aerial of the Rainier campus. Clean 0.1–1.9.
- ✔ RAIN 15.6 s (374): long aisle of racks, one worker kneeling. Clean 15.6–18. Before 15.5 it's still cables.
- ✔ RAIN 8.6 s (206): cable close-ups. Clean 8.2–12.

**"Nobody could say why."**
- ✔ RAIN 15.6 s or 8.6 s, as above, to hold the Rainier world.
- Alt: GDC 14.8 s, a dark aisle.

**"Meet Dario Amodei."**
- ✔ COF 185.5 s (4452): Dario in his cardigan at the table, Anthropic's own film. z 1.2, fx .73, fy .35, ty .29. Clean 182–191.
- Avoid 22.3 s: Dario's name lower third.

**"He did not pick one cloud."**
- ✔ DWK 126.5 s (3036): Dario talking. z 1.25, fx .5, fy .22.
- ✔ BBG 149.3 s (3583): Dario close, dark set. z 1.35, fx .53, fy .31. Clean 143–176.

**"…$47 with Microsoft."** (if it ever leaves the motion card)
- MSDC 4.4 s (106): low-angle server racks, no faces, no text. fx .6. Clean 4.4–5.9.
- Alt: MSDC 100.4 s, two technicians walking an aisle (100.4–103).
- Avoid 14 s and 42 s (lower thirds) and 109 s (Microsoft logo sign).

**"Ten gigawatts of power,"**
- ✔ PYL 1.0 s (24): drone toward the pylon over a forest corridor. Clean 0–9.5.

**"held into the 2030s,"**
- ✔ GDC 5.2 s (125): drone aerial of Google's TPU data-centre campus. fx .55. Clean 5.2–9.6.
- Alt: PYL 10.0 s, passing through the pylon.
- Avoid GDC 0–4 (Google Earth zoom with watermark).

**"by a five year old company."**
- ✔ COF 36.0 s (864): Dario laughing with Jared. z 1.2, fx .38, fy .31. Clean 35–38.9; Sam's lower third arrives at 38.99.
- ✔ COF 166.6 s (3998): Jared laughing (orange tee). z 1.15, fx .72, fy .27.

**"Nobody understood what it was all for."**
- ✔ RAIN 24.6 s (590): Rainier hall, empty. Clean 24.5–26.0.
- ✔ GDC 43.6 s (1046): Google TPU hall, empty blue aisle. Clean 43.6–45.

**"Anthropic does not sell software."**
- ✔ PM 115.0 s (2760): hands typing on a laptop with Claude on screen.
- CLAI 247.6 s (5942): the Claude.ai prompt box. z 1.25, fx .35, fy .5. UI text includes the demo user's name, "Steven".

**"It sells thinking,"**
- ✔ CLAI 262.9 s (6310): Claude's thinking asterisk spinning under a prompt. z 1.6, fx .2, fy .35, ty .45.

**"metered by the token."**
- ✔ CLAI 264.1 s (6338): the answer streaming in word by word, 264.1–265.6. z 1.3, fx .26, fy .42, ty .45.

**"A person asks one question"**
- ✔ PM 148.0 s (3552): an Anthropic PM typing at a laptop. z 1.15, fx .45, fy .4, ty .32.

**"…and leaves."**
- ✔ ICOM 13.8 s (331): a man walks away down the office. fx .58. Clean 13.8–15.2.

**"An agent runs for hours and bills the whole time."**
- Left for your real Claude Code screen recording.

**"Revenue went from $41M in 2023 to $17B last quarter."** (beyond the motion)
- ✔ PENG 35.0 s (840): wide of the Anthropic office, an engineer typing at her desk. fx .48 fy .45. Clean 34.8–36.5.
- Alt: PM 37.6 s, the PM at her desk (z 1.15, fx .5, fy .38). PENG 137.6 s, an engineer at her desk.

**"By one investor's count, 55 cents of every enterprise dollar spent on AI models…"** (Claude customer: Intercom)
- ✔ ICOM 19.2 s (461): Intercom team in a glass meeting room. fx .6.
- ✔ ICOM 16.6 s (398): Intercom staff by the window. fx .33.
- ✔ ICOM 36.0 s (864): Fergal Reid, Intercom VP of AI. z 1.2, fy .405, ty .3. Avoid 9.3 s (his lower third).
- ✔ ICOM 113.0 s (2712): an Intercom leader talking about Claude. z 1.3, fx .4, fy .373.
- Avoid ICOM 22–33 s and 59–81 s (animated graphics) and 48–60 s (red slats).

**"…goes to Anthropic."**
- ✔ BBG 105.2 s (2525): Dario in Anthropic's own hallway. z 1.3, fx .375, fy .30.

**"Serving all of it takes chips."**
- ✔ NVDA 1951.0 s (46824): Nvidia's GPU board on the keynote pedestal, Jensen's hand in shot. fy .6. Clean 1950–1958.
- ✔ GDC 24.4 s (586): Google TPU on its board, sharp. 23.3 s is a soft rack-focus.

**"He booked them early."**
- ✔ TRN 15.0 s (360): Trainium3 dies, an AWS render. z 2.0, fy .52, ty .5 keeps the "AWS Trainium3" caption and the "an amazon company" engraving out of frame. Clean 12.9–21.5.
- Rejected: RAIN 5.9–7.5, Trainium2 held over a red board (red-dominant).

**"Power stations are not bought…"**
- ✔ NUC 86.4 s (2074): aerial of a nuclear station across the water, with power lines. z 1.4, fx .49, fy .27, ty .32 crops out the subtitles. Clean 86.1–89.5.

**"…during a blackout."**
- ✔ NASA 11.6 s (278): San Juan's lights going out; the wipe crosses the crop 11.9–12.8. z 2.5, fx .48, fy .26, ty .5 keeps all labels and the legend out.

**"This month the Nasdaq fell 5.5% in a day."**
- ✔ NDQ 40.0 s (960): MarketSite tower, Times Square. fx .55. Clean 39.6–44.
- ✔ NDQ 130.0 s (3120): trading desk screens.
- ✔ NDQ 126.0 s (3024): a trader at his screens.
- Avoid: 52 s (Windows ad on the tower), 97–104 s (TV anchors on screens), 144–149 s (ticker ring full of company logos), 149.7 s onward (CNBC broadcast).

**"The press called this listing the test for AI."**
- ✔ BBG 195.6 s (4694): Emily Chang listening. She is the press. z 1.3, fx .47, fy .35.
- ✔ BBG 169.0 s (4056): Dario answering. z 1.35, fx .62, fy .32.

**"Orders came in six times over."**
- ✔ DWK 149.5 s (3588): Dario, big gesture. z 1.25, fx .55, fy .25. Keep the RODE mic text out (x > .8).
- ✔ COF 166.6 s: a co-founder laughing.
- No Nasdaq or Anthropic footage of the listing day exists yet.

**"Here is the part they leave out."**
- ✔ COF 185.5 s: Dario at the table.
- ✔ BBG 142.8 s (3427): Dario looks down, thinking. z 1.35, fx .52, fy .33.

**"…agreed to buy $26 billion of the stock."**
- ✔ NVDA 4788.6 s (114926): Jensen holds an Nvidia chip up to the camera.
- ✔ GDC 143.0 s (3432): Google data-centre campus aerial. Clean 143–150. Before 142 it's a person in a Google Cloud shirt; 153 s is the end card.

**"The companies selling him the power"**
- ✔ PYL 10.0 s (240): through the pylon.
- ✔ RAIN 26.3 s (631): Rainier at dusk, aerial. **Must end by 27.8 s**; the Amazon logo animates in at about 27.9.

**"are buying into the company burning it."**
- ✔ COF 173.3 s: the round table, wide. fx .78.
- ✔ BBG 155.6 s (3734): Dario close, the ending. z 1.4, fx .55, fy .336.

## Downloaded but rejected
- **Keep thinking with Claude** (`8b1ab51e-e4be-4dc5-af19-848706d42888`): an ad full of stand-in imagery.
- **Microsoft "How Azure Infrastructure Powers Microsoft AI"** (`b5532970-7c3c-4126-a894-2cc371f3f5f8`): collage animation.
- **Microsoft closed-loop cooling** (`30a940b0-f667-4bd8-a069-5194a7e38f8a`) and **What's inside a Microsoft datacenter** (`6d609f50-cd0c-48de-a04b-afb3f6d34c60`): animation and CGI.
- **Google Ironwood unboxing** (`c8ee71e8-8646-4bbe-a05c-cca1443c3ceb`): burned-in subtitles. Its clean moment is 3.6 s (cables).
- **Library power-plant clips** EN_GFQXFbpYwDM and BH_lyplbIYB0aY: provenance unknown.
- **AP Archive / Universal Newsreel 1965 blackout:** AP isn't allowed, and the public-domain newsreel has no downloadable copy.
