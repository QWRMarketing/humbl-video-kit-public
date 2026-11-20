# Hook brief for Claude Code: the YouTube Short + motionmaxxing (frames 0–150)

**From:** the picture agent (Kino), 19 Nov 2026, at the owner's request.
**Owner's comment** (`cKvtrj8ZgcnBl8cKqjEBp`, at frame 63): "I want to work on this at the end - but instead of this animation and motion - i want to add this video - https://youtube.com/shorts/X7lUh5rWJlI and then use claude code motionmaxing repo to make a crazy hook well done thought of using multiple references and crazy motion on of this footage in a clean founded style video reference way".

The owner wants this done at the end. Nothing on the timeline has changed yet.

## The footage (already in the library)
- `kino:8ec5e5d3-8de0-4fed-ba62-c076b007f7e2`, "Dario Amodei, Sam Altman [X7lUh5rWJlI].mp4".
- 30 s, **vertical 480×854**, 24 fps, has audio (mute it; the VO is the only voice).
- Two men in suits DJ on a sunlit rooftop.

| Time (s) | What happens |
|---|---|
| 0–10 | Snacking and banter |
| 13.8 | Headphones handed over |
| 16.3 | Headphones go on, a huddle |
| 18.8 onward | DJing |
| 23.8 | Fingers up, the energy peak |
| 26–29 | Dancing |

- **⚠ Resolution:** 480×854 is low. At 1080×1920 it's a 2.25× upscale, so it will look soft. Lean on graphic treatment (halftone, cut-outs, punch-ins on faces, the founded grade and grain) rather than clean full-frame plates.
- **✅ Owner decision (19 Nov):** use the Short anyway. It's fine as a playful, parody hook, so the no-AI / no-stand-in rule is waived for this clip only.
- **Do NOT label the two men as Amodei and Altman.** No name tags, captions, callouts or motion graphics that identify them as either person. The YouTube title calls them that, but they don't clearly match and may be lookalikes or AI. Treat them as two anonymous suits at the decks, a mood and energy plate for the hook. Real Dario footage elsewhere in the film keeps his name.

## The window
The hook is "A company that took in $4.6 billion last year has signed up for $900 billion of computing." Word onsets (words.json / lookupTimelineText):

| Frame | Word |
|---|---|
| 0 | A company |
| 14 | took |
| 18 | in |
| ~31 | $4.6 |
| 40 | billion |
| 48 | last |
| 64 | year |
| 72 | has |
| 78 | signed |
| 83 | up |
| 87 | for |
| 91 | $900 |
| 103 | billion |
| 128–142 | of computing. |
| 152 | Nobody could say why. |

On the timeline now:

| Frames | Clip |
|---|---|
| 0–14 | PIC 01, founders' round table |
| 14–30 | PIC 02, punch-in |
| 30–130 | "02 MOTION revenue card -> $900.9B card" (motion_b24v4) |
| 130–152 | PIC 03, Rainier sunset aerial |
| 152–166 | PIC 04 |

"Instead of this animation and motion" means replacing **02 MOTION (30–130)**, and probably PIC 01–02 too, with the Short plus your motion. Hand back into the Rainier aerial at 130, or at 152 on "Nobody".

## What the owner asked for
A "crazy hook", well thought out, using **multiple references** and **crazy motion** on top of this footage, but **clean, founded-style**:
- the founded grade (`<Shot>`/`GradeLayers` in `founded.tsx`), HUMBL Azure `#2E86FF` as the accent;
- captions at 44–54 % H;
- scanlines and grain from FINISH.

Keep the two money beats legible: "$4.6 billion" against "$900 billion". The old card did that, so the motion should carry the numbers against the footage.

## Rules
- Never fal or reapi.
- No AI-generated imagery.
- No logos, chyrons or watermarks.
- No red-dominant frames.
- Footage muted; VO untouched.
- Faces' eyes 25–32 % down the frame.
