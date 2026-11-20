# FACTCHECK: film 4, Anthropic IPO reel (owner script v1)

Checked: Thu 19 Nov 2026, about 07:05 UTC (02:05 in New York, 12:35 IST). **The Nasdaq had not opened yet, so ANT had not traded.**
Script checked: `script_v1_owner.txt` (209 words).
Held research reused (not redone): `Downloads/edo growth/reels/anthropic-ipo/01-topic/FACTS.md` and `research_ipo.md`.

## How the sources were read

- **Primary filing:** the S-1/A preliminary prospectus marked "Subject to Completion. Dated November 10, 2026" (Amendment No. 2), read from a copy that Fidelity hosts: https://www.fidelity.com/bin-public/600_Fidelity_Institutional/fidelityinstitutional/Application/AP154833/documents/clients/ANTLLV/ANTLLVred.pdf . Quotes from it are cited as **"S-1/A-2 (Fidelity copy)"**.
- **Download disclosure:** WebFetch saved that PDF to disk automatically (`C:\Users\Asus\.claude\projects\C--Users-Asus-docu-reel\14789672-da4b-43dd-855c-6c7e8872ab7e\tool-results\webfetch-1795071540078-3rkmfu.pdf`). I extracted its text with pdftotext into the session scratchpad and did not open or run anything else. sec.gov itself was not contacted. Both files can be deleted.
- **Amendment No. 3 (17 Nov) was not re-read line by line.** Its total is unchanged at $900.9B (held research), which supports, but does not prove, that the per-provider lines below are unchanged.
- **Verbatim quotes:** news quotes were returned through a summarising fetch tool. Only strings it returned inside quote marks are used as verbatim. Anything seen only in a search-result snippet is marked **(snippet only)**.
- **(derived)** marks my own arithmetic.

## Held research that is now stale (changed overnight)

