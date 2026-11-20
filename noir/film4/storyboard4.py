"""Film 4 "Metered" (@founded x approved AGI-card motion): word-timed storyboard -> Kino App.tsx (unrolled Sequences).
Run: C:/Users/Asus/tools/docu-reel-py/Scripts/python.exe -I storyboard4.py
@founded spec (founded-reels/STYLE.md): cuts on word onsets, median shot ~0.8 s, white captions at 49 % H, Heros bold for key
nouns/numbers + Instrument Serif italic for connectors, 2-5 words a phrase built word by word, low-key grade, RGB-fringe finish,
one boxed key phrase (Azure here, not red), black slates and white logo cards as punctuation.
Motion clips: mgA = blocks/b24/motion_b24v3.mp4 (text-free; its frames ARE film frames), mgB = blocks/m56/motion_m56v2.mp4
(M5 frames 0-88 -> film 958, M6 frames 88-188 -> film 1595). Captions over paper scenes run dark (ink).
"""
import json, os
FPS = 24
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = r"C:\Users\Asus\.kino\Projects.nosync\zClfncEGA3\App.tsx"
W = json.load(open(os.path.join(HERE, "audio", "captions_v4.json"), encoding="utf-8"))
TOTAL = 1843
def wf(i): return int(round(W[i]["at"] * FPS))
M = dict(
    vo="59ee6865-95a3-42a1-accb-7f0650262702", mgA="e95b84de-68d2-4eb6-a248-26aa34e0515f", mgB="f8437086-391f-463d-9f3b-fcd671862087",
    cof="f862f338-9642-4d3d-a4d6-6c674c01ef5e", dwark="be27693e-e731-42e0-8a81-99644e263941", bloom="078703f6-7720-491e-a007-adae5891928e",
    pylons="90346963-4126-4bd2-af5b-926f929cb09c", towers="978e9b36-0788-4b02-b528-b8e47933940e", dcbuild="db26c2f8-51a2-4e83-a88a-4223c2525d83",
    aisle="e458ae48-3a40-4922-abab-90a89e7dd60f", aerial="b5a85848-7d6e-4b18-abbc-2ed03c06a2df", computex="01096f97-82c6-42f7-94af-e9fa48583999",
    die="785b2465-c362-4845-b53e-4cb5364da29e", wafer="21948724-8b99-4647-a973-8c0324c104db", moneym="d29d8a62-677b-4ffa-ae9f-e5889c2b4426",
    papers="3cbbc7ec-74f4-418c-9a41-55057c602829", crowd="92aba3fb-7028-4cbc-a8e7-508f9486cca3", ticker="a6e4fd8f-d928-4560-9412-1725cb0422cf",
    bulbs="aca2de43-a3a4-41cf-956a-f572f9163df4", flip="3859d4ea-22b9-4a50-b3ea-489d1528b2b3", code="a53c608c-b0e0-4edf-a621-a54c72f3db60",
    board="0bfa6241-e7e7-49d9-b27f-8bd2378acda0", l_anth="6930698c-c5a4-4513-9f04-ddd68356287b", rainier="e430a506-f9bc-4db8-aadf-b452bf13d069",
)
# shots: cut 1 frame before the word. k: v=video, img, mgA/mgB (raw motion, frame-locked), card, black
S = [
    dict(w=0,   n="Anthropic's founders at the round table (official film)", k="v", id="cof", ss=170.0, cx=50, cy=45),
    dict(w=5,   n="MOTION revenue card -> $900.9B card", k="mgA"),
    dict(w=16,  n="Project Rainier, Amazon campus for Anthropic (Amazon photo)", k="v", id="rainier", ss=0.0, cx=40, move="in"),
    dict(w=17,  n="dark server aisle (nobody)", k="v", id="aisle", ss=30.0, cx=48, dim=0.85),
    dict(w=20,  n="data-centre construction aerial (why)", k="v", id="dcbuild", ss=1.6, cx=55, dim=0.85),
    dict(w=21,  n="MOTION $1T+ collage", k="mgA"),
    dict(w=30,  n="Dario at the table (Building Anthropic)", k="v", id="cof", ss=29.6, cx=44, cy=32),
    dict(w=32,  n="MOTION Dario prints to Azure halftone", k="mgA"),
    dict(w=33,  n="Dario on Dwarkesh (talking)", k="v", id="dwark", ss=28.0, cx=40, cy=34),
    dict(w=36,  n="Dario close, Bloomberg Circuit (corner icon cropped)", k="v", id="bloom", ss=145.0, cx=38, cy=40, zoom=1.18),
    dict(w=39,  n="MOTION cloud picker -> logo cards", k="mgA"),
    dict(w=54,  n="drone through transmission pylons (licensed)", k="v", id="pylons", ss=6.5, cx=50, move="in"),
    dict(w=58,  n="cooling towers, backlit steam", k="v", id="towers", ss=9.5, cx=42, dim=0.85),
    dict(w=62,  n="the founders, wide (five years old)", k="v", id="cof", ss=222.0, cx=50, cy=45),
    dict(w=68,  n="empty aisle, lights (nobody understood)", k="v", id="aisle", ss=40.0, cx=50, dim=0.8, move="out"),
    dict(w=71,  n="construction, second angle (what it was all for)", k="v", id="aerial", ss=118.5, cx=50, dim=0.85),
    dict(w=75,  n="BLACK the turn", k="black"),
    dict(w=79,  n="CARD Anthropic wordmark", k="card", id="l_anth", lw=620),
    dict(w=84,  n="code in the glasses (thinking)", k="v", id="code", ss=1.0, cx=50),
    dict(w=87,  n="money counter (metered)", k="v", id="moneym", ss=6.5, cx=50, dim=0.8),
    dict(w=91,  n="a person in the night street (asks one question and leaves)", k="v", id="crowd", ss=1167.0, cx=40),
    dict(w=98,  n="code reflected, working (an agent runs)", k="v", id="code", ss=4.5, cx=48, move="in"),
    dict(w=102, n="flip clock turning (for hours)", k="v", id="flip", ss=0.5, cx=50),
    dict(w=108, n="MOTION revenue $41M -> $17.0B", k="mgB", src0=0, film0=958),
    dict(w=118, n="the founders at work (last quarter)", k="v", id="cof", ss=61.0, cx=50),
    dict(w=120, n="papers under a lamp (one investor's count)", k="v", id="papers", ss=1.0, cx=55, dim=0.75),
    dict(w=124, n="money counter, a fresh bill (55 cents)", k="v", id="moneym", ss=14.5, cx=50, dim=0.8),
    dict(w=128, n="campus aerial (enterprise dollar)", k="v", id="aerial", ss=121.0, cx=50, dim=0.85),
    dict(w=134, n="the founders (goes to Anthropic)", k="v", id="cof", ss=171.5, cx=50, cy=45),
    dict(w=137, n="GPU circuit board macro (serving all of it)", k="v", id="board", ss=2.0, cx=50),
    dict(w=141, n="chip die macro (chips)", k="v", id="die", ss=63.0, cx=50),
    dict(w=143, n="wafer in a fab tool (booked them early)", k="v", id="wafer", ss=10.0, cx=40),
    dict(w=147, n="cooling towers (power stations)", k="v", id="towers", ss=12.0, cx=50, dim=0.85, move="out"),
    dict(w=151, n="Edison bulbs (blackout)", k="v", id="bulbs", ss=21.2, cx=42, dim=0.7),
    dict(w=155, n="ticker in the street (the Nasdaq)", k="v", id="ticker", ss=3.0, cx=50, dim=0.72),
    dict(w=159, n="ticker, further along (fell 5.5%)", k="v", id="ticker", ss=8.6, cx=40, dim=0.72, move="in"),
    dict(w=164, n="papers, the pencil (the press)", k="v", id="papers", ss=10.8, cx=62, dim=0.72),
    dict(w=169, n="night crowd walking in (the test)", k="v", id="crowd", ss=1173.6, cx=50),
    dict(w=173, n="money counter, fast (six times over)", k="v", id="moneym", ss=2.0, cx=45, dim=0.8, move="in"),
    dict(w=179, n="BLACK here is the part", k="black"),
    dict(w=186, n="MOTION the seven buyers + $26B", k="mgB", src0=88, film0=1595),
    dict(w=197, n="money counter (of the stock)", k="v", id="moneym", ss=10.0, cx=50, dim=0.8),
    dict(w=200, n="drone over the power station (the companies selling him the power)", k="v", id="pylons", ss=1.0, cx=50, move="in"),
    dict(w=205, n="cooling towers (the power)", k="v", id="towers", ss=15.0, cx=50, dim=0.85),
    dict(w=207, n="Dario at the table, last look (burning it)", k="v", id="cof", ss=90.0, cx=66, cy=32, move="in"),
]
shots = []
for i, s in enumerate(S):
    a = max(0, wf(s["w"]) - 1) if i else 0
    b = (max(0, wf(S[i + 1]["w"]) - 1)) if i + 1 < len(S) else TOTAL
    shots.append((a, b, s))
