// Stock board page: one row per span, each candidate as its ship frame (9:16) with true caption, source, licence,
// the judge's score and verdict. Renders board.html -> board.png (tall) with headless Chrome.
// Usage: node mkboard.mjs board.json out.png
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const [dataPath, outPng] = process.argv.slice(2);
const B = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
const url = p => 'file:///' + path.resolve(p).replace(/\\/g, '/');
const FONTS = 'file:///C:/Users/Asus/docu-reel/styleframes/fonts/';
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
const W = 1800, FW = 300, FH = 533;

const rows = B.rows.map(r => {
  const cands = r.cands.map(c => {
    const v = (c.verdict || '').toUpperCase();
    const vcls = v.startsWith('KEEP') ? 'keep' : v.startsWith('CUT') ? 'cut' : 'ask';
    return `<div class="c ${vcls}">
      <div class="img">${c.frame ? `<img src="${url(c.frame)}">` : '<div class="none">not downloaded<br>thumbnail only</div>'}${c.tag ? `<span class="tag">${esc(c.tag)}</span>` : ''}</div>
      <div class="meta"><div class="id">${esc(c.id)} <span class="kind">${esc(c.kind)}</span></div>
      <div class="cap">“${esc(c.caption)}”</div>
      <div class="src">${esc(c.source)} · ${esc(c.licence)}</div>
      ${c.score != null ? `<div class="score">${c.score}/16 <b>${esc(v)}</b> ${esc(c.why || '')}</div>` : `<div class="score"><b>${esc(v)}</b> ${esc(c.why || '')}</div>`}</div></div>`;
  }).join('');
  return `<section><div class="head"><span class="t">${esc(r.t)}</span><span class="line">${esc(r.line)}</span></div>
    <div class="believe"><b>Must believe:</b> ${esc(r.believe)}${r.judge ? `<br><b>Judge's reading:</b> ${esc(r.judge)}` : ''}</div>
    <div class="cands">${cands}</div></section>`;
}).join('');

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:H;src:url("${FONTS}texgyreheros-bold.otf");font-weight:700}
@font-face{font-family:S;src:url("${FONTS}InstrumentSerif-Italic.ttf");font-style:italic}
*{margin:0;box-sizing:border-box}
body{width:${W}px;background:#06070B;color:#E9EDF4;font-family:Segoe UI,Arial,sans-serif;padding:50px 50px 30px}
h1{font-family:H;font-size:58px;letter-spacing:-.04em}h1 i{font-family:S;font-weight:400;color:#3D9BFF;letter-spacing:0}
.sub{font-size:22px;color:#9AA1B0;margin:12px 0 30px;line-height:1.45;max-width:1600px}
section{border-top:1px solid #1C2130;padding:26px 0 30px}
.head{display:flex;gap:22px;align-items:baseline}.t{font-family:H;font-size:30px;color:#3D9BFF}.line{font-family:S;font-style:italic;font-size:38px}
.believe{font-size:19px;color:#AEB6C6;margin:8px 0 16px;line-height:1.4}.believe b{color:#E9EDF4}
.cands{display:flex;gap:22px;flex-wrap:wrap}
.c{width:${FW + 120}px;display:flex;gap:12px}
.img{position:relative;width:${FW / 1.5}px;height:${FH / 1.5}px;flex:none;border-radius:8px;overflow:hidden;background:#11141B;box-shadow:0 0 0 2px #1C2130}
.img img{width:100%;height:100%;object-fit:cover}.none{color:#6B7385;font-size:15px;text-align:center;padding-top:150px}
.keep .img{box-shadow:0 0 0 3px #3D9BFF}.cut .img{opacity:.45}
.tag{position:absolute;left:6px;top:6px;background:rgba(6,7,11,.8);color:#fff;font-size:12px;padding:3px 7px;border-radius:5px}
.meta{font-size:15px;line-height:1.35;color:#AEB6C6}.id{font-family:H;font-size:18px;color:#fff}.kind{font-family:S;font-style:italic;font-weight:400;color:#3D9BFF;font-size:19px}
.cap{color:#E9EDF4;margin:4px 0}.src{font-size:13px;color:#7D8597}.score{margin-top:6px;font-size:14px}.score b{color:#fff}
.keep .score b{color:#3D9BFF}
.music{border-top:1px solid #1C2130;padding:24px 0;font-size:20px;line-height:1.6}
</style></head><body><h1>${esc(B.title)} <i>${esc(B.subtitle || '')}</i></h1><div class="sub">${esc(B.intro)}</div>${rows}
${B.music ? `<div class="music"><b>Music beds (listen, pick one):</b><br>${B.music.map(m => esc(m)).join('<br>')}</div>` : ''}</body></html>`;
const htmlPath = path.resolve(path.dirname(outPng), 'board.html');
fs.writeFileSync(htmlPath, html);
const H = 400 + B.rows.length * 520 + (B.music ? 200 : 0);
execFileSync('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
  '--force-device-scale-factor=1', `--window-size=${W},${H}`, '--virtual-time-budget=8000', `--screenshot=${path.resolve(outPng)}`, url(htmlPath)], { stdio: 'ignore' });
console.log(outPng, W, H);
