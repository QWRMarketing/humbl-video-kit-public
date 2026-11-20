# JUDGE reading: film 4, Anthropic IPO (9:16)

Phase 1. Independent judge, written before seeing the picker's plan, board, cands or held folders.
Read: `stock-picker/SKILL.md`, `script_v1_owner.txt` (owner v1, before fact fixes), `FACTS.md`, `research_ipo.md`.
`film4\FACTCHECK.md` did not exist when this was written (2026-11-19), so this reading predates any fact check.
Where the two fact files say nothing, I write "no source in the facts". Anything I name from memory is tagged
"(judge's recall, unverified)" and is given as a receipt type plus what it must show, not as a found asset.

---

## 0. How I will judge in phase 2

**Pass rule (caller's):** 8 criteria, 0-2 each; pass at >= 12/16; no 0 on specificity, legal or first frame; the
true caption ("This is ___") must name an entity from that line (the "caption entities" listed per line below, fixed
now so I cannot move them after seeing candidates). I may return "none pass" for a row.

**Gap with the skill:** the skill asks more of hook, name, number and claim shots: specificity 2 and >= 14/16. I
will score every row on the caller's rule and also mark each hook/name/number/claim row "meets skill bar" or
"passes caller rule only". The owner decides which bar applies.

**Preference order for a named thing, with the owner's overrides applied:**
1. The thing in motion: the company's own footage (Anthropic, AWS, Google, Microsoft, Nvidia, AMD channels and
   press kits), exchange media (Nasdaq), government media, Creative Commons. At most two short Dario interview clips,
   source named on screen (the owner allows these). Whether such a clip may show the outlet's logo or chyron in frame
   is **pending owner decision 2**; until then I score it, flag any logo/chyron, and do not zero it for that alone.
2. Its artefact: the filing on sec.gov, the company's own post or press release, an official or CC archival photo,
   a Wayback capture, the official logo (never restyled). Headlines only as a rebuilt receipt, never a broadcast frame.
3. A built page holding it, in the film's one type system. Name tags are built, never a news chyron.
4. Named-place stock of it (its site, its sign), official or CC.

Out entirely, whatever the skill's generic order says: news broadcast frames, channel logos, chyrons, AI-generated
images of anything, any red, restyled official logos, drawings or illustrations of real people (real people are real
photographs). Generic stock is legal only on a declared world word (section 2).

**9:16 framing (from the owner's memory notes, not the caller's list):** readability and first frame are scored in
the vertical frame as it will be cut; vertical-native footage first; a centre-cropped 16:9 frame is flagged.

**Film gates I will check across the board:** >= 80 % of shots specificity >= 1 and >= 60 % specificity 2; stock
<= 25 % of shots, and all of it on world words; 0 clichés used as mood; no device reused inside a segment.

---

## 1. Fact flags that change what may be on screen

These come from comparing the owner's v1 with `FACTS.md` (F#) and `research_ipo.md` (claim #). The picture must show
the corrected fact; a picture of the v1 figure would be a false receipt.