DARK = []  # frame ranges of paper scenes -> dark captions
for a, b, s in shots:
    if s["k"] == "card": DARK.append((a, b))
def dark_at(fr): return any(a <= fr < b for a, b in DARK)

# caption phrases: (first, last, b/s per word, opts)  opts: box
P = [(0, 4, "sbsbs"), (5, 8, "bbss"), (9, 12, "sbbs"), (13, 14, "bb"), (15, 16, "sb"), (17, 20, "bssb"),
     (21, 24, "sbsb"), (25, 29, "sssbb"), (30, 31, "sb"), (32, 32, "b"), (33, 38, "sbsbsb"), (39, 43, "sbsbb"),
     (44, 47, "bbsb"), (48, 50, "bsb"), (51, 53, "bsb"), (54, 57, "bbsb"), (58, 61, "bssb"), (62, 64, "ssb"), (65, 67, "bbb"),
     (68, 70, "bbs"), (71, 74, "sssb"), (75, 77, "ssb"), (78, 78, "b", {"box": True}), (79, 83, "bsssb"), (84, 86, "ssb"),
     (87, 90, "bssb"), (91, 94, "sbbs"), (95, 97, "bsb"), (98, 102, "sbbsb"), (103, 107, "sbsbb"),
     (108, 111, "bssb"), (112, 114, "bsb"), (115, 117, "sbb"), (118, 119, "sb"), (120, 123, "ssbs"), (124, 127, "bbss"),
     (128, 131, "bbss"), (132, 136, "bbssb"), (137, 140, "bsss"), (141, 142, "sb"), (143, 146, "sbsb"),
     (147, 150, "bbss"), (151, 154, "bssb"), (155, 158, "sbsb"), (159, 163, "bbsss"), (164, 168, "sbbsb"), (169, 172, "sbsb"),
     (173, 178, "bssbsb"), (179, 182, "sssb"), (183, 185, "sbb"), (186, 188, "bbb"), (189, 191, "sbb"), (192, 196, "bssbb"),
     (197, 199, "ssb"), (200, 202, "sbb"), (203, 205, "ssb"), (206, 208, "sbs"), (209, 210, "ss"), (211, 212, "bb", {"box": True})]

