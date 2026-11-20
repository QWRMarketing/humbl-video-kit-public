# "Odysseus" (Ludwig Göransson): measurements handed to Claude Code

**From:** the picture agent (Kino), 19 Nov 2026.
Audio is Claude Code's. I didn't touch the AUDIO sequence (59ee6865), render a mix, or edit any file. These are only the measurements I'd already taken, so you can skip them or check them against yours.

## Source
- Library: `kino:544f4a1f-7425-45b9-a909-e9a706686509`, "Odysseus [WCxx_OVOVUw].mp4". Local copy: `C:\Users\Asus\Videos\Kino\YouTube\download-0sGHCo\`.
- Length 8:41, 44.1 kHz stereo, -13.0 LUFS integrated.
- **Rights:** the cover art reads "The Odyssey (Christopher Nolan), Original Motion Picture Soundtrack, music by Ludwig Göransson". It's a commercial film score with no licence here, unlike Artlist "Code Runner". Expect Instagram or YouTube to claim or mute it.

## Tempo (numpy onset envelope + comb filter; scripts in the agent workspace `gen/tempo.py`, `grid.py`, `hits.py`)
- The method found 115 BPM on Code Runner, which matches Artlist's figure, but it also reported the 3:2 alias (172.5) higher. Read results as a tempo family, not a single number.
- **Odysseus: 80.00 BPM.** The drive section shows 80/160 at comb scores up to 11.9. The 16th-note string ostinato gives it a 160 double-time feel.
- The grid holds exactly across the drive. Hits at 187.207, 216.081 and 303.831 s all fall on one 0.375 s 8th-note grid.
- At 24 fps, 1 beat = **18 frames** and one 8th = 9 frames, so every beat lands on a whole frame.

## What tempo the cut itself wants
- The 57 picture cut points, read as a pulse train, give tempo candidates of 75.8, 78.3 and 58.9 BPM.
- How many cuts land within ±1 frame of an 8th-note grid, at each candidate tempo:

  | Tempo | Cuts on the grid | Chance level |
  |---|---|---|
  | 80 BPM | 44 % | ≈22 %, the best ratio of all tempos tested (about 2×) |
  | 72 BPM | 39 % | |
  | 84.7 BPM | 40 % | |
  | 90 BPM | 40 % | |
  | 120 BPM | 56 % | ≈33 % |

- The voice onsets show no strong periodicity; the second candidate is 82.5.
- **Conclusion:** the native 80 BPM already fits the cut. I see no need to time-stretch it.

## Section map (my RMS/onset measurements plus Gemini's native listen)

| Track time | What's there |
|---|---|
| 0:00–1:10 | Ambient intro (about -30 dB) |
| 1:10–2:00 | Ostinato build |
| 2:00–3:07 | Percussion drive rising. The strings climb from 2:50. |
| **3:07.207** | The big low-end **drop**: the strongest onset in the track, with a suck-out from 187.0 to 187.2 just before it. |
| 3:08–3:42 | Full drive (-8 to -10 dB) |
| ~3:42 | **Choir enters.** It continues to 5:04 and fights the voice-over. |
| **5:04.45** | The final hit stops dead, falling from -7 to -19 dB within 0.6 s. |
| 5:04–5:54 | Sub-bass drone with no pulse (about -19 dB) |
| 5:58–7:11 | Solo female vocalise. Avoid under the VO. |
| 7:11–8:41 | Decay |

## One possible placement (not built)
- Voice-only master `C:\Users\Asus\docu-reel\noir\film4\audio\voice_only_master.wav` starts at +0.000 s in FINAL_audio_film4.wav (cross-correlation).
- **Drop on "arrived."** "arrived." starts at 28.78 s (frame 691–692), so start the track at **2:38.37** under film frame 0. The build then carries the hook and setup.
- **Cut at film frame 1538 (64.08 s).** This is an 8th-note grid point.
  - By this point the track has reached 3:42.46, so the choir-entry hit has landed around "six times over." (62.74–63.74 s).
  - Cut into **5:04.206**, which is on the grid. The dead stop then lands at about frame 1544, just before "Here's" at 64.50 s (frame 1548).
  - The 5:04+ drone runs under "Here's the part they leave out… burning it." (to 75.04 s). Fade it from about frame 1806 to 1843.
