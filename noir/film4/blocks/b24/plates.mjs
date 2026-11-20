// Queue-style cohesion: every card scene sits on a REAL footage plate (blurred, darkened, slowly drifting) instead of a paper
// page, so the motion lives inside the @founded footage world and the white captions read everywhere.
// index_v3.html -> index_v4.html ; m56/index_v2.html -> m56/index_v3.html
import fs from 'node:fs';
const CSS = `.plate { position: absolute; inset: -70px; background-size: cover; background-position: center; filter: blur(10px) brightness(.34) saturate(.85) contrast(1.1); }
.pshade { position: absolute; inset: 0; background: radial-gradient(ellipse 70% 55% at 50% 50%, rgba(255,210,170,.10) 0%, rgba(0,0,0,0) 60%), radial-gradient(ellipse 85% 75% at 50% 50%, rgba(0,0,0,0) 45%, rgba(0,0,0,.7) 100%); }`;
function apply(file, out, plates, frames) {
  let h = fs.readFileSync(file, 'utf8');
  h = h.replace('</style>', CSS + '\n</style>');
  let n = 0;
  h = h.replace(/<div class="paper"><\/div>/g, () => {
    const p = plates[n]; const id = 'pl' + n; n++;
    return `<div class="plate" id="${id}" style="background-image:url(./plates/${p})"></div><div class="pshade"></div>`;
  });
  // slow drift on every plate: 1.08 -> 1.14 across its scene (one living thing; human-made: different direction per plate)
  const drift = plates.map((_, i) => `M.kf('#pl${i}', 'scale', [[${frames[i][0]}, ${i % 2 ? 1.14 : 1.08}], [${frames[i][1]}, ${i % 2 ? 1.08 : 1.14}, 'cruise']]);`).join('\n');
  h = h.replace('window.__ready = Motion.loaded();', drift + '\nwindow.__ready = Motion.loaded();');
  fs.writeFileSync(out, h);
  console.log(out, 'plates', n);
}
const nv = fs.existsSync('plates/nvidia.jpg') ? 'nvidia.jpg' : 'aisle.jpg';
// b24 scenes s1..s9 have .paper (s10 is ink): s1 table print, s2 $900.9B, s3 (unused), s4 $1T+, s5 Dario, s6 picker, s7 logo cards, s8 GW, s9 meters
apply('index_v3.html', 'index_v4.html',
  ['rainier.png', 'rainier.png', 'aisle.jpg', 'table.jpg', 'dario.jpg', 'aisle.jpg', 'aisle.jpg', 'rainier.png', 'aisle.jpg'],
  [[0, 72], [72, 150], [150, 187], [187, 250], [250, 284], [284, 358], [358, 491], [491, 613], [613, 671]]);
fs.mkdirSync('../m56/plates', { recursive: true });
for (const f of ['team.jpg', nv]) if (fs.existsSync('plates/' + f)) fs.copyFileSync('plates/' + f, '../m56/plates/' + f);
process.chdir('../m56');
apply('index_v2.html', 'index_v3.html', ['team.jpg', nv], [[0, 88], [88, 188]]);
