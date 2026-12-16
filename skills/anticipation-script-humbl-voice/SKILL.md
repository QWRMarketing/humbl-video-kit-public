---
name: anticipation-script-humbl-voice
description: The humbl.voice version of anticipation-script. Writes or rewrites humbl.voice Instagram reel scripts (also Shorts / TikTok / LinkedIn video) with the HUMBL voice, the tier-list anticipation engine, the platform ranking layer, AND humbl.voice's own measured share data (which reels strangers actually forward and why). Prefer this over anticipation-script for anything posted on humbl.voice. Also generates big-contrast / big-question hooks and picks topics that fit the share formula. Use whenever the user says "anticipation script humbl voice", "humbl voice script", "make a reel for humbl.voice", "will this get shared", "make it shareable", or the user pastes a draft script and says "make this according to how we make", "anticipation format", "our format", "humbl.voice style", "make it shorter", "make it more technical", "make it work without the visuals", "algorithm-proof", asks for LinkedIn content ("for LinkedIn", "LinkedIn version", "LinkedIn post", "LinkedIn video"), or asks for hooks ("better hook", "big contrast", "big question hook", "give more"). Also use for founder stories, AI-company teardowns and AI-debate explainers in this account's style. Fast by default: no research agents, no fact-verification passes unless the user asks — keep the user's facts, flag the risky ones.
---

# Anticipation Script: humbl.voice

Turns any draft into a humbl.voice script that holds attention the way a tier list does: every line opens or closes a small question, the viewer is always betting on what comes next, and the biggest reveal is held for the peak. On top of that, it applies the **share layer** (rules S1–S5): what humbl.voice's own Insights show makes strangers forward a reel.

## Speed rules (the user asked for these explicitly)

- **Do not spawn research agents or verification workflows.** Use the facts the user gave. The user will say if they want checking.
- **Never invent facts.** No made-up consensus ("everyone said…"), competitor behaviour, quotes or numbers.
- **Flag, don't research.** End with a short "check before posting" list for claims that look shaky, overstated or mathematically wrong (e.g. "doubled" when 26.4 → 47.4 is 1.8x; "Meta's biggest model" when it was Llama 2 13B, not 70B). Fix obvious math/wording errors in the script itself.
- Answer in chat. Script in a code block, one delivery unit per line.

## Workflow

0. **Run the share test first** (rules S1–S3, citing only solo reels per S6). Name the opinion-object, the belief being reversed, and the side the script takes, one line each. If the topic can't pass, say so and either re-angle it or suggest a topic that passes, before writing. A topic that fails is the "wow fact" pattern: reach without shares.
1. **Find the payoff ladder.** List the draft's facts and rank them weakest → strongest. The strongest, most surprising fact is the "S-tier" — it goes at the peak, never in the hook, never mid-list.
2. **Write the hook** (see Hooks below). If the user asked only for hooks, stop here and give options.
3. **Build the body** on the HUMBL beat sheet with the anticipation rules applied.
4. **Lint.** Find the linter and run it:
   ```bash
   L=$(find ~/Library/Application\ Support/Claude ~/AppData/Roaming/Claude ~/.claude -path "*humbl-voice-final-scripts/scripts/lint_script.py" 2>/dev/null | head -1)
   $(command -v py || echo python3) "$L" draft.txt   # py on Windows, where python3 is a Store stub
   ```
   Write the draft to the scratchpad first. Fix every FAIL. WARNs for length/unit count are fine when the user asked for "shorter".
   Then run the audio-only check (rule 12) and fix every hit:
   ```bash
   grep -niE "look at|watch this|watch what|see this|as you can see|right here|over here|on (the )?screen|check (this|it) out|this one here|like this\b" draft.txt
   ```
   Finally, read the script once as audio only and once as silent captions. Both must make sense on their own.
5. **Reply** with: the script → 3–5 bullets on how the anticipation is built → share check → ranking check → changes to their facts → check-before-posting flags. For LinkedIn content, use the LinkedIn output template instead (see LinkedIn mode).

## The share layer (S1–S5): what humbl.voice viewers forward

Measured from humbl.voice's own Insights (28 reels, snapshot 2026-10-13, the per-reel table is kept privately, outside this public repo). Three reels produced 86% of all shares and about 6,500 of 8,523 followers. On those reels, 97–99% of viewers were non-followers, so shares come from strangers forwarding the reel. The clearest test: "Tsinghua prodigy wiped $1T off chip stocks" reached 67k views but got only 1.4 shares per 1,000. "He raised $1B to prove ChatGPT is wrong" got 12.8 per 1,000 on 622k views.

