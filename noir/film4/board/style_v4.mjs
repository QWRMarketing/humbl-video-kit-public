// Film 4 · style frames v4: the AGI-Money template's designed frames, re-composed for 9:16 in HUMBL colours
// (cool paper #F3F4F6, ink #0B0D12, ONE accent Azure #2E86FF), with colour-graded footage like the @founded films.
// Every frame is a layered HTML file: each layer has an id (L_*) and a data-anim note = how it animates later.
// node style_v4.mjs  -> frames_v4/<id>.html + .png
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
const OUT = path.resolve('frames_v4'); fs.mkdirSync(OUT, { recursive: true });
const U = p => 'file:///' + p.replace(/\\/g, '/').replace(/ /g, '%20');
const A = 'C:/Users/Asus/docu-reel/noir/film4/blocks/assets/', B = 'C:/Users/Asus/docu-reel/noir/film4/blocks/b1v2/', SA = 'C:/Users/Asus/docu-reel/styleframes/assets/';
const LOGO = 'C:/Users/Asus/Downloads/edo growth/reels/anthropic-ipo/04-visuals/logos/anthropic/';
const FONTS = 'file:///C:/Users/Asus/docu-reel/styleframes/fonts/';
const css = `@font-face{font-family:H;src:url("${FONTS}texgyreheros-bold.otf");font-weight:700}
@font-face{font-family:S;src:url("${FONTS}InstrumentSerif-Italic.ttf");font-style:italic}
*{margin:0;box-sizing:border-box}html,body{width:1080px;height:1920px;overflow:hidden}
.paper{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 42%,#FBFCFD 0%,#F3F4F6 55%,#E6E9EE 100%)}
.ink{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 38%,#151A26 0%,#0A0C12 60%,#06070B 100%)}
.L{position:absolute}
.sans{font-family:H;font-weight:700;letter-spacing:-.035em;color:#0B0D12}
.serif{font-family:S;font-style:italic;font-weight:400;letter-spacing:-.01em;color:#0B0D12}
.az{color:#2E86FF}
.mono{font-family:Consolas,"Courier New",monospace;font-size:22px;letter-spacing:.08em;color:#5A6170;text-transform:uppercase}
.blk{display:inline-block;padding:.02em .14em;background:linear-gradient(90deg,rgba(182,188,198,.95),rgba(232,235,240,.25))}
.print{background:#fff;padding:14px 14px 18px;box-shadow:0 26px 50px rgba(10,20,40,.22),0 3px 8px rgba(10,20,40,.12)}
.print img{display:block;width:100%;height:100%;object-fit:cover}
.tile{background:#E9ECF1;box-shadow:inset 0 0 0 1px rgba(10,20,40,.06)}
.card{background:#fff;border-radius:18px;box-shadow:0 30px 60px rgba(10,20,40,.18),0 0 0 1px rgba(10,20,40,.06)}
.grain{position:absolute;inset:0;pointer-events:none;opacity:.06;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")}
.full{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.tag{font-family:Consolas,monospace;font-size:24px;letter-spacing:.08em;color:#fff;text-transform:uppercase}
.tag b{display:inline-block;background:#fff;color:#0B0D12;padding:4px 10px;margin-bottom:8px}`;
const L = (id, anim, style, inner, cls = '') => `<div id="${id}" class="L ${cls}" data-anim="${anim}" style="${style}">${inner}</div>`;
const page = (body, ground = 'paper') => `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body><div class="${ground}" id="L_bg" data-anim="static ground"></div>${body}<div class="grain"></div></body></html>`;
const grade = 'filter:brightness(.86) contrast(1.1) saturate(.62)';