| Line | v1 says | The facts say | Effect on picture |
|---|---|---|---|
| 0:00 | "earning 4 billion" | Revenue, not profit; 2025 revenue $4.585B (claim 10b). Q3 2026 had an operating loss (claim 7b) | Show "revenue" on any built card, never "earnings" or "profit" |
| 0:00 | the comparison itself | $4.6B is **2025** revenue; the $900.9B is the commitment stated in Nov 2026. `research_ipo.md` top punch 5 frames it as ~25x trailing-12-month revenue of $35.3B (derived), and 0:39 says $33B this year | Any card or scale graphic must date the small number "2025 revenue"; undated, the hook graphic is a mismatched comparison. Ratio on corrected figures is ~196x, not "200+" |
| 0:00 | "895 billion" | Stale. $900.9B in S-1/A-2 and A-3 (F5, claim 7a) | Any document or card must read ~$900.9B / "about $900B" |
| 0:00 | "of computers" | "substantially all ... compute and infrastructure", running to 2045 (F5) | Receipt is compute and data-centre commitments, not "computers" in a shop sense |
| 0:05 | "This morning it listed" | Priced 18 Nov at $83 (reported, F2); first trade Thu 19 Nov, Nasdaq, ticker ANT; 424B4 not yet filed (claim 1a, 1e) | Only Nasdaq imagery is the right place. NYSE, Wall St, the bull = wrong-place receipts |
| 0:05 | "over a trillion" | True, ~$1.08T basic, derived (F2, claim 1d). Do not show $1.4T/$1.5T | Built number "$1 trillion+" with "basic, at $83" basis if any digits are shown |
| 0:17 | "wrote the paper that proved" | The facts hold a 2017 **doc**, "the Big Blob of Compute Hypothesis", said by Dario on the Dwarkesh Podcast (F1, clip 2:07.8-2:11.2). No paper, no "proved" | The only receipt on file is the F1 clip. A paper receipt needs a source first |
| 0:21 | "walked out of OpenAI" | No source in the facts | Low risk, but receipt must be sourced before use |
| 0:23 | "Every other lab picked one cloud. He signed with all three." | No source in the facts | **Blocked on source** |
| 0:27 | "110 / 111 / 31 billion" | No source in the facts | **Blocked on source** |
| 0:32 | "Fourteen gigawatts" / "three year old" | No source in the facts | **Blocked on source** |
| 0:32 | "Locked for a decade" | Commitments run to 2045, $451.6B before end-2030, the rest 2031-2045 (F5, claim 7a): about two decades | Any term receipt must read 2045; "a decade" understates |
| 0:39 | "33 billion this year" | $33.24B is the first **nine months** of 2026 (claim 10b); Q3 alone $16.96B (F4) | Document or card must say "nine months to 30 Sep" or Jan-Sep 2026 |
| 0:43 | "55 cents" | No source in the facts | **Blocked on source** |
| 0:49 | "runs for hours" | No source in the facts | A real recording showing the elapsed time would itself be the receipt |
| 0:56 | "Nasdaq fell five and a half percent" | No source in the facts (no date either) | **Blocked on source** |
| 0:59 | "Analysts called this listing the test of the AI bubble" | No source in the facts | **Blocked on source** |
| 1:02 | "sold six times over" | Reported only: Bloomberg ~6x, Reuters "several times" (claim 10h) | Built card must carry "reported" and the outlet name |
| 1:06 | "Nvidia, Google, Microsoft and **Amazon** bought 26 billion" | The seven buyers are Nvidia, Google, AMD, Microsoft, Broadcom, Micron, TSMC (TSMC Partners, Ltd.). **Amazon is not one.** It is "agreed to buy", non-voting Class N, a concurrent private placement (F6, F7, claim 2) | An Amazon logo in this roll call is a false receipt. "Bought" stays "agreed to buy" on any card |
| 1:06, 1:11 | "the people selling him the computers" | Nvidia's CEO resigned 12 Nov 2026 (claim 8c) | CEO faces as "the people" are a trap: Jensen Huang is no longer Nvidia's CEO, and Amazon's CEO is not a buyer |

Count: **6 lines blocked on source** (0:23, 0:27, 0:32, 0:43, 0:56, 0:59); 6 lines need a corrected figure or word
on screen (0:00, 0:17, 0:32, 0:39, 1:02, 1:06); 2 lines unsourced but low risk (0:21, 0:49). A built card that carries
an unsourced number is not a receipt; I will score specificity 0 on any card whose figure has no source by phase 2.

---

## 2. The world, the carrier and the spine

**World words in the script (the only places generic stock may appear):**
- 0:10 "that **power**" (figurative: the compute it bought);
- 0:47 "The money is **metered**";
- 0:49 "and **bills** every word".

Not world words, because a name or number wins the picture: 0:32 "fourteen gigawatts of **power**" is a number line
(literal capacity, so named sites and a built figure, never pylons); 0:00/1:11 "computers" and 0:53 "chips" are
receipts of named compute and named suppliers. "Locked" (0:32) is not a world word.

**My view of the world:** the script licenses exactly one metaphor, the utility: Anthropic bought generating
capacity before it had customers, then sells it by the meter. So the world is **the meter**, narrowly: a utility
meter's turning disc, its rolling register digits, its dial. I do not accept the wider "power world" in the reference
treatment at the foot of `script_v1_owner.txt` (substations, pylons, transformers, busbars, cooling plant); none of
those words is in the script, so they would become the third vocabulary the skill forbids. I do agree with that note's
single recurring meter. A named Anthropic compute site's own power plant (official footage) is a receipt
on 0:32, not world stock.

The world budget is small: 3 world words, plus the close (the skill sends the close back to the world). That is about
4-6 shots, comfortably inside the 25 % stock ceiling. Stock anywhere else is a stand-in.

Hazards inside the world: many electromechanical meters carry a **red mark** on the disc or red pointers (red is
banned); taxi meters and parking meters are a different world (cut); a meter must not appear on a named or numbered
line as a substitute for the receipt.

**Carrier object vs evidential spine (they differ):**
- **Carrier object: the meter.** One recurring object with an arc the script supports: on 0:10 it is installed and
  still (power bought, no customers); on 0:47 it turns (the money is metered); at the close it is back. A net-metering
  reversal (disc running backward) at 1:11 is a possible pun for "the sellers bought the buyer", but it hints the money
  is a wash or round-tripped, which the facts do not say; legal and tone risk, owner's call.