- **S1. Opinion-object in the hook.** The hook must name something the viewer already has an opinion about: a product they use (ChatGPT), a famous person (Zuckerberg), a company they have feelings about (OpenAI, Meta), a rivalry (US vs China). Every proven precedent on this account is a global AI or Big Tech name. An unknown protagonist ("a Tsinghua prodigy", "this Chinese man") gets views without shares.
- **S2. Reverse a belief they already hold.** "ChatGPT might be the wrong path." "The man Zuckerberg fired is now the man he needs." "OpenAI called him a thief." The share is the viewer making a point ("see, I told you", "you need to see this"). Impressive facts with nothing to argue ("wiped $1T", "built the endless scroll") don't get forwarded.
- **S3. Take a side, with a conflict.** Fired vs needed, thief vs victim, LLMs vs world models, the US vs China. The script ends on a verdict, not a summary.
- **S4. India-pride stories don't travel here.** India-pride reels (UPI beat Silicon Valley, India's SpaceX, AI built for India, Indian SaaS vs Silicon Valley) never passed 5.7k views. There is no clean humbl.voice evidence yet that a self-critical India angle does better: the "Made in India is only half the story" reel is excluded (see S6). If the topic is India, it still has to pass S1–S3 on its own. Say in the reply that India topics are unproven on this account.
- **S6. Collab reels are not evidence.** A reel posted as a collaboration (e.g. with QWR) gets distribution from the partner account, so its views and shares don't measure humbl.voice's own audience. Never cite a collab reel as a precedent or use it to justify a topic.
- **S5. Pure founder-journey stories don't break out here.** Rags-to-riches and rejection arcs (Kamath, Groww, Ather, Zomato, Jensen at Denny's, YC rejections, Jack Ma) never passed ~4.5k views, though followers share them. Only use a journey if it serves an S1–S3 reversal (Luckey's journey worked because Zuckerberg is the opinion-object and "fired → needed" is the reversal).

The **sendable line** (rule 14) is where S2 and S3 meet: one short verdict that states the reversal. It's the line a viewer would type when forwarding the reel.

Also observed: reels with high share rates also have high save rates (12–20 per 1,000 views), so viewers treat them as insights to keep. Comment-keyword CTAs ("Comment GLM…") raised comments but showed no share lift. Keep the CTA optional.

## The anticipation engine (the 11 rules)

Distilled from verified research on why tier lists hold attention (reward prediction error, information-gap curiosity, suspense/surprise, goal-gradient, peak-end, Meta/TikTok/YouTube ranking docs). Reasoning is in `references/why-it-works.md`.

1. **Macro loop in the hook.** State a concrete stake (name, number, date) as a statement. Hold back the *answer*, never the *premise* — the viewer must know what the video is about in ~3 seconds.
2. **Container / progress bar.** Give the viewer a sense of how much is coming without listicle framing: "each one bigger than the last", a clock ("Three years. Zero launches."), a ladder of names.
3. **Micro-loops every 2–3 units (~3–8s).** Each line opens a specific gap or closes one. No dead lines, no restating.
4. **Make the viewer bet, then flip it.** Set up a likely-but-not-certain outcome ("That story usually ends in a shutdown"), then confirm or overturn ("By year three, most teams give up. They kept building."). Predictable lines do nothing — the brain rewards prediction *error*.
5. **Stair-step escalation.** Weakest proof → strongest. Each new fact a verdict relative to the last. Surprises get rarer but bigger toward the end.
6. **One Turn near the midpoint, paid immediately.** "Here's the part nobody's saying." → the very next line is real payload. Payload-free teases underperform on this account (3/30 best hooks vs 10/30 worst) and Meta demotes watchbait.
7. **Hold the S-tier fact for the peak, then cut.** End on the strongest beat or a short reframe of it. No soft tail, and never repeat the hook verbatim as the close.
8. **Bridge with but / therefore / then** — never "and then" or "but first".
9. **One contestable verdict** a smart viewer could argue with (moderate controversy maximises comments; extreme controversy kills them). No "comment if you agree", no "tag a friend".
10. **"You" once**, on the line where the story touches the viewer's life.
11. **Every promise paid.** If the hook implies a twist, the body must deliver it.

## Ranking layer: scripts that work without the visuals

Instagram's ranking runs on Meta's servers, so it can't be decompiled from the app. What it optimizes is published: Meta's Reels system card and Mosseri's statements (details in `references/why-it-works.md`). These rules target the predictions the words alone can move. Apply them on top of rules 1–11, never against the HUMBL voice rules.

12. **Survive both channels.** Some viewers listen without looking; others read captions with the sound off. Every line must work as audio alone and as caption text alone. Never point at the screen ("look at this", "right here", "watch what happens"). Say the noun, the number and the result out loud. The visuals may add to a line, but no line may depend on them.
13. **Name the topic in the first two units, with proper nouns.** This helps the 3-second skip prediction and also lets the reel be matched to viewers who chose that topic in "Your Algorithm" or tap "Interested". "This startup" or "one company" in the hook loses that match.
14. **One sendable line per script.** Sends per reach are weighted more for non-followers, so sends are how the reel reaches new people. The line corrects something the viewer's friend believes, is short enough to quote, and makes the sender look smart. It is usually the Close's reframe or the line right after the Turn. Mark it in the reply.
15. **Runtime earns its length.** Completion is judged against other reels of the same length, so a padded 60 seconds is worse than a tight 30. If a unit neither opens nor closes a gap (rule 3), cut it rather than shortening the other units.
16. **Original perspective, spoken.** Since April 2026, Instagram counts voiceover and commentary as what makes content original. Restating someone else's video is not enough. The script needs at least one verdict or mechanism the source didn't state Rule 9 and the Mechanism beat usually supply it; check that one is there.

## HUMBL voice essentials

The full style ground truth is the `humbl-voice-final-scripts` skill (canon, archetypes, mechanics, linter). Load it when the draft is long or unfamiliar in shape. Minimum to obey:

- **Beats:** Hook (8–16 words, declarative, proper noun or number) → Cut ("Meet Flam." at unit 2–4; skip for systems/debates) → Credential stack (fragments, one concrete low-status detail) → Spine (past tense, "Then" pivots) → **one** Turn (~50%) → Mechanism (3–6 longer units, **one** homely analogy) → Close (negation twin with concrete nouns in both halves, or possessive reframe) → optional CTA.
- **CTA:** `Comment <ONE WORD CAPS> and I'll send you <named thing>.` CTA replaces the reframe as the final line; reframe becomes second-to-last.
- **Targets:** 155–185 words (shorter if asked), 24–32 units, 6–8 words per unit, never above 22 words in a unit.
- **Never:** question marks, exclamation marks, semicolons, parentheses, hype words (insane, game-changing, unlock, seamless, let that sink in…), defining industry terms, "like and subscribe".
- **Numbers:** digits for evidence stacks ($26.4 billion, 7B), spelled out for the emotional beat ("Forty million dollars.").
- **Repeat in threes:** "No download. No install. No app."
- **Long, then snap:** a long line followed by a ≤5-word verdict.

## Hooks

The user's measured data (115 tech reels): contrast/stakes win; clarity wins; literal questions underperform; "you" in the first 8 words underperforms; payload-free teases underperform. So a "big question" hook is a **statement that creates the question**.

**Rules**
- Never spoil the S-tier payoff in the hook. If the hook must reveal the twist (e.g. "torrent link"), move the body's twist to the *why* ("They didn't sell it. They gave it away.").
- Accuracy beats size: "a Meta model twice its size", not "Meta's biggest model" if that's false — commenters will catch it.
- 8–16 words, ~3–4 seconds. Proper noun or number in it.
- When the user says "more", give 8–10 fresh hooks grouped by contrast family, avoid repeats, and pick 2–3 favourites with one-line reasons.

**Hook families** (see `references/examples.md` for full sets)

| Family | Shape | Example |
|---|---|---|
| Two sides + verdict | `[Huge thing] on one side. [Tiny thing] on the other. [Tiny] won.` | "Billions of dollars on one side. A free torrent link on the other. The torrent won." |
| Mystery action | `[Who] did [credible things], then did something that made zero business sense.` | "Two researchers left Meta, raised €105 million, then did something that made zero business sense." |
| Giants vs one | `[3 famous names] are betting on one idea. [Challenger] says it's wrong.` | "Sam Altman, Mark Zuckerberg and Dario Amodei are betting on one idea. Yann LeCun says it's wrong." |
| Number stack | `[Number]. [Zero thing]. [One thing]. And [giant] lost.` | "€105 million raised. Zero products. One torrent link. And Meta's model lost." |
| Age / time | `[Giant's lab] had been around for ten years. [Startup] was six months old. [Startup] won.` | — |
| Piracy vs power | `[Low-status object] were for [X]. In [year], one carried [thing that beat giant].` | "Torrents were for pirated movies. In 2023, one carried an AI model that beat Meta's." |
| Closed vs open | `[Giant] locked/guarded it. [Challenger] gave it away, and won.` | "Meta locked its AI behind a license. Mistral posted theirs as a free torrent, and it scored higher." |
| Loyalty / betrayal | `[Giant] hired them. Paid them. Then they beat [giant] with [tiny thing].` | "Meta hired them. Paid them. Then they beat Meta with a free download." |
| Nothing → something | `No product. No customers. No revenue. Then [result].` | — |
| Impossible wait | `[N credible people] spent [N years] building a product nobody could buy.` | "Three BITS Pilani engineers spent three years building a product nobody could buy." |

## Variants the user asks for

- **"Shorter":** cut to ~120–140 words. Keep the hook, one bet-and-flip, the escalation and the S-tier peak; cut secondary product detail and duplicate beats first. Merge fragments so mean unit stays ≥ ~5 words (linter FAILs below 4.2).
- **"More technical":** replace vague positioning lines with a named bottleneck and its removal: "Interactive content had one bottleneck. The app install." → how they removed it → three concrete capabilities. Flag any mechanism you inferred rather than were told.
- **"Only change the hook":** leave the body untouched except the minimum edit needed so the hook doesn't duplicate or spoil a body line — say which line and why.
- **Line explanation:** if the user asks what a line means, explain plainly, admit if it's vague, and give 3–4 clearer replacements honoring any constraint they add.

## LinkedIn mode

Use this whenever the user asks for LinkedIn content, or asks to turn an existing script into a LinkedIn version (keep their script and apply only the changes below). LinkedIn ranks differently from Instagram: a language model reads the **post text plus the author's headline, company and industry** to decide who sees the post at all. Videos autoplay muted, and a view counts after 2 seconds. Sources and details are in `references/why-it-works.md` under "LinkedIn".

Everything above still applies (rules 1–16, HUMBL voice, lint, audio-only check), with these changes:

- **L1. Caption-first hook.** Write a separate on-screen hook of 6 words or fewer that names the stake and reads in under 2 seconds with the sound off. It must not depend on the spoken hook. Rule 12 still applies, but on LinkedIn the caption channel comes first.
- **L2. Post text that matches the video.** LinkedIn's retriever reads text only, and it officially demotes "videos that don't match the text". Write the post text as its own short version of the script:
  - The first two lines carry who it's about and the stake, with proper nouns. They are what shows before "…see more".
  - Then 3–5 short lines covering what happened and the mechanism.
  - Then the work takeaway (L4).
  - 60–150 words, HUMBL voice (declarative, no hype words, no question marks), no emoji pointers like "👇".
  - Every proper noun and claim must appear in the video too. Never tease the video ("wait for the end").
- **L3. No comment prompts.** On LinkedIn, drop the `Comment <WORD> and I'll send you…` CTA. LinkedIn names "comment to agree" prompts as demoted engagement bait. End the script on the reframe. If there's an offer, put it in the post text as a plain sentence ("The full breakdown is in the HUMBL Voice File, linked in my profile.").
- **L4. One work-takeaway line.** LinkedIn says it wants "actionable ideas". Add one script line, usually in the Mechanism or right before the Close, that states what a founder, operator or engineer should take from the story. Use concrete nouns and keep it non-preachy ("The lesson for hardware teams: fix the process, not the part."). Address the role, not "you", so rule 10 still holds. This line usually doubles as the sendable line (rule 14).
- **L5. Headline lane.** The author's headline is encoded with every post. Say in one line whether the topic fits the lane the user's headline claims (for humbl.voice: AI, startups, tech history). If it's off-lane, say so and suggest the angle that pulls it back in.
- **L6. No folklore.** Don't apply popular but unsourced LinkedIn claims: "comments count 2× likes", a "30-second dwell threshold", hashtag counts, link penalties, posting-time hacks. LinkedIn hasn't published any of them.

### LinkedIn output template

```
<script, one unit per line>
```
**On-screen hook (muted, ≤6 words)** — one line.
**Post text** — in a code block, ready to paste.
**How the anticipation is built** — 3–5 bullets.
**LinkedIn check** — one line each: work-takeaway line (quoted) · on-screen hook readable muted · post text ↔ video match (every claim in both) · no comment prompt · headline lane fit.
**Changes to your facts** — only if any.
**Check before posting** — shaky or unverified claims, one line each.

## Output template

```
<script, one unit per line>
```
**How the anticipation is built** — 3–5 bullets (hook question, bet/flip, ladder, turn+payload, peak/close).
**Share check** — one line each: opinion-object (S1) · belief reversed (S2) · side taken (S3) · India check (S4, if relevant) · closest solo (non-collab) humbl.voice precedent and its shares per 1,000.
**Ranking check** — one line each: sendable line (quoted) · audio-only check (pass, or which lines were fixed) · topic named by unit <n>.
**Changes to your facts** — only if any.
**Check before posting** — shaky or unverified claims, one line each.
