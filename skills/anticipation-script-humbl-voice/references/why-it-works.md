# Why the anticipation engine works

Condensed from a multi-lane research pass (Oct 2026) on why tier lists hold attention. Strength tags: **Strong / Moderate / Weak / Contested**. Nothing here was tested on 30–60s reels directly; the jump from lab to reel is inference.

## The core claim, corrected

"Humans wait for anticipated resolution" is half right. The tighter version: **tier lists chain many small open-then-resolve loops that the viewer actively bets on**, under one withheld final payoff and explicit category boundaries.

## Mechanisms

**Prediction error, not "dopamine hits"** — Strong. Dopamine neurons fire for outcomes that *beat expectation* and stay silent for fully predicted ones; the burst migrates to the earliest cue that predicts a payoff (Schultz 1997; Schultz 2016). Dopamine drives *wanting*, not *liking* (Berridge & Robinson 2016). → Predictable lines do nothing; the hook cue that promises a payoff matters; include overturns.

**Uncertainty sweet spot** — Moderate/Contested. Dopamine ramp peaks at 50/50 reward odds in monkeys (Fiorillo 2003; disputed by Niv 2005). Curiosity peaks near 50% confidence (Kang 2009) and also rises with felt closeness to the answer (Metcalfe 2017; Wade & Kidd 2019). → Make each micro-question genuinely uncertain.

**Information gap** — Strong. Curiosity is an aversive state triggered by a specific, knowable gap; closing it is the reward (Loewenstein 1994). People stay because leaving forfeits the answer (Hsee & Ruan 2016 "Pandora effect"). Guess + immediate feedback raises curiosity more than either alone (Loewenstein 1992); generating a prediction raises it further (Brod & Breitwieser 2019). → Make the viewer bet.

**Tease, then resolve fast** — Moderate. Creating and resolving uncertainty improves the experience (Ruan, Hsee & Lu 2018), but only when resolution comes quickly (Shen et al. 2019). Lab gaps hold ~2–25s. → Micro-loops every 2–3 units.

