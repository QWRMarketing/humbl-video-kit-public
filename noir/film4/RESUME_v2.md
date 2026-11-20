# Film 4 "Metered": state on 19 Nov 2026, end of day

Kino project `zClfncEGA3` is the source of truth. Everything below is in it; no v2 mp4 has been rendered.

## Picture
- **Hook (0-130 f):** `blocks/hook/motion_hook_v3.mp4` (Kino `96298a0c`). Owner approved ("looks good"). Built by `blocks/hook/hook3.py`.
- **Metered (767-822 f):** `blocks/metered/motion_metered_v1.mp4` (Kino `220edef3`). Built by `blocks/metered/meter.py`.
- **Captions:** `founded.tsx` `Cap` lays out the whole phrase and reveals words in place (`REVEAL`).
- **Other fixes:** seven-buyers trim 88; Fergal reframed; two Nvidia shots dimmed. All timeline comments are resolved.

## Audio
- **On the timeline:** `audio/FINAL_audio_film4_power.wav` (Kino `ffc74538`), -14.0 LUFS, -1.5 dB peak, 76.78 s. Script: `audio/mix_power.py`.
- **Music:** "The Power of One", Gavin Luke (Epidemic Sound), taken from YouTube (id GhrMO-uMZUM, ~133 kbps). Replace `audio/power/power.wav` with the licensed WAV from the owner's Epidemic account and re-run the script before publishing.
- **SFX (Artlist catalog, licensed):** whoosh f14 and f1547, sub impact f91 and f1788, riser into f692, three ticks f789/797/802.
- **Not yet done:** nobody has listened to this mix; earshot check not run on it.

## To render v2
The local render copy (`work/film4_kino_clean`, `media_files.json`) is stale: it lacks the Kino agent's newer shots, the hook, the meter clip and the new audio. Re-sync it from the Kino project, add the new media ids to `media_files.json`, then run the bridge and mux with `FINAL_audio_film4_power.wav`.

## Tools installed today
- music-skill at `C:\Users\Asus\tools\music-skill`, runtime and orchestra banks at `C:\Users\Asus\tools\mw` (config `local-config.studio.json`).
- earshot (uv tool) with models fetched. Skills `music-production`, `earshot`, `real-sound` are in `~/.claude/skills`.