def esc(t): return t.replace("\\", "\\\\").replace('"', '\\"')
L = ['import React from "react";\nimport { Sequence } from "remotion";\nimport { Audio } from "@remotion/media";\n'
     'import { Shot, Finish, Cap, Slate, Card } from "./founded";\n\n'
     '/* Film 4 "Metered" (@founded x AGI-card motion, HUMBL Azure). Generated by docu-reel/noir/film4/storyboard4.py.\n'
     '   Voice: Artlist "Gloom" (Eleven v3, Pro Studio), paced. Music: Artlist "Code Runner" (Flint). Captions: Claude. */\n'
     'export default function App() {\n  return <>\n']
L.append(f'    <Sequence name="AUDIO voice + music (final mix)" from={{0}} durationInFrames={{{TOTAL}}} layout="none">\n      <Audio src="kino:{M["vo"]}" />\n    </Sequence>\n')
for idx, (a, b, s) in enumerate(shots):
    name = f'{idx + 1:02d} {esc(s["n"])}'
    k = s["k"]
    if k in ("v", "img"):
        props = [f'src="kino:{M[s["id"]]}"']
        if k == "img": props.append("img")
        else: props.append(f'trimBefore={{{int(round(s["ss"] * FPS))}}}')
        props += [f'cx={{{s.get("cx", 50)}}}', f'cy={{{s.get("cy", 50)}}}', f'move="{s.get("move", "in" if idx % 3 else "out")}"', 'rate={0.02}']
        for key in ("zoom", "dim"):
            if key in s: props.append(f'{key}={{{s[key]}}}')
        body = f'<Shot {" ".join(props)} style={{{{ zIndex: 1 }}}} />'
    elif k == "mgA":
        body = f'<Shot src="kino:{M["mgA"]}" trimBefore={{{a}}} move="none" dim={{1.1}} style={{{{ zIndex: 1 }}}} />'
    elif k == "mgB":
        body = f'<Shot src="kino:{M["mgB"]}" trimBefore={{{s["src0"] + (a - s["film0"])}}} move="none" dim={{1.1}} style={{{{ zIndex: 1 }}}} />'
    elif k == "card":
        body = f'<Card src="kino:{M[s["id"]]}" width={{{s["lw"]}}} style={{{{ zIndex: 1 }}}} />'
    else:
        body = '<Slate color="#06070B" style={{ zIndex: 1 }} />'
    L.append(f'    <Sequence name="{name}" from={{{a}}} durationInFrames={{{b - a}}} layout="none">\n      {body}\n    </Sequence>\n')