- **Deal size:** the offering was upsized to about 980 million shares and raised $81.3 billion, not $68.5 billion. CNBC (updated 18 Nov 2026): "The company, along with its seven co-founders, upsized the offering, selling about 980 million shares." and "That brings the amount raised to $81.3 billion."
- **Demand:** Yahoo Finance's live blog (Jared Blikre, 18 Nov) says orders came in at "nearly seven times the shares on offer." Bloomberg's figure was about 6x (summarised, not verbatim).
- **Valuation:** CNBC: "Anthropic's fully diluted market cap sits at around $1.5 trillion." On a basic share count it is about $1.1T at $83 (derived: held research's 13.05B shares plus 155M extra primary shares).
- **Leave out "largest IPO ever".** CNBC's record claim compares figures on different bases (the SpaceX number it quotes includes the overallotment), so the comparison is not settled.

---

## 1. "110 billion with Amazon. 111 billion with Google. 31 billion with Microsoft."

**Verdict: FALSE.** Amazon is right; Google and Microsoft are stale figures from a pre-filing draft.

**The correct figures.** The filing does **not** split the $900.9B by provider. It describes "certain of our most significant existing arrangements" only. It does split the total **by type** (S-1/A-2, Contractual Obligations; the parts add to $900.9B):

| Part | Amount | What the filing says it is |
|---|---|---|
| Contractual-obligations table at 30 Sep 2026 | $320.0B | Includes $313.8B of purchase commitments, "primarily" CSP hosting and other third-party infrastructure services |
| Short-term commitments | $17.4B | |
| Leases signed but not yet started | $451.2B | "primarily related to compute and infrastructure capacity" |
| Commitments after 30 Sep | $105.7B | "primarily consisting of data center leases and CSP hosting…" |
| Short-term commitments after 30 Sep | $6.6B | |

The three cloud lines have changed over three versions:

| Version | Amazon | Google | Microsoft |
|---|---|---|---|
| Reuters, confidential draft, 29 Sep 2026 (the script's numbers) | $110B | $111.1B | $31.4B |
| Public S-1, 26 Oct 2026 (Motley Fool, 9fin, Fortune) | $110B | $114.5B | $44.9B |
| **S-1/A-2, 10 Nov 2026 (read directly)** | **at least $110.0B**, May 2026 to Apr 2036 | **at least about $121.3B**, Apr 2026 to Jul 2033 | **at least $47.2B, up to $49.2B**, Nov 2026 to Jun 2033 |

Google's exposure is larger than its cloud line:
- an estimated $125B to $150B more for TPU capacity, outside the $900.9B;
- about $161.2B of Broadcom TPU equipment leases.

**Replacement line:** "A hundred and ten billion with Amazon. A hundred and twenty one billion with Google. Forty seven billion with Microsoft."

**Sources**
- **S-1/A-2 (Fidelity copy), 10 Nov 2026, "Infrastructure Service Arrangements":**
  - Amazon: "we committed to spend an aggregate of at least $110.0 billion between May 2026 and April 2036, regardless of actual usage."
  - Google: "we committed to spend at least approximately $121.3 billion between April 2026 and July 2033, regardless of actual usage."
  - Microsoft: "we committed to spend an aggregate of at least $47.2 billion and up to $49.2 billion between November 2026 and June 2033"
- **Corroboration of the 10 Nov Google figure:** shattered.io, updated 11 Nov 2026, https://shattered.io/anthropic-ipo-900-9-billion-compute-commitments-26-billion-partners-2026/ (Google "At least $121.3 billion"). The Microsoft $47.2B to $49.2B appeared in a search snippet citing a prospectus excerpt **(snippet only)**.
- **Where 111 and 31 came from:** Reuters via Investing.com, 29 Sep 2026, https://www.investing.com/news/stock-market-news/anthropics-518-billion-ai-buildout-hinges-largely-on-deals-that-cannot-be-canceled-filing-shows-4922031 (Google $111.1B, Amazon $110B, Microsoft $31.4B, from a confidential draft; figures summarised by the tool, not verbatim).
- **The 26 Oct figures:** Fortune, Herrera & Kahn, 26 Oct 2026, https://fortune.com/2026/10/26/anthropics-s-1-makes-clear-its-on-the-hook-for-billions-in-compute-its-customers-can-walk-at-any-time-2/ : "$389.9 billion pledged to Amazon, Google parent Alphabet, SpaceXAI, and Microsoft alone" (that is 110 + 114.5 + 44.9 + 120.5).

## 2. "Fourteen gigawatts of power. Locked for a decade."

**Verdict: TRUE-REWORD**

**Gigawatts.** The S-1/A-2 gives no gigawatt figure; a search of the full text for "gigawatt" and "megawatt" returns nothing.
- **"Fourteen"** matches no source. The Information reported **at least 14.8 GW** of compute signed in the 11 months from October 2025 to August 2026. It is paywalled and was read here only through relays.
- **Anthropic's own posts:** Amazon "up to five gigawatts" and Google/Broadcom "five gigawatts". That is up to 10 GW from two deals (derived sum).

**"A decade"** is true for the Amazon deal only: $110B, May 2026 to April 2036, and not cancellable by Anthropic. Google and Microsoft run to 2033. The whole $900.9B runs to 2045.

**Replacement line:** "Up to ten gigawatts in two deals. One locked for a decade." (If you prefer the reported total: "Nearly fifteen gigawatts, by one count." This is lower confidence because it rests on a single paywalled report.)

**Sources**
- Anthropic, "Anthropic raises $65B Series H", 28 May 2026, https://www.anthropic.com/news/series-h : "signed agreements with Amazon for up to five gigawatts of new capacity"; "five gigawatts of next-generation TPU capacity"
- Anthropic, "Anthropic and Amazon expand compute collaboration", 20 Apr 2026, https://www.anthropic.com/news/anthropic-amazon-compute : "We are committing more than $100 billion over the next ten years to AWS technologies."
- Forkast News via Yahoo Finance, Lena Park, 14 Sep 2026, https://finance.yahoo.com/technology/ai/articles/anthropic-517b-compute-ceiling-reached-180458303.html : "covering 14.8 gigawatts over an 11-month period ending in August 2026." (citing The Information)
- Seoul Economic Daily, 8 Sep 2026, https://en.sedaily.com/finance/2026/09/08/anthropic-locks-in-148gw-of-computing-power-in-one-year : "The largest contract covers 11 gigawatts supplied by Amazon and Google, exceeding $300 billion over 10 years."
- S-1/A-2 (Fidelity copy): "substantially all of the remainder is expected to be incurred between 2031 and 2045."

## 3. "By a three year old company."

**Verdict: FALSE**

**The fact.** Anthropic was founded in **January 2021**, so it is five years old (5 years and 10 months today). It was 5 years old when it signed the Amazon deal in April 2026. Its first product, Claude, launched publicly in Q1 2023, which is 3 years and 8 months ago.

**Replacement line:** "By a five year old company."

**Sources**
- S-1/A-2 (Fidelity copy), Risk Factors: "We were founded in 2021 and launched our first commercial product, Claude, publicly in the first quarter of 2023."
- S-1/A-2 (Fidelity copy), Management: "Dr. Amodei has served as our Chief Executive Officer and a member of our board of directors since co-founding Anthropic in January 2021."

## 4. "Every other lab picked one cloud. He signed with all three."

**Verdict: FALSE.** The first sentence is false; the second ("He signed with all three") is true.

**The facts.**
- **Anthropic** has compute commitments with all three: Amazon, Google and Microsoft (claim 1). The filing says Claude is on all three clouds.
- **OpenAI** buys compute from several clouds:
  - Microsoft: an extra $250B of Azure;
  - Amazon Web Services: $38B, November 2025;
  - Oracle and Google;
  - CoreWeave: reported, not re-checked here.
- OpenAI ended Microsoft's exclusivity and put its models on AWS in April 2026.

**Replacement line:** "He didn't pick one cloud. He signed all three."

**Sources**
- CNBC, MacKenzie Sigalos, 3 Nov 2025, https://www.cnbc.com/2025/11/03/open-ai-amazon-aws-cloud-deal.html :
  - "OpenAI has signed a deal to buy $38 billion worth of capacity from Amazon Web Services,"
  - "announcing roughly $1.4 trillion worth of buildout agreements with companies including Nvidia, Broadcom, Oracle and Google"
  - "it will purchase an incremental $250 billion of Azure services."
- CNBC, Jordan Novet, 28 Apr 2026, https://www.cnbc.com/2026/04/28/openai-brings-models-to-aws-after-ending-exclusivity-with-microsoft.html : headline "OpenAI brings its models to Amazon's cloud after ending exclusivity with Microsoft"
- S-1/A-2 (Fidelity copy): "Claude is accessible on all three major cloud platforms--Amazon Web Services ("AWS"), Google Cloud Platform ("GCP"), and Microsoft Azure ("Azure")."

## 5. "A company earning 4 billion dollars signed contracts for 895 billion dollars of computers."

**Verdict: FALSE.** It can be saved by rewording it around "last year".

**What is wrong**
- **"895"** is stale. Amendments 2 and 3 say **$900.9B**.
- **"Earning"** reads as profit. The $4.585B is **revenue for 2025**, and Anthropic made a net loss every year.
- **"4 billion"** should be 4.6.
- **The framing needs the anchor.** The deals were not signed while revenue was $4.6B a year. Most were signed between November 2025 and October 2026, while quarterly revenue ran from $2.0B to $17.0B.

**When the deals were signed, and revenue at the time (S-1/A-2 quarterly table and Anthropic posts)**

| Deal | Signed | Revenue then |
|---|---|---|
| Microsoft | Nov 2025, amended Feb to Nov 2026 | Q4 2025 revenue $2.04B |
| Google CSP | Mar 2026, amended May to Oct 2026 | Q1 2026 revenue $4.73B; run-rate passed $30B by 6 Apr |
| Amazon | Apr 2026 | Q2 2026 revenue $11.56B; run-rate passed $47B in May |
| SpaceXAI | May to Oct 2026 | |
| Lambda | May to Aug 2026 | |
| AMD | Jul 2026 | |
| Nscale | Aug 2026 | |
| Further commitments | after 30 Sep 2026: about $105.7B | Q3 2026 revenue $16.96B; run-rate $81B at 31 Oct |

- The named arrangements first signed in 2026 (Google, Amazon, SpaceXAI, Nscale, Lambda) total about **$437.7B** (derived).
- The Information counted **$517B** signed in the 11 months to August 2026.
- Against trailing-12-month revenue of $35.3B, the $900.9B is about 25x (derived). The contrast is still dramatic when stated fairly.

**Replacement line:** "Last year this company took in four point six billion dollars. It has signed for nine hundred billion of computing."

**Sources**
- S-1/A-2 (Fidelity copy), Summary: "we have entered into purchase commitments and lease agreements… with an aggregate committed spend of approximately $900.9 billion, substantially all of which is related to compute and infrastructure."
- S-1/A-2 (Fidelity copy): the statements of operations show revenue of $41M (2023), $386M (2024) and $4,585M (2025). The quarterly table shows $2,040M (Q4 2025), $4,731M (Q1 2026), $11,555M (Q2 2026) and $16,956M (Q3 2026).
- S-1/A-2 (Fidelity copy): "In April 2026, we entered into an agreement with Amazon"; "In March 2026, we entered into a CSP hosting agreement with Google"; "In November 2025, we entered into an agreement with Microsoft"
- S-1/A-2 (Fidelity copy): "the table above does not reflect commitments entered into after September 30, 2026, with aggregate future minimum payment obligations of approximately $105.7 billion"
- Anthropic, 6 Apr 2026, https://www.anthropic.com/news/google-broadcom-partnership-compute : "Our run-rate revenue has now surpassed $30 billion"

## 6. "Of every dollar businesses spend on AI models, 55 cents goes to Anthropic."

**Verdict: TRUE-REWORD (attribute it)**

**The fact.** Menlo Ventures' report "2026: The State of Enterprise AI" (3 Nov 2026) estimates Anthropic's share of **enterprise LLM API spend** at **55%**, up from 40%. OpenAI has 31% and Google 9%. Three caveats:
- It is a **survey-based estimate**: nearly 400 US enterprise buyers, fielded 8 to 26 Sep 2026 by Morning Consult.
- It covers **API spend only**, not all AI spending.
- **Menlo is an Anthropic investor**; the report marks Anthropic as a portfolio company.

**Replacement line:** "Its own investor estimates fifty five cents of every dollar companies spend on AI models goes to Anthropic." "Its own investor" states Menlo's stake. For more precision, at a cost of three words: "...spend on AI models through the API...".

**Sources**
- Menlo Ventures, 3 Nov 2026, https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/ :
  - "Anthropic's share of enterprise API spend increased from 40% to 55%,"
  - "LLM market shares represent estimated dollars spent based on proportion of production API usage."
  - "*Menlo Ventures portfolio company."

## 7. "Two weeks ago the Nasdaq fell five and a half percent."

**Verdict: TRUE.** "Two weeks ago" holds only if the reel is published 19 to 20 Nov.

**The fact.** The **Nasdaq Composite fell 5.5% in a single day on Thursday 5 November 2026**, its worst day since April 2025. The Nasdaq 100 fell more, about 6.4% (snippet only). The close was −5.52% at 24,315 (snippet only).

**Replacement line:** keep "Two weeks ago the Nasdaq fell five and a half percent." If the reel goes out later than 20 Nov, use: "On November fifth the Nasdaq fell five and a half percent in a day."

**Sources**
- CNBC, Kif Leswing & Caleigh Keating, 5 Nov 2026, https://www.cnbc.com/2026/11/05/qualcomm-earnings-chip-stocks-election.html : "The Nasdaq plunged 5.5% on Thursday, its worst day since April 2025."
- UPI, Joe Fisher & Pedro Oliveira Jr., 5 Nov 2026, https://www.upi.com/Top_News/US/2026/11/05/nasdaq-dow-ai-tech-stocks-fall-post-midterm/7071793897242/ : "The Nasdaq Composite fell 5.5% Thursday"

## 8. "Analysts called this listing the test of the AI bubble."

**Verdict: TRUE-REWORD**

**The fact.** No named analyst was found saying "the test of the AI bubble". The framing comes from outlets and headlines:
- CNBC: "a major test for the AI industry";
- AP (via France 24): "key test for AI boom";
- Crikey: "the bubble's biggest test yet";
- Bloomberg: "a litmus test for AI" (snippet only).

The closest analyst line is CFRA's Angelo Zino, who called it possibly the best indicator for the health of the AI ecosystem (snippet only).

**Replacement line:** "The press called this listing a test for AI."

**Sources**
- CNBC, 18 Nov 2026, https://www.cnbc.com/2026/11/18/anthropic-ipo-ai-offering-price.html : "a major test for the AI industry"
- France 24 with AP, 18 Nov 2026, https://www.france24.com/en/live-news/20261118-anthropic-set-to-price-ipo-in-key-test-for-ai-boom : headline "Anthropic set to price IPO in key test for AI boom" (from the search-result title and URL; the fetch did not return the headline). Body, from the fetch: "growing concerns about a bubble forming in the sector."
- Crikey, Lachlan Keller, 19 Nov 2026, https://www.crikey.com.au/2026/11/19/anthropic-share-price-stock-market-launch-ipo-ai-bubble/ : headline "'Risky': Anthropic's staggering market debut is the bubble's biggest test yet"

## 9. "He wrote the paper that proved AI keeps improving with scale."

**Verdict: TRUE-REWORD ("co-wrote", "showed")**

**The facts.**
- **The paper:** "Scaling Laws for Neural Language Models" (arXiv 2001.08361, 23 Jan 2020) has ten authors: Jared Kaplan, Sam McCandlish, Tom Henighan, Tom B. Brown, Benjamin Chess, Rewon Child, Scott Gray, Alec Radford, Jeffrey Wu, Dario Amodei.
- **His place on it:** Amodei is listed **last (10th of 10)**, which in machine learning usually marks the senior or supervising author. Kaplan and McCandlish are listed first. The S-1 counts him among the "lead authors".
- **"Proved" is too strong.** The paper is an empirical finding about language-model loss, which "scales as a power-law" across seven orders of magnitude.
- **The 2017 memo is the line where "wrote" is literally true.** It is the "Big Blob of Compute" memo, which he describes himself (held research F1, Dwarkesh Podcast).

**Replacement line:** "He co-wrote the paper showing AI keeps improving with scale." Alternative: "In twenty seventeen he wrote a memo betting AI gets smarter just by getting bigger."

**Sources**
- arXiv, https://arxiv.org/abs/2001.08361 : "We study empirical scaling laws for language model performance on the cross-entropy loss." The author list is as above.
- S-1/A-2 (Fidelity copy): "The foundational paper, Scaling Laws for Neural Language Models, whose lead authors (including Dario Amodei, Jared Kaplan, Sam McCandlish, and Tom Brown) later co-founded Anthropic"
- S-1/A-2 (Fidelity copy): "the finding that AI model performance improves predictably with increases in model size, training data, and compute."

## 10. "Then he walked out of OpenAI."

**Verdict: TRUE**

**The fact.** Amodei was at OpenAI from July 2016 to **December 2020**, last as Vice President of Research. He left with his sister Daniela and other colleagues, and co-founded Anthropic in January 2021. The seven co-founders are Dario, Daniela, Tom Brown, Jack Clark, Jared Kaplan, Sam McCandlish and Chris Olah. The order in the script (paper Jan 2020, exit Dec 2020) is correct.

**Replacement line:** keep. Optional: "Then he walked out of OpenAI, with his sister and five colleagues."

**Sources**
- S-1/A-2 (Fidelity copy), Management: "Dr. Amodei served as Vice President of Research, among other positions, at OpenAI, an AI research lab, from July 2016 to December 2020."
- CNBC, Isabel O'Brien, 14 Nov 2026, https://www.cnbc.com/2026/11/14/meet-the-seven-co-founders-of-anthropic.html : "At the end of 2020, siblings Dario and Daniela Amodei were vice presidents at OpenAI."

## 11. "This morning it listed at over a trillion dollars."

**Verdict: UNVERIFIED (has not happened yet)**

**The facts.**
- At 07:05 UTC on 19 Nov (02:05 New York time) the market had not opened. Every source found is from before the debut.
- **Not yet available:** the first trade, the opening price, the first-day move and the market value at open or close.
- **True now:** the shares priced on Wednesday 18 Nov at **$83**, above the $70 to $78 range. That values Anthropic at **over $1 trillion** on either basis:
  - about $1.5T fully diluted (CNBC);
  - about $1.1T basic (derived).
- First trade is expected Thursday 19 Nov on Nasdaq under ANT. IPOs usually open late morning New York time, after the opening auction.

**Replacement line (safe now):** "This week it priced at over a trillion dollars."
**Swap after the first trade (fill from a source):** "This morning it opened at [___] dollars a share, worth [___] trillion." Re-check after the open (from about 15:00 to 17:00 UTC) and again after the close (21:00 UTC). Do not use the Hyperliquid "20–25% pop" or Pepperstone's "20% higher" forecasts.

**Sources**
- CNBC, 18 Nov 2026 (updated), https://www.cnbc.com/2026/11/18/anthropic-ipo-ai-offering-price.html :
  - "Anthropic priced its IPO at $83 per share on Wednesday, above the expected range."
  - "Anthropic's fully diluted market cap sits at around $1.5 trillion."
  - "The stock is expected to begin trading on the Nasdaq on Thursday under the ticker symbol "ANT.""
- Yahoo Finance live blog, captured about 02:00 ET 19 Nov, https://finance.yahoo.com/technology/live/anthropic-ipo-live-company-said-to-price-stock-at-83-begin-trading-thursday-212656452.html : banner "U.S. markets open in 7h 28m"; no trade data.

## 12. "Revenue went from 41 million dollars in 2023 to 33 billion this year."

**Verdict: TRUE-REWORD**

**The fact.** Revenue was **$41M in all of 2023**. It was **$33.24B in the first nine months of 2026** (to 30 Sep), not a full year. Q3 2026 alone was **$16.96B**.

**Replacement line:** "Revenue: forty one million dollars in all of twenty twenty three. Seventeen billion last quarter." Alternative: "...to thirty three billion in the first nine months of this year."

**Sources**
- S-1/A-2 (Fidelity copy), statements of operations: 2023 $41M; nine months to 30 Sep 2026 $33,242M.
- S-1/A-2 (Fidelity copy), Quarterly Trends: "from $376 million for the three months ended March 31, 2025 to $17.0 billion for the three months ended September 30, 2026."

## 13. "Serving that needs chips. He had already bought them."

**Verdict: TRUE-REWORD ("booked", not "bought")**

**The fact.** The $900.9B is "substantially all" compute and infrastructure, so "chips" is fair. It is not purchased hardware. It is contracted capacity (split in claim 1):
- **The largest part is leases signed but not yet started** ($451.2B), "primarily related to compute and infrastructure capacity". These include the Broadcom TPU equipment leases ($161.2B over their life).
- **Next is purchase commitments** ($313.8B), "primarily" CSP hosting and third-party infrastructure services: Amazon, Google, Microsoft, and others.
- **Then $105.7B signed after 30 Sep**, "primarily" data-centre leases and CSP hosting.

Much of the capacity has **not been delivered yet**, and the filing says Anthropic buys compute 12 to 18 months before it arrives.

**Replacement line:** "Serving that needs chips. He had already booked them."

**Sources**
- S-1/A-2 (Fidelity copy): "Because much of the related capacity has not yet been delivered, the timing of our payments, and in some cases the amounts, may differ from those shown."
- S-1/A-2 (Fidelity copy): "the table above does not include leases executed and not yet commenced as of September 30, 2026, with total estimated future undiscounted lease obligations of approximately $451.2 billion."
- S-1/A-2 (Fidelity copy): "the majority of our compute is contracted under multi-year commitments that we typically procure 12 to 18 months in advance of availability."
- S-1/A-2 (Fidelity copy), Note on leases: "lease agreements primarily related to compute and infrastructure capacity that had not yet commenced"
- Fortune, 26 Oct 2026 (URL in claim 1), says the same: "Anthropic typically contracts for compute 12 to 18 months in advance."

---

## Other lines in the script (not on the list, but they get voiced)

| Line | Verdict | Fix | Source |
|---|---|---|---|
| "Nvidia, Google, Microsoft and Amazon bought 26 billion dollars of the stock." | **FALSE** | Amazon is not a buyer. Seven partners **agreed to** buy: AMD, Broadcom, Google, Micron, Microsoft, Nvidia, TSMC Partners. "Nvidia, Google, Microsoft and four more partners agreed to buy twenty six billion of stock." | S-1/A-2 (Fidelity copy), cover: "Microsoft Corporation, NVIDIA Corporation, and TSMC Partners, Ltd., pursuant to which they have agreed, severally and not jointly, to purchase an aggregate of $26.0 billion" |
| "The people selling him the computers just bought the company buying them." | **FALSE** (overstated) | $26B is about 2.4% of a roughly $1.1T basic value (derived), non-voting, and closes after the IPO. "The people selling him the computers are buying a piece of him." | S-1/A-2 cover (Class N "have no voting rights, except as otherwise required by law") |
| "It sold six times over." | **TRUE-REWORD** | Orders were about 6x (Bloomberg) to nearly 7x (Yahoo) the shares on offer; the shares themselves sold once. "Orders came in six times over." | Yahoo Finance live blog, Blikre, 18 Nov 2026: "nearly seven times the shares on offer." |
| "An agent writing code runs for hours and bills every word." | **TRUE-REWORD** | Billing is per token, not per word. "...and bills every token." | S-1/A-2 (Fidelity copy): "Revenue is recognized when customers use our intelligence service, based on the quantity of tokens consumed." and "an agent that runs independently for hours" |
| "The money is metered." | **TRUE** | Keep. | S-1/A-2 (Fidelity copy): "consumption-based revenue represents the substantial majority of our revenue" |
| "Why it bought that power before it had the customers is the whole story." | Framing, not a fact. "Bought" is wrong (see 13). | "Why it booked that power so early is the whole story." | S-1/A-2: compute procured "12 to 18 months in advance of availability" |

---

## Corrected full script (only TRUE facts)

Numbers are written as they are said. That makes 231 words. Counted the owner's way, with each number as one word, it is 215 words against the owner's 209. Allowing for the numbers, it runs about 61 to 63 s at the owner's pace.

```
0:00 Last year this company took in four point six billion dollars. It has signed for nine hundred billion of computing.
0:05 That company is Anthropic. This week it priced at over a trillion dollars.
0:10 Why it booked that power so early is the whole story.
0:15 Meet Dario Amodei.
0:17 He co-wrote the paper showing AI keeps improving with scale.
0:21 Then he walked out of OpenAI.
0:23 He didn't pick one cloud. He signed all three.
0:27 A hundred and ten billion with Amazon. A hundred and twenty one billion with Google. Forty seven billion with Microsoft.
0:32 Up to ten gigawatts in two deals. One locked for a decade. By a five year old company.
0:37 Then the reason arrived.
0:39 Revenue: forty one million dollars in all of twenty twenty three. Seventeen billion last quarter.
0:43 Its own investor estimates fifty five cents of every dollar companies spend on AI models goes to Anthropic.
0:47 The money is metered.
0:49 An agent writing code runs for hours and bills every token.
0:53 Serving that needs chips. He had already booked them.
0:56 Two weeks ago the Nasdaq fell five and a half percent.
0:59 The press called this listing a test for AI.
1:02 Orders came in six times over.
1:04 Here is the part they leave out.
1:06 Nvidia, Google, Microsoft and four more partners agreed to buy twenty six billion of stock.
1:11 The people selling him the computers are buying a piece of him.
```

**Time-sensitive lines:**
- **0:05:** swap to the opening line in claim 11 once there is a sourced first trade.
- **0:56:** "Two weeks ago" holds for 19 to 20 Nov only.
- **0:05:** "This week" holds until Sat 21 Nov.

## Every number in the corrected script, with its source

| # | Said | Fact | Source |
|---|---|---|---|
| 1 | "last year" / "four point six billion dollars" | 2025 revenue $4,585M | S-1/A-2 statements of operations |
| 2 | "nine hundred billion" | $900.9B aggregate committed spend, substantially all compute and infrastructure | S-1/A-2 and A-3 (A-3 per held research) |
| 3 | "this week" / "over a trillion dollars" | Priced 18 Nov at $83; about $1.5T fully diluted (CNBC), about $1.1T basic (derived) | CNBC 18 Nov 2026 |
| 4 | "all three" | Compute commitments with Amazon, Google, Microsoft | S-1/A-2 Infrastructure Service Arrangements |
| 5 | "a hundred and ten billion" | Amazon, at least $110.0B, May 2026 to Apr 2036 | S-1/A-2 |
| 6 | "a hundred and twenty one billion" | Google, at least about $121.3B, Apr 2026 to Jul 2033 | S-1/A-2 (not re-read in A-3) |
| 7 | "forty seven billion" | Microsoft, at least $47.2B (up to $49.2B), Nov 2026 to Jun 2033 | S-1/A-2 (not re-read in A-3) |
| 8 | "up to ten gigawatts in two deals" | Amazon up to 5 GW + Google/Broadcom 5 GW (derived sum) | Anthropic Series H post, 28 May 2026 |
| 9 | "a decade" | Amazon commitment runs ten years | S-1/A-2; Anthropic 20 Apr 2026 |
| 10 | "five year old" | Founded January 2021 | S-1/A-2 Management |
| 11 | "forty one million dollars" / "twenty twenty three" | 2023 revenue $41M | S-1/A-2 |
| 12 | "seventeen billion last quarter" | Q3 2026 revenue $16.96B | S-1/A-2 quarterly table |
| 13 | "fifty five cents" | 55% of enterprise LLM API spend (survey estimate by an Anthropic investor) | Menlo Ventures, 3 Nov 2026 |
| 14 | "two weeks ago" / "five and a half percent" | Nasdaq Composite −5.5% on Thu 5 Nov 2026, single day | CNBC 5 Nov 2026; UPI 5 Nov 2026 |
| 15 | "six times over" | Orders about 6x (Bloomberg, reported 18 Nov 2026). The newer figure is "nearly seven times" (Yahoo), so six is the conservative number | Bloomberg via held research `research_ipo.md` row 10h; Yahoo Finance live blog 18 Nov 2026 |
| 16 | "four more partners" | Seven buyers: AMD, Broadcom, Google, Micron, Microsoft, Nvidia, TSMC Partners (three named plus four) | S-1/A-2 cover |
| 17 | "twenty six billion" | $26.0B concurrent private placement, agreed, closes after the IPO | S-1/A-2 cover; CNBC 18 Nov 2026 |
| 18 | "one" (cloud, deal) and "two" (deals) | Wording, not data points: one of the two deals (Amazon) is the ten-year one | as rows 8 to 9 |
| 19 | "hours" | "an agent that runs independently for hours" | S-1/A-2 Business |
