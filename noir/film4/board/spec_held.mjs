// Board specs for HELD material + built candidates (0:00-0:23). Writes frames_held.json for mkframes.mjs.
import fs from 'node:fs';
const H = 'C:/Users/Asus/docu-reel/noir/film4/held/';
const LOGO = 'file:///C:/Users/Asus/Downloads/edo%20growth/reels/anthropic-ipo/04-visuals/logos/anthropic/wordmark.svg';
const CUT = 'file:///C:/Users/Asus/Downloads/edo%20growth/reels/anthropic-ipo/04-visuals/cutouts/';

/* THE METER: a built rolling-digit register. digits: string like "900,900,000,000"; roll: map drumIndex -> 0..1 (mid-roll). */
function meter(digits, { top = 380, roll = {}, chip = '' } = {}) {
  let i = 0, cells = '';
  for (const ch of digits) {
    if (ch === ',') { cells += '<div class="sep">,</div>'; continue; }
    const r = roll[i] || 0, d = +ch, prev = (d + 9) % 10, next = (d + 1) % 10;
    const blur = r > 0 ? `filter:blur(${(2 + 4 * Math.sin(Math.PI * r)).toFixed(1)}px)` : '';
    cells += `<div class="d"><div class="col" style="transform:translateY(${-200 - r * 200}px);${blur}"><b>${prev}</b><b>${d}</b><b>${next}</b></div><div class="shade"></div></div>`;
    i++;
  }
  return `<style>
.mt{position:absolute;left:40px;right:40px;top:${top}px;height:300px;border-radius:30px;background:linear-gradient(#171a21,#0b0d12);
 box-shadow:0 0 0 2px rgba(255,255,255,.07),inset 0 2px 0 rgba(255,255,255,.09),0 50px 140px rgba(0,0,0,.85),0 0 120px rgba(46,134,255,.22)}
.win{position:absolute;left:26px;right:26px;top:40px;height:220px;border-radius:14px;background:#000;display:flex;justify-content:center;align-items:center;gap:4px;overflow:hidden;
 box-shadow:inset 0 0 0 2px rgba(0,0,0,.9),inset 0 10px 30px rgba(0,0,0,.9)}
.d{position:relative;width:62px;height:200px;border-radius:6px;overflow:hidden;background:linear-gradient(#000 0%,#20242c 20%,#373c46 50%,#20242c 80%,#000 100%)}
.col{position:absolute;left:0;right:0;top:0}
.col b{display:block;height:200px;line-height:200px;text-align:center;font-family:H;font-weight:700;font-size:132px;letter-spacing:-.04em;color:#F4F6FA}
.shade{position:absolute;inset:0;background:linear-gradient(rgba(0,0,0,.85) 0%,rgba(0,0,0,0) 28%,rgba(0,0,0,0) 72%,rgba(0,0,0,.85) 100%)}
.sep{width:16px;font-family:H;font-size:90px;color:#3D9BFF;align-self:flex-end;margin-bottom:34px;text-shadow:0 0 18px rgba(61,155,255,.8)}
.idx{position:absolute;top:150px;width:22px;height:4px;background:#3D9BFF;box-shadow:0 0 14px #3D9BFF}
.glass{position:absolute;inset:0;border-radius:30px;background:linear-gradient(168deg,rgba(255,255,255,.10) 0%,rgba(255,255,255,0) 38%);pointer-events:none}
.chip{position:absolute;left:0;right:0;top:${top + 322}px;text-align:center;font-family:S;font-style:italic;font-size:38px;color:rgba(255,255,255,.72)}
</style><div class="mt"><div class="win">${cells}</div><div class="idx" style="left:6px"></div><div class="idx" style="right:6px"></div><div class="glass"></div></div>${chip ? `<div class="chip">${chip}</div>` : ''}`;
}

const mark = `<div style="position:absolute;inset:0;background:radial-gradient(ellipse 65% 40% at 50% 33%,rgba(46,134,255,.22) 0%,rgba(0,0,0,0) 70%),#06070B"></div>
<img src="${LOGO}" style="position:absolute;left:50%;top:33%;width:760px;transform:translate(-50%,-50%)">
<div style="position:absolute;left:50%;top:38%;width:684px;height:4px;transform:translateX(-50%);border-radius:2px;background:#2E86FF;box-shadow:0 0 22px rgba(46,134,255,.7)"></div>`;

const founderWin = `<div style="position:absolute;inset:0;background:radial-gradient(ellipse 70% 45% at 50% 30%,rgba(46,134,255,.20),rgba(0,0,0,0) 70%),#06070B"></div>
<div style="position:absolute;left:150px;top:150px;width:780px;height:640px;overflow:hidden;background:#2E86FF;box-shadow:0 0 0 3px #2E86FF,0 0 80px rgba(46,134,255,.45)">
 <img src="${CUT}cof_dario.png" style="position:absolute;left:90px;top:-40px;width:600px;filter:grayscale(1) contrast(1.45) brightness(1.08);mix-blend-mode:multiply">
 <div style="position:absolute;inset:0;background:rgb(6,12,34);mix-blend-mode:lighten"></div>
 <div style="position:absolute;inset:0;background-image:radial-gradient(rgba(3,8,24,.55) 2.2px,rgba(0,0,0,0) 3px);background-size:10px 10px"></div></div>`;