starts = [p[0] for p in P]
for j, p in enumerate(P):
    i0, i1, sty = p[0], p[1], p[2]
    opt = p[3] if len(p) > 3 else {}
    a = max(0, wf(i0) - 1)
    b = (wf(starts[j + 1]) - 1) if j + 1 < len(P) else TOTAL
    words = []
    for kk, i in enumerate(range(i0, i1 + 1)):
        bold = (sty[kk] == "b") if kk < len(sty) else False
        words.append(f'{{ t: "{esc(W[i]["t"])}"{", b: true" if bold else ""}, at: {max(0, wf(i) - 1 - a)} }}')
    extra = (" box" if opt.get("box") else "") + (" dark" if dark_at(a + 2) and not opt.get("box") else "")
    label = " ".join(W[i]["t"] for i in range(i0, i1 + 1))
    L.append(f'    <Sequence name="CAP {esc(label)[:60]}" from={{{a}}} durationInFrames={{{b - a}}} layout="none">\n'
             f'      <Cap words={{[{", ".join(words)}]}} size={{60}}{extra} style={{{{ zIndex: 4 }}}} />\n    </Sequence>\n')
L.append(f'    <Sequence name="FINISH fringe + texture" from={{0}} durationInFrames={{{TOTAL}}} layout="none">\n      <Finish style={{{{ zIndex: 9 }}}} />\n    </Sequence>\n')
L.append('  </>;\n}\n')
open(OUT, "w", encoding="utf-8").write("".join(L))
lens = sorted((b - a) / FPS for a, b, _ in shots)
print("shots", len(shots), "phrases", len(P), "median %.2f s, p90 %.2f, max %.2f" % (lens[len(lens) // 2], lens[int(len(lens) * .9)], lens[-1]))
print("motion seconds", round(sum((b - a) for a, b, s in shots if s["k"] in ("mgA", "mgB")) / FPS, 1))