- **Evidential spine: the S-1/A-3 on sec.gov.** It states 0:00 ($900.9B commitments), 0:32 (term to 2045), 0:39
  (revenue rows), 1:04-1:11 (the Concurrent Private Placement, the seven buyers, $26B, non-voting Class N, AMD's
  purchase satisfying part of a hardware-supply deal and Google's using part of an existing commitment, claim 2).
  The film opens and closes in the same document: "signed contracts" and "the part they leave out".

---

## 3. Riskiest line for picture choice

**0:59 "Analysts called this listing the test of the AI bubble."** It meets all three conditions:
1. No receipt in the facts: no analyst, outlet, date or quote is on file.
2. The owner's bans remove its natural source: analysts saying this appear as TV hits and broadcast chyrons, all out.
3. The nearest clichés are the ones the owner already rejected on 2026-11-19 (the Wall St sign for "Wall Street
   priced...", where "Wall Street" meant the investors; "Analysts" is the same slot), plus trading floors, a soap
   bubble, the dot-com chart (another event passed off).

The only honest picture is a rebuilt headline or quote card naming the outlet and analyst. Until that source exists,
every candidate for this row is a stand-in and I expect to return "none pass".

Runner-up: 0:56 (Nasdaq -5.5 %), the same beat; its receipt is solvable (a built index chart from published Nasdaq
data, once dated and sourced) but its default picture is a red falling chart and its default place is Wall Street.
The script error a picture would cement is 1:06 (Amazon); it is listed in section 1 rather than here because it is a
script fix, not a picture judgement.

---

## 4. Owner decisions needed (I will not resolve these by restyling)

1. **No red vs logos never restyled.** Official logos with red (judge's recall, check each brand's current mark):
   Google (G), Microsoft (one square), Broadcom (if named).
   Options: show the full-colour logo as is; use only a one-colour variant the company itself publishes; or avoid the
   logo. Recolouring it ourselves is out. Falling-market charts default to red: they must be built in the film's own
   colours.
2. **Dario clips from news outlets.** The owner allows two short Dario clips with the source named. F10 is a Bloomberg
   show ("The Circuit"). Owner to say whether a Dario clip may keep the outlet's logo or chyron in frame, or must be
   trimmed or reframed to exclude them. Until then I flag, not zero.
3. **0:17 "paper" or "doc".** The facts support the doc (F1). If the owner keeps "paper", the picker must source it.
4. **Pass bar:** caller's 12/16 or the skill's 14/16 + specificity 2 for hook, name, number and claim rows.
5. Does the F1 Dwarkesh clip count as one of the two Dario clips (likely used at 0:15 or 0:17)?

---

## 5. Line by line

Fields: **class** (bar) · **spans and receipts** (in preference order) · **caption entities** (what a true caption
must name to pass) · **world** · **believe** · **cut on sight** · **medium**.

### 0:00 "A company earning 4 billion dollars signed contracts for 895 billion dollars of computers." (5 s)
- **Class:** hook + number. Skill bar: specificity 2, >= 14/16; first frame strong. Tempo: about 7 strong specific
  shots in 7 s is the target and ~18 cuts in 5 s the ceiling; the owner called 8 shots in 10 s "very slow"
  (2026-10-22), so a fast hook is not marked down for speed.
- **Spans and receipts:** "A company" is deliberately unnamed (the name lands at 0:05), so the hook picture may
  withhold the logo. "earning 4 billion" → the S-1/A-3 statements of operations row, 2025 revenue $4,585M, highlighted
  (must read revenue) → built number. "signed contracts" → the S-1/A-3 sentence "aggregate committed spend of
  approximately $900.9 billion, substantially all of which is related to compute and infrastructure", highlighted,
  cropped so the figure reads in 0.5 s → built number. "of computers" → the named compute it contracted, as the
  company's own footage of a named cluster or data centre (type: official AWS/Google/Microsoft footage of a site built
  for Anthropic; judge's recall, unverified, which sites are documented).
- **Caption entities:** Anthropic (or its S-1), its 2025 revenue, its ~$900.9B commitments, a named site or cluster
  contracted by Anthropic.
- **World:** none.
- **Believe:** a company with $4.6B of revenue in 2025 has promised to spend about $900B, nearly 200 times that, on
  compute.
- **Cut on sight:** server-rack corridors with blue LEDs, generic data-centre aisles, a CPU macro (the owner's rejected
  pick), money rain, stacks of cash, a pen signing a contract, a handshake, "$895B" anywhere.
- **Medium:** built graphic carries it: the two numbers at true scale ($4.6B as a dot against a ~$900B field) makes
  the ratio readable in under a second, which no photo can; the filing line flashed on "contracts" is the receipt.
  Real footage of the named cluster is optional on "computers".

### 0:05 "That company is Anthropic. This morning it listed at over a trillion dollars." (5 s)
- **Class:** name + number. Skill bar: specificity 2, >= 14/16.
- **Spans and receipts:** "Anthropic" → Anthropic's own footage or press imagery → official logo (unrestyled) → its HQ
  sign (official or CC). "This morning it listed" → Nasdaq's own listing-day media for ANT (bell, MarketSite tower
  display; judge's recall that Nasdaq publishes these, unverified for today) → the S-1/A-3 cover line "Nasdaq Global
  Select Market, ANT". "over a trillion dollars" → built number "$1 trillion+" (basis: ~$1.08T basic at $83, derived;
  pricing reported by CNBC/Bloomberg 18 Nov) → rebuilt headline (no broadcast frame).
- **Caption entities:** Anthropic, Nasdaq, ANT, the IPO/listing, the $1T+ valuation, $83.
- **World:** none.
- **Believe:** this is Anthropic, and as of today public markets value it above a trillion dollars.
- **Cut on sight:** NYSE floor or facade (wrong exchange), the Wall St street sign (owner's rejection), the Charging
  Bull, generic ticker boards, generic Times Square at night, confetti, money rain, a stock-photo bell.
- **Medium:** real footage/photo: the listing-day media from Nasdaq is the strongest real receipt in the film and it
  exists only today; the logo plus built number backs it if Nasdaq's media is not usable.

### 0:10 "Why it bought that power before it had the customers is the whole story." (5 s)
- **Class:** turn/thesis (claim). Bar: 12/16, entity test below.
- **Spans and receipts:** "it" = Anthropic; "that power" = the ~$900.9B compute commitments (F5); "before it had the
  customers" = the order of events (commitments vs revenue). No named document says "before"; this is the film's thesis.
- **Caption entities:** Anthropic, its compute commitments, its customers/revenue; or the declared world object (the
  meter) on "power". A turn also passes as a built slate carrying the line's own words.
- **World:** "power" → the meter, installed and still (power bought, nothing yet flowing through it).
- **Believe:** the order matters: Anthropic committed the money first and the demand came later, and that bet is the story.
- **Cut on sight:** a man at a window, chess pieces, a question mark, a lightbulb, a magnifying glass, a maze, pylons at
  sunset, a power-station chimney, a clock.
- **Medium:** world shot or built timeline (two marks: the commitments, then the revenue). The meter at rest is the
  only stock allowed here.
- **Alternates:** "Nobody could work out what it needed all that power for" keeps this a world/turn line ("nobody" has
  no receipt, so do not illustrate a crowd). "The answer is in the contracts, and almost nobody read them" turns it into
  a document line: the S-1 commitments section itself is the picture, which is stronger and sets up 1:04.

### 0:15 "Meet Dario Amodei." (2 s)
- **Class:** name reveal. Skill bar: specificity 2, >= 14/16; head-on medium shot, built name tag (not a chyron).
- **Spans and receipts:** "Dario Amodei" → a short interview clip of him (one of the two allowed; source named; no
  channel logo or chyron in frame; F1 Dwarkesh is on file) → an official Anthropic or CC photograph, head-on, medium
  (judge's recall: CC photos of him exist on Wikimedia Commons; licence to be checked per file).
- **Caption entities:** Dario Amodei.
- **World:** none.
- **Believe:** this specific man is the one who made the bet.
- **Cut on sight:** silhouettes, back of a head, a stock "CEO" actor, an illustrated or AI portrait, a magazine cover,
  any frame with a news chyron or channel bug, a crowd shot where he is small.
- **Medium:** real footage/photo, no exception (real people are real photographs).

### 0:17 "He wrote the paper that proved AI keeps improving with scale." (4 s)
- **Class:** claim. Skill bar: specificity 2, >= 14/16.
- **Spans and receipts:** "He wrote" + "the paper" → the facts hold only F1: Dario on Dwarkesh saying he wrote a 2017
  doc, "the Big Blob of Compute Hypothesis" (clip 2:07.8-2:11.2). That clip is the receipt on file. If "paper" stays,
  the receipt is the paper's own first page with his name in the author list, highlighted, plus the paper's own figure
  showing performance improving with scale (judge's recall: the 2020 "Scaling Laws for Neural Language Models" paper
  lists him as an author but not first author; unverified, no source in the facts). "keeps improving with scale" → that
  figure, or a built curve citing it.
- **Caption entities:** Dario Amodei, the Big Blob doc / the named paper, scaling.
- **World:** none.
- **Believe:** he saw early, in writing, that more compute makes AI better, which is why he would later buy so much.
- **Cut on sight:** glowing AI brains, neural-network node webs, a rising arrow, a generic "research paper" stack, a
  whiteboard of equations, typing hands, a lightbulb.
- **Medium:** real clip (F1, his own words) or document receipt. Note "wrote" and "proved" overclaim for a paper; a
  picture of a paper he did not lead would cement that.

### 0:21 "Then he walked out of OpenAI." (2 s)
- **Class:** name + event. Skill bar: specificity 2, >= 14/16.
- **Spans and receipts:** "OpenAI" → official logo (unrestyled) → an archival artefact tying him to it (type: a Wayback
  capture of OpenAI's team or research page listing him; judge's recall, unverified) → OpenAI's HQ (official or CC).
  "walked out" → no footage of the act exists; the honest picture is the change itself: OpenAI → Anthropic (Anthropic's
  first announcement post, type; judge's recall that it is from 2021, unverified). No source in the facts.
- **Caption entities:** Dario Amodei, OpenAI (Anthropic acceptable as the destination).
- **World:** none.
- **Believe:** he left the leading lab to build his own.
- **Cut on sight:** a man walking out of a door, an exit sign, a corridor walk-away, a slammed door, a stock actor
  captioned as Dario, a resignation letter on a desk.
- **Medium:** built graphic holding a real photograph and the two official logos (or the Wayback artefact). A
  stand-in "walking out" clip is the cardinal sin here: it captions a stock actor as a real person.

### 0:23 "Every other lab picked one cloud. He signed with all three." (4 s) **Blocked on source**
- **Class:** group + claim. Skill bar: specificity 2, >= 14/16.
- **Spans and receipts:** "Every other lab" → a roll call of named labs, each beside the cloud it chose, 0.3-0.9 s
  each (needs a source per lab; none in the facts; judge's recall: by 2026 at least one major lab uses several clouds,
  so the claim may be false as written). "all three" → the three official logos (AWS, Google Cloud, Microsoft Azure,
  unrestyled). "He signed" → each deal's official announcement (Anthropic's newsroom or the partner's own post or
  keynote footage showing Dario with that company's leaders; type, judge's recall, unverified).
- **Caption entities:** a named lab and its cloud; Anthropic or Dario; AWS/Amazon, Google Cloud, Microsoft Azure.
- **World:** none ("cloud" is not the meter world; sky clouds are a pun I would cut).
- **Believe:** Anthropic alone tied itself to every big supplier at once.
- **Cut on sight:** sky clouds, a pen signing paper, a handshake, three generic server racks, logos restyled to brand
  colour or outlined, AWS/Google/Microsoft headquarters exteriors used as "signing".
- **Medium:** real official announcement footage if it exists, else a built row of three unrestyled logos. Red check:
  Google's and Microsoft's logos contain red (owner decision 1).

### 0:27 "110 billion with Amazon. 111 billion with Google. 31 billion with Microsoft." (5 s) **Blocked on source**
- **Class:** number x3. Skill bar: specificity 2, >= 14/16.
- **Spans and receipts:** each figure → the document that states it, highlighted, held >= 1.5 s (three holds use ~4.5
  of 5 s): the S-1 if it breaks commitments down by counterparty (not in the facts), else each partner's own
  announcement → built ledger row: official logo + figure + source tag. No source in the facts for any of the three;
  judge's recall is that the publicly announced Microsoft figure was round, not 31 (unverified).
- **Caption entities:** Amazon/AWS and its figure; Google and its figure; Microsoft and its figure.
- **World:** none.
- **Believe:** these are three specific, enormous, signed sums with three named companies.
- **Cut on sight:** money rain, stacks of cash, a cash-counting machine, dollar signs, arrow charts, logos over server
  racks, any figure without a source line.
- **Medium:** document receipt or built ledger. A card with an unsourced number scores specificity 0.

### 0:32 "Fourteen gigawatts of power. Locked for a decade. By a three year old company." (5 s) **Blocked on source**
- **Class:** number x3. Skill bar: specificity 2, >= 14/16.
- **Spans and receipts:** "Fourteen gigawatts" → the document stating it (no source in the facts) → official footage
  of the named sites that make up that capacity (company's own footage of a named Anthropic cluster and its power
  plant; type, judge's recall, unverified) → built number. "Locked for a decade" → the S-1 term line (F5: $451.6B
  before end-2030, the rest 2031-2045); a decade is wrong against the facts. "three year old company" → the founding
  date (no source in the facts; judge's recall puts founding in 2021, which would make the company older than three at
  signing; unverified) → built stamp "founded <year>".
- **Caption entities:** the 14 GW figure with its source; the named site(s); the commitment term (2045); Anthropic's
  founding year.
- **World:** none. "power" here is literal capacity with a number; the name/number wins.
- **Believe:** the commitment is physical (power plants' worth of electricity), long, and made by a very young company.
- **Cut on sight:** pylons at sunset, lightning bolts, cooling towers, smokestacks, a padlock or chains for "locked",
  a flipping calendar, a toddler for "three year old", turbines spinning.
- **Medium:** built graphic with one real named-site shot. Three numbers in 5 s need built type; the site footage
  proves "power" is literal.

### 0:37 "Then the reason arrived." (2 s)
- **Class:** turn. Bar: 12/16.
- **Spans and receipts:** "the reason" = customer demand and revenue (paid off at 0:39). No entity named.
- **Caption entities:** a built slate carrying the line's words; or the first frame of 0:39's revenue document
  (step-zoom); or the world's chapter title on the meter.
- **World:** a title on the meter's texture is allowed (the skill's turn rule); the meter starting to turn belongs to
  0:47, so do not spend it here.
- **Believe:** the bet is about to be justified.
- **Cut on sight:** a door opening onto light, a train or truck arriving, a crowd rushing in, a lightbulb, a clock.
- **Medium:** built slate or step-zoom into 0:39.

### 0:39 "Revenue went from 41 million dollars in 2023 to 33 billion this year." (4 s)
- **Class:** number. Skill bar: specificity 2, >= 14/16; the document is the long hold.
- **Spans and receipts:** "41 million ... 2023" and "33 billion this year" → the S-1/A-3 statements of operations,
  the 2023 and nine-months-2026 revenue rows highlighted (F4, claim 10b) → built number/bar at true scale (41M is
  about 1/800 of 33B, so the 2023 bar is nearly invisible; that invisibility is the point).
- **Caption entities:** Anthropic's revenue, $41M (2023), $33.24B (Jan-Sep 2026), the S-1/A-3.
- **World:** none.
- **Believe:** the demand turned out to be real and enormous, about 800 times bigger in under three years.
- **Cut on sight:** a rising arrow, a hockey-stick stock graphic, cash, a smiling team, a champagne pop, "33B this year"
  with no nine-months label.
- **Medium:** document receipt plus built number. The skill's hold rule applies: >= 1.5 s on the highlighted rows.

### 0:43 "Of every dollar businesses spend on AI models, 55 cents goes to Anthropic." (4 s) **Blocked on source**
- **Class:** number + claim. Skill bar: specificity 2, >= 14/16.
- **Spans and receipts:** "55 cents" → the source's own chart (a named market report; none in the facts) rebuilt as a
  built 100-cent bar with the source line → never a bare figure. "businesses" → if anything, a burst of named
  customers (S-1: every Fortune 10 company, 11,900 customers above $100K, claim 10f), but only if the line supports it.
- **Caption entities:** Anthropic's share, the named source report, businesses' spend on AI models.
- **World:** none.
- **Believe:** Anthropic is not one player among many; it takes more than half the business market.
- **Cut on sight:** generic pie-chart stock, coins stacking, a cash register, a piggy bank, a businessman paying, a
  dollar bill cut by us (currency reproduction is also a legal question).
- **Medium:** built graphic from a named source. Without the source this row cannot pass.

### 0:47 "The money is metered." (2 s)
- **Class:** world + claim. Bar: 12/16.
- **Spans and receipts:** "metered" → the world: the meter turning (macro, low key, clean space for the caption). The
  claim's evidence: Anthropic's own pricing page showing a price per million tokens (type; judge's recall, unverified as
  to the current page), highlighted.
- **Caption entities:** the declared meter, or Anthropic's per-token pricing.
- **World:** yes. This is the meter's main appearance: it turns.
- **Believe:** Anthropic is paid by usage, like a utility, so more use means more money automatically.
- **Cut on sight:** a taxi meter, a parking meter, a cash register, a money printer, coins dropping, a meter with a red
  disc mark or red pointer.
- **Medium:** world stock (the only line where stock is the best answer), optionally followed by the pricing page.

### 0:49 "An agent writing code runs for hours and bills every word." (4 s)
- **Class:** claim (+ world word "bills"). Skill bar: specificity 2, >= 14/16.
- **Spans and receipts:** "An agent writing code" → no proper noun, but in this film it is Anthropic's agent: a real
  screen recording of Claude Code (or Anthropic's official demo footage of it) at work → a readable crop. "runs for
  hours" → the session's own elapsed-time display in that recording (no source in the facts for "hours"; a real
  recording showing it is its own receipt). "bills every word" → the session's token counter or Anthropic's usage/billing
  page → the meter (world) for <= 1 s. Note: it bills tokens, not words.
- **Caption entities:** Claude Code or another named Anthropic agent session; its elapsed time; its token count or
  Anthropic billing. A generic "AI coding agent" with no Anthropic product visible is a stand-in.
- **World:** "bills" may cut to the turning meter, briefly, after the receipt.
- **Believe:** one task can run for hours and every token of it is billed, so agents are a huge, steady meter.
- **Cut on sight:** typing hands, code scrolling on a monitor, hooded hacker, binary rain, a robot typing, Matrix code,
  a clock time-lapse, a busy full-terminal frame where nothing reads in 0.5 s (the skill's 2026-10-22 lesson).
- **Medium:** real screen recording, cropped so the elapsed time and token count read at once.

### 0:53 "Serving that needs chips. He had already bought them." (3 s)
- **Class:** claim + callback. Skill bar: specificity 2, >= 14/16.
- **Spans and receipts:** "chips" → the named chips and suppliers in the deals, from their makers' own press imagery
  (F6 names the suppliers: Nvidia, Google, AMD, Microsoft, Broadcom, Micron, TSMC; claim 2: AMD's purchase satisfies
  part of a hardware-supply deal). Which chip families Anthropic actually uses is not in the facts. "already bought
  them" → callback to the $900.9B commitment line (F5) or to 0:27's ledger, stamped.
- **Caption entities:** a named chip or chip maker from the deals; Anthropic's commitments.
- **World:** none.
- **Believe:** the capacity he bought early is exactly what this demand needs, so the bet was right.
- **Cut on sight:** a generic CPU macro (the owner's rejected pick), a circuit-board flythrough, an unnamed wafer glint,
  anonymous server corridors, a robot arm, chips in red light.
- **Medium:** real official product photography of named chips, then the callback document. Watch red: some suppliers'
  brand imagery uses red lighting.

### 0:56 "Two weeks ago the Nasdaq fell five and a half percent." (3 s) **Blocked on source**
- **Class:** number. Skill bar: specificity 2, >= 14/16.
- **Spans and receipts:** "the Nasdaq fell 5.5 %" + "two weeks ago" → a built chart of the Nasdaq Composite for the
  dated session, from Nasdaq's own published data, the fall marked, the date stamped → Nasdaq MarketSite (exchange
  media) as named place only. No date, index or source in the facts.
- **Caption entities:** the Nasdaq (Composite), the date, -5.5 %.
- **World:** none.
- **Believe:** the market was scared of AI stocks right before this listing.
- **Cut on sight:** a red down arrow or red chart (red banned; arrow charts banned as mood), the NYSE floor, traders with
  heads in hands, the Wall St sign, a bear statue, falling dominoes, a broadcast market-wrap frame.
- **Medium:** built chart in the film's colours. The source must give the date and whether 5.5 % is one day or two weeks.

### 0:59 "Analysts called this listing the test of the AI bubble." (3 s) **Blocked on source. Riskiest line.**
- **Class:** group + claim. Skill bar: specificity 2, >= 14/16.
- **Spans and receipts:** "Analysts" → a roll call of named analysts or outlets who said it, each as a rebuilt headline
  or quote card naming the outlet and person (no broadcast frames) → none on file. "this listing" → Anthropic's IPO.
  "the AI bubble" → the quoted words, set in the card.
- **Caption entities:** a named analyst or outlet; the Anthropic IPO.
- **World:** none.
- **Believe:** serious people framed this IPO as the verdict on the whole AI boom.
- **Cut on sight:** soap bubbles, a balloon, the dot-com crash chart (another event), trading floors, the Wall St sign,
  a magnifying glass, a TV analyst clip, an unattributed "analysts say" card.
- **Medium:** built quote card from a named source. Without one I expect "none pass".

### 1:02 "It sold six times over." (2 s)
- **Class:** number. Skill bar: specificity 2, >= 14/16.
- **Spans and receipts:** "six times over" → reported demand (claim 10h: Bloomberg about 6x, Reuters "several
  times") → built: the offering as one block and the orders as about six, with "reported, Bloomberg, 18 Nov 2026".
  (Wording note: the shares sold once; the order book was about six times the offering.)
- **Caption entities:** the Anthropic IPO order book; ~6x; Bloomberg as the source.
- **World:** none.
- **Believe:** the bubble test was not close; investors wanted six times what was on offer.
- **Cut on sight:** a SOLD stamp, an auction gavel, a sold-out sign, a queue, fireworks, champagne, a generic bell.
- **Medium:** built graphic. The bell-ringing photo, if it exists, belongs to 0:05, not here; it does not show 6x.

### 1:04 "Here is the part they leave out." (2 s)
- **Class:** turn → document. Bar: 12/16.
- **Spans and receipts:** "the part" → the S-1/A-3 itself, scrolled to the heading "Concurrent Private Placement" on
  sec.gov (claim 2). "they" = the coverage; not pictured.
- **Caption entities:** the S-1/A-3, its Concurrent Private Placement section. A built slate with the line's words also
  passes, but the document is better.
- **World:** none.
- **Believe:** the real story is printed in the filing, and most coverage skipped it.
- **Cut on sight:** a redacted-document stock shot, a curtain pulled back, fine print under a magnifier, a conspiracy
  board with string (and red), a puzzle piece, a hand turning a generic page.
- **Medium:** document receipt.

### 1:06 "Nvidia, Google, Microsoft and Amazon bought 26 billion dollars of the stock." (5 s) **Needs correction**
- **Class:** group + number (payoff setup). Skill bar: specificity 2, >= 14/16.
- **Spans and receipts:** each name → its official logo, unrestyled, one per spoken name, 0.3-0.9 s each, matching the
  corrected names (F6: Nvidia $10B, Google $10B, AMD, Microsoft, Broadcom, Micron, TSMC). **No Amazon.** "26 billion
  dollars of the stock" → the S-1/A-3 cover or placement paragraph with $26B highlighted, held >= 1.5 s; non-voting
  Class N (F7) may be shown, since it sharpens the payoff.
- **Caption entities:** each named buyer that the corrected line speaks; $26B; the S-1/A-3 placement.
- **World:** none.
- **Believe:** the companies Anthropic pays for compute are now putting $26B into Anthropic's own stock.
- **Cut on sight:** an Amazon logo, CEO faces (Nvidia's CEO changed on 12 Nov; Amazon's CEO is not a buyer), restyled or
  tinted logos, logos on a glowing grid, money rain, a handshake, "bought" without "agreed to buy" on any card.
- **Medium:** roll call of official logos plus the document. Red: Google, Microsoft and Broadcom logos (owner decision 1).

### 1:11 "The people selling him the computers just bought the company buying them." (~4 s, close)
- **Class:** claim + close. Skill bar: specificity 2, >= 14/16.
- **Spans and receipts:** "the people selling him the computers" → the same suppliers (F6), as official logos, with
  the S-1's own evidence of the two-way flow: AMD's purchase satisfies part of a hardware-supply deal; Google's uses
  part of an existing commitment (claim 2). "the company buying them" → Anthropic's logo. Built loop: compute flows
  suppliers → Anthropic; stock flows Anthropic → suppliers. Then back to the meter (the close).
- **Caption entities:** the named suppliers, Anthropic, the placement terms.
- **World:** the close may return to the meter after the line lands (a reversing disc is an owner's call, section 2).
- **Believe:** the sellers and the buyer are now tied both ways; the suppliers are betting on their own customer.
- **Cut on sight:** an ouroboros or snake eating its tail, a dog chasing its tail, a Möbius strip, money moving in a
  circle, Escher's hands (copyright), two hands shaking, CEO faces, anything implying fraud or round-tripping beyond what
  the S-1 says.
- **Medium:** built graphic holding real logos and two highlighted S-1 lines; the meter for the final beat.

---

## 6. Summary of media by line

| Line | Best medium | Main receipt |
|---|---|---|
| 0:00 | built + document flash | S-1/A-3 $900.9B line; 2025 revenue row |
| 0:05 | real footage/photo | Nasdaq listing-day media for ANT; official logo |
| 0:10 | world or built (document if alternate 2) | the meter at rest / S-1 commitments section |
| 0:15 | real photo/clip | Dario head-on (F1 clip or official/CC photo) |
| 0:17 | real clip or document | F1 Dwarkesh "Big Blob" clip; paper only if sourced |
| 0:21 | built holding real photo + logos | OpenAI → Anthropic artefacts (unsourced) |
| 0:23 | real official footage or built | three official cloud logos, deal posts (blocked) |
| 0:27 | document / built ledger | per-partner figures (blocked) |
| 0:32 | built + one named-site shot | S-1 term to 2045; 14 GW and age (blocked) |
| 0:37 | built slate / step-zoom | none needed |
| 0:39 | document + built | S-1/A-3 revenue rows |
| 0:43 | built from source | named market report (blocked) |
| 0:47 | world + document | the meter turning; pricing page |
| 0:49 | real screen recording | Claude Code session with time and tokens |
| 0:53 | real official product photos + callback | named supplier chips; $900.9B |
| 0:56 | built chart | Nasdaq Composite data (blocked) |
| 0:59 | built quote card | named analyst/outlet (blocked) |
| 1:02 | built | Bloomberg ~6x (reported) |
| 1:04 | document | S-1/A-3 "Concurrent Private Placement" |
| 1:06 | logo roll call + document | F6 buyers (no Amazon); $26B |
| 1:11 | built loop + world close | S-1 placement terms; the meter |
