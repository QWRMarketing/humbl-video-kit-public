# Steve Jobs test in the hex_creatives look (owner request, 20 Nov 2026): five shots built from the team repo's motion templates,
# with preview captions. Reference: instagram.com/reel/Df1aoP-CF8d (the shopping-cart reel): cut-out on a stage, prints,
# one-against-many, a figure. Run: python -I build.py   then render each sN.html and concat (see render.sh).
import os, re, shutil
HERE = os.path.dirname(os.path.abspath(__file__))
KIT = 'C:/Users/Asus/humbl-video-kit/templates/motion/'
RUNTIME = '../../noir/film4/blocks/m56/runtime/'

# 1. template patches that belong in the repo: captions on every template, a paper-ground figure colour, caption styles
def patch(path, old, new):
    s = open(KIT + path, encoding='utf8').read()
    if new in s: return
    assert old in s, (path, old[:50])
    open(KIT + path, 'w', encoding='utf8', newline='\n').write(s.replace(old, new, 1))
patch('cutout-on-stage.html', "    // { src: './demo/prop.png', height: 520, x: 830, feet: 1700, at: 22, from: 'right' },\n  ],\n};",
      "    // { src: './demo/prop.png', height: 520, x: 830, feet: 1700, at: 22, from: 'right' },\n  ],\n  captions: null,                   // preview only: see Kit.caps in kit.js\n};")
patch('cutout-on-stage.html', "window.__ready = Motion.loaded();", "if (CFG.captions) Kit.caps(M, CFG.captions);\nwindow.__ready = Motion.loaded();")
css = open(KIT + 'kit.css', encoding='utf8').read()
if '.caps {' not in css:
    css += """
.figure.on-paper { text-shadow: none; }

/* preview captions (Kit.caps): the house caption, fixed mid-frame. Heros Bold for key words, Instrument Serif Italic for the rest */
.caps { position: absolute; left: 0; right: 0; top: 49%; height: 0; z-index: 50; }
.cap { position: absolute; left: 0; right: 0; top: 0; transform: translateY(-50%); text-align: center; white-space: nowrap; font-size: 60px; line-height: 1; color: #fff;
  text-shadow: -1.3px 0 rgba(255,46,46,.55), 1.3px 0 rgba(30,170,255,.55), 0 0 14px rgba(0,0,0,.35); }
.cap .ln { display: inline-block; }
.cap span.b, .cap span.s { display: inline-block; }
.cap span.b { font-family: H; font-weight: 700; letter-spacing: -.045em; }
.cap span.s { font-family: S; font-style: italic; font-size: 1.13em; letter-spacing: -.01em; }
.cap.box .ln { background: var(--azure); padding: 8px 18px 12px; text-shadow: none; }
.cap.box span.b { font-family: S; font-style: italic; font-weight: 400; font-size: 1.13em; letter-spacing: -.01em; }
.caps.dark .cap { color: #0B0D12; text-shadow: none; }
.caps.dark .cap.box { color: #fff; }
"""
    open(KIT + 'kit.css', 'w', encoding='utf8', newline='\n').write(css)

# 2. this test's five shots
def W(t, at, b=False): return {'t': t, 'at': at, **({'b': True} if b else {})}
def js(v):
    import json; return json.dumps(v, ensure_ascii=False)
SHOTS = {
 's1': ('cutout-on-stage.html', """{
  frames: 60, ground: './garage.jpg', outline: false,
  items: [{ src: './jobs_cut.png', height: 1330, x: 540, feet: 1760, at: 1, from: 'below' }],
  captions: %s,
}""" % js([{'from': 0, 'to': 34, 'words': [W('This', 2), W('is', 6), W('Steve', 10, True), W('Jobs', 17, True)]},
           {'from': 34, 'to': 60, 'words': [W('in', 36), W('1984.', 41, True)]}])),
 's2': ('framed-print.html', """{
  frames: 66, ground: 'paper',
  print: { src: './apple1.jpg', w: 940, h: 1040, cx: 540, cy: 850, rot: -1.4, at: 0, frame: true, colour: false },
  under: null, figure: null, shade: .55, captionsDark: false,
  captions: %s,
}""" % js([{'from': 0, 'to': 26, 'words': [W('Eight', 2, True), W('years', 6, True), W('earlier,', 11)]},
           {'from': 26, 'to': 46, 'words': [W('he', 27), W('had', 30), W('one', 34, True), W('order', 38, True)]},
           {'from': 46, 'to': 66, 'words': [W('and', 47), W('no', 51, True), W('money.', 55, True)]}])),
 's3': ('many-grid.html', """{
  frames: 56, ground: './garage.jpg', src: './board.jpg', count: 50, cols: 5, start: 3, span: 44,
  captions: %s,
}""" % js([{'from': 0, 'to': 22, 'words': [W('A', 2), W('shop', 5, True), W('wanted', 11)]},
           {'from': 22, 'to': 56, 'words': [W('fifty', 24, True), W('computers.', 31, True)]}])),
 's4': ('framed-print.html', """{
  frames: 70, ground: './garage.jpg',
  print: { src: './van.jpg', w: 900, h: 560, cx: 520, cy: 560, rot: -2.0, at: 0, frame: true, colour: false },
  under: { src: './garage.jpg', w: 860, h: 540, cx: 570, cy: 1330, rot: 1.6, at: 36, frame: true, colour: false, over: true },
  figure: null, shade: .15,
  captions: %s,
}""" % js([{'from': 0, 'to': 32, 'words': [W('So', 2), W('he', 5), W('sold', 9, True), W('his', 14), W('van', 18, True)]},
           {'from': 32, 'to': 70, 'words': [W('and', 33), W('built', 37, True), W('them', 42), W('in', 46), W('a', 48), W('garage.', 51, True)]}])),
 's5': ('framed-print.html', """{
  frames: 62, ground: './garage.jpg',
  print: { src: './board.jpg', w: 960, h: 480, cx: 540, cy: 560, rot: -1.2, at: 0, frame: true, colour: false },
  under: null, figure: { text: '$666.66', at: 26, size: 260 }, shade: .1,
  captions: %s,
}""" % js([{'from': 0, 'to': 62, 'words': [W('Each', 2, True), W('one', 6, True), W('sold', 10), W('for', 14)]}])),
}
for name, (tpl, cfg) in SHOTS.items():
    s = open(KIT + tpl, encoding='utf8').read()
    a = s.index('const CFG = {'); b = s.index('\n};', a) + 3
    s = s[:a] + 'const CFG = ' + cfg + ';' + s[b:]
    s = s.replace('../../skills/motionmaxxing/runtime/', RUNTIME)
    open(os.path.join(HERE, name + '.html'), 'w', encoding='utf8').write(s)
shutil.copy(KIT + 'kit.js', HERE)
k = open(KIT + 'kit.css', encoding='utf8').read()
k = k.replace('../../assets/fonts/', 'C:/Users/Asus/humbl-video-kit/assets/fonts/'.replace('C:/', 'file:///C:/'))
open(os.path.join(HERE, 'kit.css'), 'w', encoding='utf8').write(k)
print('built', list(SHOTS))
