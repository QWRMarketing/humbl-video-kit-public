# HUMBL video kit: house rules for Claude Code

You are making humbl.voice reels (9:16, about 60 to 80 s). **Read `docs/STYLE_RULES.md` before any video task**: it holds the
workflow, the look, and what we learned from each rejected and approved version. The hard rules, always:

1. **Captions only.** The only on-screen text is the mid-frame caption (TeX Gyre Heros Bold + Instrument Serif Italic, white,
   centred at 49 % of the height). Nothing in the top or bottom 20 %: no tags, labels, sources, chyrons. Sources go in the post caption.
2. **Captions never move sideways.** Lay the whole phrase out from its first frame and fade each word in place (`Cap` in
   `kino/film4/founded.tsx`). Never render only the words spoken so far.
3. **One accent: HUMBL Azure `#2E86FF`.** No red-dominant frames. Official logos stay unrestyled.
4. **Footage is the thing the voice names**, never a stand-in. No news-broadcast frames, channel logos or burned-in text.
   **Famous film scenes are allowed as context** (owner, 20 Nov 2026): only scenes the viewer recognises as that film, about 2 s or
   less each, never passed off as real footage of the event being described, and logged in the credits. 9:16 means vertical-native footage first; a landscape clip gets a tracked full-height pan, never a centre crop.
4b. **AI images are allowed for motion pieces** (owner, 20 Nov 2026): characters, scenes, objects, illustrations, backgrounds.
   **Never** an AI image of a real, named person or a real event, place, document, product or logo shown as real. Always through the
   house treatment, never raw; one look per film; logged in the credits (GUARDRAILS section 6).
5. **Motion looks hand-made.** About 10 to 15 s of motion per 65 s, always on real footage plates (blurred, darkened), never on a flat
   page or black. Read `skills/motionmaxxing/house/humbl/GUARDRAILS.md` first.
6. **Stock gate.** Entity sheet, 2 to 3 candidates per span, an independent judge scores them, the owner approves a board, and only then
   do you build motion around any pick (`skills/stock-picker/SKILL.md`).
7. **Split of work.** Claude Code: script and facts, voice and mix, captions, card motion, final render. Kino's agent: the cut, motion on
   footage, sourcing. Humans: taste, through timeline comments in Kino (resolve each with a reply).
8. **Cost.** Artlist **image** generation (GPT Image) for motion-piece assets is approved: check the credit cost before each batch
   and say it. Never call Kino `fal` or `reapi`, and never generate video, voice or music (Artlist, fal, seedance), unless the account
   owner says yes in chat for that task. Kino agent credits are per-film approval.
9. **Audio.** Lock the voice before picture. Music sits 10 to 19 dB under the voice. Master every mix: two-pass loudnorm to
   **-14 LUFS / -1.5 dBTP**. Use only music and SFX you hold a licence for on the channel you post to.
10. **Look at your output.** Step through stills at the caption band and read a contact sheet before saying a piece is done;
    say what you checked and what you did not.

11. **Taste before pixels.** For any motion piece, use the `humbl-motion` skill (`skills/humbl-motion`): it picks the device from the
    spoken line, shows 2 to 3 still options for a new look, builds from `templates/motion/`, and checks the result against the
    guardrails and the taste distilled from the design repos (`docs/MOTION_TASTE.md`, `docs/REPOS.md`). Break outside references
    down with `skills/rea-video` first.
12. **Log the run.** Copy `docs/RUNLOG_TEMPLATE.md` to `docs/runs/<film>.md` and fill it in as you go (time per stage, rounds of
    changes, which rules were caught early or late). Write "not recorded" rather than guess.

Setup is in `TEAM_SETUP.md`. Skills live in `skills/` (copy them into `~/.claude/skills`). Never commit footage, renders, audio,
`media_files.json` or any key.
