// Ship-frame renderer for the stock board: every candidate shown as it would ship.
// 1080x1920, Azure Noir grade, the real caption at 49 % H in the house fonts (60 px), optional raw (built pieces).
// Usage: node mkframes.mjs frames.json outDir
// frames.json: [{ id, src, x=50, y=50, zoom=1, dim=1, raw=false, bg, html, caption: [{t, b?, a?}] }]
//   src: absolute path to a still (png/jpg). x/y: object-position %. zoom: scale about (x,y).
//   caption words: b = Heros Bold (content words), default = Instrument Serif Italic (connectors), a = Azure accent.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const [specPath, outDir] = process.argv.slice(2);
const specs = JSON.parse(fs.readFileSync(specPath, 'utf8'));
fs.mkdirSync(outDir, { recursive: true });
const FONTS = 'file:///C:/Users/Asus/docu-reel/styleframes/fonts/';
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const url = p => 'file:///' + p.replace(/\\/g, '/');

for (const s of specs) {
  const { id, src, x = 50, y = 50, zoom = 1, dim = 1, raw = false, caption = [], html = '' } = s;
  const words = caption.map(w => {
    const serif = !w.b;
    return `<span class="w ${serif ? 's' : 'b'}${w.a ? ' a' : ''}">${w.t}</span>`;
  }).join(' ');
  const media = src ? `<img id="m" src="${url(src)}" style="object-position:${x}% ${y}%;transform:scale(${zoom});transform-origin:${x}% ${y}%;${raw ? '' : `filter:brightness(${(0.84 * dim).toFixed(3)}) contrast(1.1) saturate(0.6);`}">` : '';
  const grade = raw ? '' : '<div class="mul"></div><div class="lift"></div><div class="vig"></div>';
  const page = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:H;src:url("${FONTS}texgyreheros-bold.otf");font-weight:700}
@font-face{font-family:S;src:url("${FONTS}InstrumentSerif-Italic.ttf");font-style:italic}
*{margin:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;overflow:hidden;background:#06070B}
#m{position:absolute;left:0;top:0;width:1080px;height:1920px;object-fit:cover}
.mul{position:absolute;inset:0;background:rgba(8,16,34,.30);mix-blend-mode:multiply}
.lift{position:absolute;inset:0;background:rgb(10,14,24);mix-blend-mode:lighten}
.vig{position:absolute;inset:0;background:radial-gradient(ellipse 80% 65% at 50% 46%,rgba(0,0,0,0) 50%,rgba(0,0,0,.6) 100%)}
.cap{position:absolute;left:40px;right:40px;top:49%;transform:translateY(-50%);text-align:center;line-height:1.08;color:#fff;font-family:H;font-size:60px;word-spacing:-2px}
.w{display:inline;white-space:nowrap}
.b{font-family:H;font-weight:700;font-size:60px;letter-spacing:-.045em}
.s{font-family:S;font-style:italic;font-size:68px;letter-spacing:-.01em}
.w{text-shadow:0 2px 22px rgba(0,0,0,.55)}
.a{color:#3D9BFF;text-shadow:0 0 32px rgba(61,155,255,.55),0 2px 18px rgba(0,0,0,.5)}
.grain{position:absolute;inset:0;opacity:.06;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")}
</style></head><body>${media}${grade}${html}<div class="grain"></div>${words ? `<div class="cap">${words}</div>` : ''}</body></html>`;
  const htmlPath = path.join(outDir, `${id}.html`);
  fs.writeFileSync(htmlPath, page);
  const png = path.resolve(outDir, `${id}.png`);
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
    '--force-device-scale-factor=1', '--window-size=1080,1920', '--virtual-time-budget=6000', `--screenshot=${png}`, url(path.resolve(htmlPath))],
    { stdio: 'ignore' });
  console.log(png);
}