/* founder device 6 (design digest): dim all but one. Anthropic's own co-founders film, Jared Kaplan (left) and Dario (right);
   the frame sits as a full-width panel, everything but Dario dims, a soft Azure light behind him. */
const HELD = 'file:///C:/Users/Asus/docu-reel/noir/film4/held/';
const dimOne = `<div style="position:absolute;inset:0;background:#06070B"></div>
<div style="position:absolute;left:0;top:150px;width:1080px;height:608px;overflow:hidden">
 <img src="${HELD}cof_89.5.png" style="position:absolute;inset:0;width:1080px;height:608px;filter:brightness(.84) contrast(1.1) saturate(.6)">
 <div style="position:absolute;inset:0;background:radial-gradient(ellipse 30% 55% at 76% 40%,rgba(0,0,0,0) 0%,rgba(0,0,0,0) 45%,rgba(4,6,12,.78) 100%)"></div>
 <div style="position:absolute;inset:0;background:radial-gradient(ellipse 22% 40% at 78% 34%,rgba(61,155,255,.22),rgba(0,0,0,0) 70%);mix-blend-mode:screen"></div>
 <div style="position:absolute;inset:0;background:rgba(8,16,34,.30);mix-blend-mode:multiply"></div></div>`;
/* founder device 5: specimen cut-out (4K Dwarkesh frame, mic cropped out of frame), ink field, Azure light behind */
const CUT4K = 'file:///C:/Users/Asus/Downloads/edo%20growth/reels/anthropic-ipo/04-visuals/cutouts/dwark_30_cut.png';
const specimen = `<div style="position:absolute;inset:0;background:radial-gradient(ellipse 55% 32% at 50% 24%,rgba(46,134,255,.30),rgba(46,134,255,.05) 55%,rgba(0,0,0,0) 75%),#06070B"></div>
<img src="${CUT4K}" style="position:absolute;left:-120px;top:221px;width:2116px;filter:brightness(.9) contrast(1.08) saturate(.7)">`;

const C = (...w) => w.map(x => typeof x === 'string' ? { t: x, b: true } : x);
const specs = [
  // 0:00-0:05 the hook: the meter (built) over the licensed pylon plate, or on ink
  { id: 'L1_meter_plate', src: H + 'pylon_6s.png', x: 50, y: 30, dim: 0.55, html: meter('900,900,000,000', { roll: { 11: 0.18 }, chip: 'committed spend, Form S-1/A, 17 Nov 2026' }),
    caption: [{ t: 'signed up for' }, { t: '900 billion', b: true, a: true }, { t: 'dollars', b: true }] },
  { id: 'L1_meter_ink', src: '', raw: true, html: '<div style="position:absolute;inset:0;background:radial-gradient(ellipse 80% 40% at 50% 28%,rgba(46,134,255,.16),rgba(0,0,0,0) 70%),#06070B"></div>' + meter('4,585,000,000', { roll: { 9: 0.15 }, chip: '2025 revenue, Form S-1/A' }),
    caption: [{ t: 'A company that made' }, { t: '4.6 billion', b: true, a: true }] },
  // 0:05 the name
  { id: 'L2_wordmark', src: '', raw: true, html: mark, caption: [{ t: 'That company is' }, { t: 'Anthropic.', b: true, a: true }] },
  // 0:10 the question: world plate
  { id: 'L3_pylon_drone', src: H + 'pylon_10s.png', x: 50, y: 40, dim: 0.8, caption: [{ t: 'Why it bought that' }, { t: 'power', b: true, a: true }] },
  // 0:15 Meet Dario: clean first
  { id: 'L4_cofounders', src: H + 'cof_91.png', x: 66, y: 40, zoom: 1.0, caption: [{ t: 'Meet' }, { t: 'Dario Amodei.', b: true, a: true }] },
  { id: 'L4_dwarkesh', src: H + 'dwark_30.png', x: 40, y: 40, caption: [{ t: 'Meet' }, { t: 'Dario Amodei.', b: true, a: true }] },
  { id: 'L4_dim_all_but_one', src: '', raw: true, html: dimOne, caption: [{ t: 'Meet' }, { t: 'Dario Amodei.', b: true, a: true }] },
  { id: 'L4_specimen_cutout', src: '', raw: true, html: specimen, caption: [{ t: 'Meet' }, { t: 'Dario Amodei.', b: true, a: true }] },
];
fs.writeFileSync(new URL('./frames_held.json', import.meta.url), JSON.stringify(specs, null, 1));
console.log(specs.length, 'specs');
