# Build the Film 4 "seven buyers" piece from the team repo's tile-grid template (the humbl-motion skill test, 20 Nov 2026).
# Copies the template, swaps in this piece's CFG and local asset paths. Re-run after the template changes.
import os, shutil
HERE = os.path.dirname(os.path.abspath(__file__))
KIT = 'C:/Users/Asus/humbl-video-kit/templates/motion/'
M56 = os.path.join(HERE, '..', 'm56')
for f in ('kit.js',): shutil.copy(KIT + f, HERE)
for f in os.listdir(M56):
    if f.endswith('.svg') or f == 'InstrumentSerif-Italic.ttf': shutil.copy(os.path.join(M56, f), HERE)
shutil.copy(os.path.join(M56, 'plates', 'aisle.jpg'), HERE)

s = open(KIT + 'tile-grid.html', encoding='utf8').read()
a = s.index('const CFG = {'); b = s.index('};', a) + 2
cfg = """const CFG = {   // Film 4, 1594-1694 f: "Nvidia, Google, Microsoft and four more agreed to buy $26 billion of the stock."
  frames: 100,
  ground: './aisle.jpg',
  kind: 'cards', layout: 'around', split: 3, slots: true,
  tiles: [
    { src: './nvidia.svg', at: 0 }, { src: './google.svg', at: 13 }, { src: './microsoft.svg', at: 25 },
    { src: './amd.svg', at: 43 }, { src: './broadcom.svg', at: 46 }, { src: './micron.svg', at: 48 }, { src: './tsmc.svg', at: 52 },
  ],
  hero: null, heroAt: 0,
  figure: { at: 75, to: 26, prefix: '$', suffix: 'B', decimals: 0 },
};"""
s = s[:a] + cfg + s[b:]
s = s.replace('../../skills/motionmaxxing/runtime/', '../m56/runtime/')
open(os.path.join(HERE, 'index.html'), 'w', encoding='utf8').write(s)
k = open(KIT + 'kit.css', encoding='utf8').read()
k = k.replace('../../assets/fonts/InstrumentSerif-Italic.ttf', './InstrumentSerif-Italic.ttf').replace('../../assets/fonts/texgyreheros-bold.otf', '../m56/texgyreheros-bold.otf')
open(os.path.join(HERE, 'kit.css'), 'w', encoding='utf8').write(k)
print('instance written')