**Zeigarnik is weak** — Strong (that it's weak). Memory for unfinished tasks fails meta-analysis (recall ratio 0.99); the urge to *resume* (Ovsiankina, ~67%) survives (Ghibellini & Meier 2025). → Open loops work because of the viewer's active task (predicting), not passive suspense.

**Containers and progress** — Moderate. Categories cut the effort of judging (Rosch; Mogilner 2008). Boundaries exaggerate differences ("top-ten effect", Isaac & Schindler 2014) — arguments cluster at S/A cut-offs. Goal-gradient: effort speeds up near the goal (Kivetz 2006). Progress indicators help only when early progress feels fast (Villar 2013 meta-analysis). → Signal "how much is coming"; move fast early.

**Ordering and endings** — Strong. People prefer improving sequences (Loewenstein & Prelec 1993). Retrospective judgment follows peak and end, not duration (meta r=.58). A mild tail after the peak lowers ratings (James Dean effect). Optimal suspense: uncertainty shrinks steadily, twists rarer but bigger, full state revealed only at the end (Ely, Frankel & Kamenica 2015). → Climb weakest→strongest, hold the S-tier fact, cut after it.

**Suspense vs surprise** — Moderate. Suspense keeps people from *leaving* (Twitch field data: lowers exit, doesn't attract joins). Surprise drives audience size in TV sports. Spoiler research is mixed. → Don't reveal the S-tier in the hook; a mid-video spoiler costs less.

**Comments and sends** — Moderate. Stating one's opinion is intrinsically rewarding (Tamir & Mitchell 2012). False consensus + naive realism make a different placement feel like an *error*. Moderate controversy maximises conversation; high controversy suppresses it (Chen & Berger 2013). DMs get things useful to or fitting the recipient (Barasch & Berger). → One defensible, contestable verdict; describe recognisable people/situations so viewers send it themselves.

## What the platforms say

- **Instagram/Meta:** Reels system card (Nov 2025) predicts <3s watch (incl. skips within 2s) and watching more than 95% of viewers of same-length reels; time spent feeds share/comment predictions. Mosseri (Jan 2025): top signals are watch time, likes per reach, sends per reach (sends weigh more for non-followers). Originality rules (2024, expanded 2026) require faceless accounts to add real perspective. Engagement bait ("tag a friend", "comment YES") is demotable; watchbait (arbitrarily withheld info) demoted.
- **Instagram Reels system card, full prediction list** (transparency.meta.com/features/explaining-ranking/ig-reels-chaining, checked Oct 2026). Pipeline: gather inventory → a lightweight model picks ~100 candidates and removes non-recommendable content → predictions → rank by relevance score. Predictions: watch <3s (inputs include **sound-on view counts** and skips within 2s); watch more than 95% of viewers at that reel length; reshare; share off Instagram; comment (from past commenting); follow the author; tap "Interested"; use the reel's audio; tap a tall reel in Explore. No weights are published, and Meta says models and signals change frequently. → Rules 12–15.
- **Mosseri's weighting** is "slightly more important", not a multiplier: likes matter slightly more for followers, sends slightly more for non-followers. The widely quoted "sends are worth 3–5× likes" has no Meta source.
- **Originality, April 2026:** accounts that mostly repost become ineligible for recommendations (now including feed photos and carousels). Instagram names unique text, creative edits and voiceover that add commentary or a take as transformation; changing speed or crediting the source is not enough (Tubefilter, 30 Apr 2026). → Rule 16.
- **"Your Algorithm" (Dec 2025):** viewers can see and edit the topics behind their Reels recommendations. Clearly named topics are what that matching works on. → Rule 13.
- **Measure against your own median**, not other accounts. Insights now shows **skip rate** (left in the first 3s; replaced view rate), a **retention chart** and **share rate**. These map directly to the <3s, 95%-completion and reshare predictions.
- **TikTok:** finishing a video is a strong signal (2020 newsroom); land the key message within 3s.
- **YouTube Shorts:** "viewed vs swiped away"; replays count as views since March 2025. Recsys moved from CTR to expected watch time because CTR rewards clickbait; satisfaction signals now sit beside engagement.

## LinkedIn (checked Oct 2026) → LinkedIn mode L1–L6

- **Feed rebuild, 12 Mar 2026** (LinkedIn engineering, Hristo Danchev; summarized by ppc.land). Two stages:
  - **Retrieval:** a LLaMA 3 model fine-tuned as a dual encoder embeds each post from **text only**: format, **author headline, company, industry**, engagement counts as percentiles (e.g. `<view_percentile>71</view_percentile>`), and **post text**. Members are embedded from work history, skills, education and the ordered sequence of posts they engaged with. Nearest posts become candidates. New posts get embeddings in near real time. Video content isn't mentioned, so whether transcripts are read is unknown. → L2, L5.
  - **Ranking:** a "Generative Recommender" transformer reads 1,000+ past interactions as a sequence. Passive tasks (click, **skip**, **long dwell**) and active tasks (like, comment, share) get separate heads. No weights are published.
- **Skip penalty** (LinkedIn engineering, "Understanding dwell time", 2020): every update's score is reduced in proportion to predicted P(skip), meaning dwell below a cutoff T_skip. One cutoff works for all update types; its value isn't published. → L1, rules 3 and 15.
- **Video view** = "two or more continuous seconds of playback while a video is at least 50% visible onscreen" (Gyanda Sachdeva, VP Product, Feb 2025). Feed video autoplays muted. Creator analytics show video views, total watch time and average watch time. → L1.
- **Official demotions** (news.linkedin.com, "Improving the Feed", 12 Mar 2026): "engagement bait, such as 'comment to agree' prompts or **videos that don't match the text**", repetitive low-substance posts, comment automation, engagement pods, unauthorized third-party tools. Promoted: "genuine insight, actionable ideas, and thoughtful perspectives." → L2, L3, L4.
- **Unsourced folklore, don't apply:** "comments count 2× likes", "30-second dwell threshold", "watch-through replaced likes per internal docs", "360Brew is the production feed" (360Brew is a LinkedIn research model; the production system is the one above), and "link previews and reposts get suppressed" (from a creator newsletter with no named LinkedIn source). → L6.
- **Measure** against your own median on LinkedIn: video views, average watch time and total watch time.

## Caveats

- Virality is largely unpredictable (Salganik 2006); viral tier lists are survivors. A hook raises the ceiling, it can't guarantee a number.
- Alternative explanations do real work: identity/disagreement, familiar items, fast pacing, cheap templates.
- Clickbait cuts shares roughly in half (Mukherjee 2022); curiosity gaps that are too vague *or* too concrete both lose (Le Quéré & Matias 2025, 8,977 A/B tests).
