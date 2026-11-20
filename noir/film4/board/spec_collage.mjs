// Vox-style collage stills in Azure Noir: white paper prints, torn edges, clear tape, Azure marker, on an ink desk.
// Real material only (filing sentence verbatim, CC photos, official logos, Amazon's own Rainier photo).
import fs from 'node:fs';
const F = p => 'file:///' + p.replace(/\\/g, '/').replace(/ /g, '%20');
const N = 'C:/Users/Asus/docu-reel/noir/film4/cands/';
const A = 'C:/Users/Asus/docu-reel/styleframes/assets/';
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const torn = (n = 26, amp = 1.4) => { // jagged polygon in % for a torn paper edge (top and bottom torn, sides straight)
  const top = [], bot = [];
  for (let i = 0; i <= n; i++) { const x = (i / n) * 100; top.push(`${x.toFixed(1)}% ${(rnd() * amp).toFixed(2)}%`); bot.unshift(`${x.toFixed(1)}% ${(100 - rnd() * amp).toFixed(2)}%`); }
  return `polygon(${top.join(',')},${bot.join(',')})`;
};
const desk = `<div style="position:absolute;inset:0;background:radial-gradient(ellipse 90% 60% at 50% 35%,#141821 0%,#0A0C11 55%,#06070B 100%)"></div>
<div style="position:absolute;inset:0;opacity:.5;background-image:url(&quot;data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'><filter id='p'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(%23p)' opacity='.25'/></svg>&quot;)"></div>`;
const tape = (x, y, w, rot) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:46px;transform:rotate(${rot}deg);background:linear-gradient(180deg,rgba(235,240,248,.42),rgba(220,228,240,.30));box-shadow:0 1px 0 rgba(255,255,255,.25) inset;clip-path:polygon(2% 0,98% 4%,100% 50%,97% 100%,1% 96%,0 45%);mix-blend-mode:screen"></div>`;
const paper = (x, y, w, h, rot, inner, clip = torn()) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform:rotate(${rot}deg);filter:drop-shadow(0 18px 26px rgba(0,0,0,.65))"><div style="position:absolute;inset:0;background:#F3F5F8;clip-path:${clip}">${inner}</div></div>`;
const photo = (x, y, w, h, rot, src, pos = '50% 50%', b = 18) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform:rotate(${rot}deg);background:#F3F5F8;padding:${b}px ${b}px ${b * 3}px;box-shadow:0 22px 40px rgba(0,0,0,.7)"><img src="${F(src)}" style="width:100%;height:100%;object-fit:cover;object-position:${pos};filter:contrast(1.08) saturate(.75)"></div>`;
const marker = (svg) => `<svg style="position:absolute;inset:0;width:1080px;height:1920px;overflow:visible" viewBox="0 0 1080 1920"><g fill="none" stroke="#3D9BFF" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 0 10px rgba(61,155,255,.55))">${svg}</g></svg>`;
const serif = 'font-family:S;font-style:italic;', bold = 'font-family:H;font-weight:700;letter-spacing:-.04em;';

const s1 = desk +
  paper(70, 330, 940, 400, -2.2, `<div style="padding:52px 56px;${'font-family:Georgia,serif'};font-size:44px;line-height:1.32;color:#1B1F27">…aggregate committed spend of approximately <span style="background:rgba(61,155,255,.42);text-decoration:underline;text-decoration-color:#2E86FF;text-decoration-thickness:7px;text-underline-offset:8px">$900.9 billion</span>, substantially all of which is related to compute and infrastructure…</div><div style="position:absolute;left:56px;bottom:30px;${serif}font-size:28px;color:#5B6372">Anthropic, PBC · Form S-1/A · Nov 2026</div>`) +
  tape(110, 300, 210, -8) + tape(760, 610, 220, 6) +
  `<div style="position:absolute;left:0;right:0;top:1190px;text-align:center;${bold}font-size:200px;color:#fff;text-shadow:0 10px 50px rgba(0,0,0,.6)">$900.9B</div>`;

const s2 = desk + photo(150, 170, 780, 860, 2.5, N + 'N3/N3a_dario_techcrunch_disrupt_2023_02.jpg', '50% 22%') +
  tape(420, 140, 240, -4) +
  paper(560, 1120, 430, 150, -3, `<div style="padding:34px 30px;${serif}font-size:54px;color:#1B1F27">Dario Amodei</div>`, 'polygon(0 4%,100% 0,98% 100%,1% 96%)') +
  marker(`<path d="M 600 1262 C 700 1272, 860 1262, 960 1250"/>`) +
  `<div style="position:absolute;left:80px;top:1700px;${serif}font-size:26px;color:rgba(255,255,255,.45)">Photo: TechCrunch, CC BY 2.0</div>`;

const chip = (x, y, rot, logo, w, fig) => paper(x, y, 400, 300, rot, `<img src="${F(A + logo)}" style="position:absolute;left:50%;top:38%;width:${w}px;transform:translate(-50%,-50%)"><div style="position:absolute;left:0;right:0;bottom:34px;text-align:center;${bold}font-size:78px;color:#111">${fig}</div>`, 'polygon(0 2%,100% 0,99% 98%,1% 100%)');
const s3 = desk + chip(80, 1110, -4, 'Amazon_logo.svg', 230, '$110B') + chip(560, 1080, 3, 'Google_2015_logo.svg', 240, '$121B') + chip(320, 1450, -1.5, 'Microsoft_logo_(2012).svg', 270, '$47B') +
  tape(190, 1090, 180, 10) + tape(680, 1060, 180, -8) + tape(430, 1430, 180, 4) +
  photo(260, 150, 560, 640, -2, N + 'N3/N3a_dario_techcrunch_disrupt_2023_02.jpg', '50% 22%', 14) +
  marker(`<path d="M 40 1080 C 20 1300, 40 1700, 120 1800"/><path d="M 1040 1060 C 1060 1300, 1040 1700, 960 1800"/>`);

const s4 = desk + photo(60, 260, 960, 760, -1.5, N + 'N1/N1c_aboutamazon_projectrainier-exterior.png', '40% 50%', 16) +
  marker(`<path d="M 150 640 L 520 560 L 930 610"/><path d="M 150 640 L 520 720 L 930 660"/><circle cx="520" cy="640" r="12" fill="#3D9BFF"/>`) +
  `<div style="position:absolute;left:0;right:0;top:1180px;text-align:center;${bold}font-size:190px;color:#fff">10 GW</div>` +
  paper(250, 1460, 580, 130, 2, `<div style="padding:30px 34px;${serif}font-size:46px;color:#1B1F27">Project Rainier, Indiana</div>`, 'polygon(0 3%,100% 0,99% 100%,0 96%)') +
  `<div style="position:absolute;left:80px;top:1700px;${serif}font-size:26px;color:rgba(255,255,255,.45)">Photo: Amazon</div>`;

const cap = (pre, acc) => [{ t: pre }, { t: acc, b: true, a: true }];
const specs = [
  { id: 'C1_filing_collage', raw: true, src: '', html: s1, caption: cap('has signed up for', '$900 billion') },
  { id: 'C2_dario_print', raw: true, src: '', html: s2, caption: cap('Meet', 'Dario Amodei.') },
  { id: 'C3_clouds_ledger', raw: true, src: '', html: s3, caption: cap('He signed with', 'all three.') },
  { id: 'C4_rainier_gw', raw: true, src: '', html: s4, caption: cap('Ten gigawatts of', 'power') },
];
fs.writeFileSync(new URL('./frames_collage.json', import.meta.url), JSON.stringify(specs, null, 1));
console.log(specs.length);