const F = {};
// F1 · 0:00 "A company that took in $4.6 billion last year" · model: AGI 0:25 (framed print + serif + accent + mono + thumb)
const f1 = (g) => page(
  L('L_print', 'slides up 40px + settles rot -2.2°, 10 f', 'left:120px;top:190px;width:840px;height:520px;transform:rotate(-2.2deg)', `<img src="${U(B + 's2/tab_010.jpg')}" style="${grade}">`, 'print') +
  L('L_lead', 'words block-reveal one by one on their onsets', 'left:0;right:0;top:860px;text-align:center;font-size:54px', `<span class="sans blk">A company</span> <span class="sans blk">that</span> <span class="serif" style="font-size:64px">took in</span>`.replace(/#0B0D12/g, '')) +
  L('L_hero', 'counts 0 → 4.6 on "$4.6", serif, Azure', 'left:0;right:0;top:960px;text-align:center', `<span class="serif az" style="font-size:190px;line-height:1">$4.6 billion</span>`) +
  L('L_sub', 'fades up on "last year"', 'left:0;right:0;top:1180px;text-align:center', `<span class="serif" style="font-size:96px${g === 'ink' ? ';color:#fff' : ''}">last year</span>`) +
  L('L_label', 'types on, 6 f', 'left:0;right:0;top:1310px;text-align:center', `<span class="mono">2025 revenue · Form S-1/A · Nov 2026</span>`) +
  L('L_thumb', 'pops in from corner with arrow, 8 f', 'right:90px;top:1460px;width:300px;height:170px', `<img src="${U(A + 'rainier_ht.png')}" style="width:100%;height:100%;object-fit:cover;background:#fff;box-shadow:0 10px 30px rgba(0,0,0,.18)"><div class="mono" style="margin-top:10px;font-size:18px">↗ where it's going</div>`), g);
F.F1_paper = f1('paper'); F.F1_ink = f1('ink').replace('class="sans blk">A company', 'class="sans blk" style="color:#0B0D12">A company');

// F2 · 0:03 "has signed up for $900 billion of computing" · model: AGI 0:51 (footage + serif counter)
F.F2 = page(
  `<img id="L_footage" class="full" data-anim="push 1.08→1.16 over the shot" src="${U(A + 'rainier.png')}" style="object-position:38% 50%;${grade}">` +
  L('L_shade', 'static: local soft shadow behind the number only', 'left:0;right:0;top:760px;height:420px;background:radial-gradient(ellipse 60% 50% at 50% 50%,rgba(0,0,0,.55),rgba(0,0,0,0))', '') +
  L('L_count', 'counts up per frame to 900,900,000,000 by "computing"', 'left:0;right:0;top:880px;text-align:center', `<span class="serif" style="font-size:118px;color:#fff;white-space:nowrap">$900,900,000,000</span>`) +
  L('L_tag', 'types on', 'left:60px;top:150px', `<div class="tag"><b>Committed spend</b><br>Form S-1/A · compute & infrastructure</div>`) +
  L('L_src', 'static', 'left:60px;bottom:120px', `<span class="mono" style="color:rgba(255,255,255,.7);font-size:18px">Photo: Amazon · Project Rainier</span>`));

// F3 · 0:06 "Nobody could say why." · model: AGI 0:04 (one serif word in a grey block, halftone tiles in corners)
F.F3 = page(
  L('L_tileA', 'slides in from top-left, 8 f', 'left:0;top:120px;width:420px;height:236px', `<img src="${U(A + 'gdc_ht.png')}" style="width:100%;height:100%;object-fit:cover;background:#fff">`) +
  L('L_tileB', 'slides in from bottom-right, 8 f', 'right:0;bottom:200px;width:460px;height:258px', `<img src="${U(A + 'rainier_ht.png')}" style="width:100%;height:100%;object-fit:cover;background:#fff">`) +
  L('L_lead', 'block reveal per word', 'left:0;right:0;top:820px;text-align:center;font-size:52px', `<span class="sans blk">Nobody</span> <span class="sans blk">could say</span>`) +
  L('L_word', 'block wipes, word rises 12px, 6 f', 'left:0;right:0;top:900px;text-align:center', `<span class="serif blk" style="font-size:170px">why.</span>`));

// F4 · 0:07 "This week it priced at over a trillion dollars." · model: AGI 0:31 (GPT-7 over a collage grid)
const logoCard = `<div class="tile" style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:#fff"><img src="${U(LOGO + 'wordmark-dark.svg')}" style="width:78%"></div>`;
F.F4 = page(
  L('L_g1', 'grid tiles pop in 2 f apart', 'left:60px;top:200px;width:470px;height:300px', logoCard) +
  L('L_g2', '', 'left:550px;top:200px;width:470px;height:300px', `<img src="${U(A + 'table_ht.png')}" style="width:100%;height:100%;object-fit:cover;background:#fff">`) +
  L('L_g3', '', 'left:60px;top:520px;width:470px;height:300px', `<div style="width:100%;height:100%;overflow:hidden;background:#fff"><img src="${U('C:/Users/Asus/docu-reel/noir/film4/cands/N2/N2c_anthropic_prices_initial_public_offering.png')}" style="width:160%;margin:-8% 0 0 -12%"></div>`) +
  L('L_g4', '', 'left:550px;top:520px;width:470px;height:300px', `<img src="${U(A + 'rainier_ht.png')}" style="width:100%;height:100%;object-fit:cover;background:#fff">`) +
  L('L_hero', 'slams in with 3 Azure trail ghosts', 'left:0;right:0;top:560px;text-align:center', `<span class="sans az" style="font-size:300px;letter-spacing:-.06em;text-shadow:-30px 0 0 rgba(46,134,255,.25),-60px 0 0 rgba(46,134,255,.12)">$1T+</span>`) +
  L('L_lead', 'block reveal', 'left:0;right:0;top:930px;text-align:center;font-size:52px', `<span class="sans blk">This week</span> <span class="sans blk">it priced at</span> <span class="serif" style="font-size:62px">over a trillion</span>`) +
  L('L_label', 'types on', 'left:0;right:0;top:1060px;text-align:center', `<span class="mono">ANT · Nasdaq · priced $83 · 18 Nov 2026</span>`));

// F5 · 0:09.5 "Meet Dario Amodei." · model: AGI 0:13 (colour footage + mono name tag) and F5b the halftone cut-out
F.F5 = page(
  `<img id="L_footage" class="full" data-anim="real footage, slow push" src="${U(B + 's4/dar_012.jpg')}" style="${grade}">` +
  L('L_tag', 'types on, 6 f', 'left:60px;top:150px', `<div class="tag"><b>Dario Amodei</b><br>Co-founder & CEO · Anthropic</div>`) +
  L('L_words', 'words rise on onsets', 'left:0;right:0;top:900px;text-align:center;color:#fff;text-shadow:0 3px 26px rgba(0,0,0,.6)', `<span class="serif" style="font-size:84px;color:#fff">Meet</span> <span class="sans" style="font-size:76px;color:#fff">Dario Amodei.</span>`) +
  L('L_src', 'static', 'left:60px;bottom:120px', `<span class="mono" style="color:rgba(255,255,255,.7);font-size:18px">Anthropic · "Building Anthropic" film</span>`));
F.F5b = page(
  L('L_cut', 'halftone print develops: dots grow 0→1 over 10 f', 'left:-60px;top:160px;width:1200px;height:1364px;-webkit-mask-image:linear-gradient(#000 80%,transparent)', `<img src="${U(A + 'dario_ht3.png')}" style="width:100%">`) +
  L('L_tag', 'types on', 'left:60px;top:120px', `<div class="tag" style="color:#0B0D12"><b style="background:#0B0D12;color:#fff">Dario Amodei</b><br>Co-founder & CEO · Anthropic</div>`) +
  L('L_words', 'words rise on onsets', 'left:0;right:0;top:1500px;text-align:center', `<span class="serif" style="font-size:90px">Meet</span> <span class="sans" style="font-size:80px">Dario Amodei.</span>`) +
  L('L_mark', 'fades in', 'right:70px;bottom:170px;width:90px', `<img src="${U(SA + 'anthropic_mark.svg')}" style="width:100%;filter:invert(1)">`));

// F6 · 0:11 "He did not pick one cloud. He signed with all three." · model: AGI 0:37 (UI card)
const row = (name, logo, w) => `<div style="display:flex;align-items:center;gap:26px;padding:26px 34px;border-top:1px solid #E6E9EE"><div style="width:44px;height:44px;border-radius:10px;background:#2E86FF;display:flex;align-items:center;justify-content:center;color:#fff;font-family:H;font-size:30px">✓</div><img src="${U(SA + logo)}" style="height:${w}px"><span class="sans" style="font-size:34px;margin-left:auto;color:#0B0D12">${name}</span></div>`;
F.F6 = page(
  L('L_card', 'card rises 30px, 10 f; each row ticks Azure on "all three"', 'left:90px;right:90px;top:330px', `<div class="card" style="overflow:hidden"><div style="padding:30px 34px" class="mono">Choose a cloud provider</div>${row('AWS', 'Amazon_logo.svg', 52)}${row('Google Cloud', 'Google_2015_logo.svg', 52)}${row('Azure', 'Microsoft_logo_(2012).svg', 46)}</div>`) +
  L('L_lead', 'block reveal', 'left:0;right:0;top:1000px;text-align:center;font-size:52px', `<span class="sans blk">He did not pick</span> <span class="serif" style="font-size:64px">one cloud.</span>`) +
  L('L_hero', 'word rises on "all three"', 'left:0;right:0;top:1110px;text-align:center', `<span class="sans" style="font-size:64px">He signed with</span> <span class="serif az" style="font-size:120px">all three.</span>`) +
  L('L_cursor', 'cursor parks, clicks each box', 'left:820px;top:760px', `<svg width="54" height="70" viewBox="0 0 24 30"><path d="M2 2 L2 24 L8 18 L12 28 L16 26 L12 17 L20 17 Z" fill="#0B0D12" stroke="#fff" stroke-width="1.5"/></svg>`));

// F7 · 0:13 "$110B Amazon · $121B Google · $47B Microsoft" · model: AGI 0:49 (logo cards + serif figure)
const lcard = (top, logo, h, fig, note) => L('L_' + logo.slice(0, 6), 'card pops in on its spoken name; figure counts up', `left:90px;right:90px;top:${top}px;height:300px`, `<div class="tile" style="width:100%;height:100%;display:flex;align-items:center;padding:0 50px;gap:40px;background:#fff;box-shadow:0 20px 40px rgba(10,20,40,.12)"><div style="width:300px;display:flex;justify-content:center"><img src="${U(SA + logo)}" style="height:${h}px"></div><div><div class="serif az" style="font-size:130px;line-height:1">${fig}</div><div class="mono" style="font-size:19px;margin-top:8px">${note}</div></div></div>`);
F.F7 = page(lcard(260, 'Amazon_logo.svg', 80, '$110B', 'at least · May 2026–Apr 2036') + lcard(600, 'Google_2015_logo.svg', 76, '$121B', 'about · Apr 2026–Jul 2033') + lcard(940, 'Microsoft_logo_(2012).svg', 66, '$47B', 'at least · Nov 2026–Jun 2033') +
  L('L_src', 'static', 'left:0;right:0;top:1290px;text-align:center', `<span class="mono">Source: Anthropic Form S-1/A · 10 Nov 2026</span>`));

// F8 · 0:17 "Ten gigawatts of power, held into the 2030s, by a five year old company." · model: AGI 0:43 (chart card)
F.F8 = page(
  L('L_card', 'card rises; bars grow on "ten gigawatts"', 'left:80px;right:80px;top:300px', `<div class="card" style="padding:40px 44px"><div class="mono">Compute capacity in two deals</div>
   <div style="display:flex;align-items:center;gap:20px;margin-top:36px"><span class="sans" style="width:250px;font-size:30px">Amazon</span><div style="height:56px;width:300px;background:#0B0D12"></div><span class="mono" style="font-size:22px">up to 5 GW</span></div>
   <div style="display:flex;align-items:center;gap:20px;margin-top:22px"><span class="sans" style="width:250px;font-size:30px">Google + Broadcom</span><div style="height:56px;width:300px;background:#0B0D12"></div><span class="mono" style="font-size:22px">up to 5 GW</span></div>
   <div style="display:flex;align-items:center;gap:20px;margin-top:22px"><span class="sans az" style="width:250px;font-size:30px">Together</span><div style="height:56px;width:600px;background:#2E86FF"></div></div>
   <div class="mono" style="margin-top:30px;font-size:18px">Source: Anthropic, 28 May 2026</div></div>`) +
  L('L_hero', 'counts 0 → 10 on "ten"', 'left:0;right:0;top:860px;text-align:center', `<span class="serif az" style="font-size:200px;line-height:1">10 GW</span>`) +
  L('L_stamp1', 'stamps in on "2030s", rot -4°', 'left:150px;top:1160px;transform:rotate(-4deg)', `<span class="mono" style="font-size:28px;color:#0B0D12;border:3px solid #0B0D12;padding:10px 18px">Held into the 2030s</span>`) +
  L('L_stamp2', 'stamps in on "five year old"', 'left:520px;top:1260px;transform:rotate(3deg)', `<span class="mono" style="font-size:28px;color:#2E86FF;border:3px solid #2E86FF;padding:10px 18px">Founded Jan 2021</span>`));

for (const [id, html] of Object.entries(F)) {
  const h = path.join(OUT, id + '.html'); fs.writeFileSync(h, html);
  execFileSync('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', '--force-device-scale-factor=1', '--window-size=1080,1920', '--virtual-time-budget=6000', `--screenshot=${path.join(OUT, id + '.png')}`, U(h)], { stdio: 'ignore' });
  console.log(id);
}
