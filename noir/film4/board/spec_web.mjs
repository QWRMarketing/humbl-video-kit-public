// Board specs for WEB candidates (sourcing agent, cands/N1-N7) + two more built ideas, as ship frames (0:00-0:23).
import fs from 'node:fs';
const N = 'C:/Users/Asus/docu-reel/noir/film4/cands/';
const H = 'C:/Users/Asus/docu-reel/noir/film4/held/';
const cap = (pre, acc, post) => [...(pre ? [{ t: pre }] : []), { t: acc, b: true, a: true }, ...(post ? [{ t: post, b: true }] : [])];
const lbl = (top, txt, size = 40, color = 'rgba(255,255,255,.78)') => `<div style="position:absolute;left:0;right:0;top:${top}px;text-align:center;font-family:S;font-style:italic;font-size:${size}px;color:${color}">${txt}</div>`;
// true-scale hook (judge's idea): $4.6B as a dot, $900B as a field 196x its area
const scale = `<div style="position:absolute;inset:0;background:#06070B"></div>
<div style="position:absolute;left:510px;top:520px;width:60px;height:60px;background:#fff;box-shadow:0 0 30px rgba(255,255,255,.5)"></div>${lbl(600, '$4.6B · 2025 revenue')}
<div style="position:absolute;left:120px;top:1090px;width:840px;height:840px;background:rgba(46,134,255,.18);box-shadow:inset 0 0 0 4px #2E86FF,0 0 80px rgba(46,134,255,.35)"></div>${lbl(1150, '$900.9B committed · Form S-1/A', 40, '#cfe3ff')}`;
const specs = [
  { id: 'R1_scale_dot', raw: true, src: '', html: scale, caption: cap('It has signed up for', '900 billion dollars') },
  { id: 'R1_real_register', src: N + 'N6/N6b_electricity_meter_closeup_register_3200.jpg', x: 52, y: 50, zoom: 1.0, caption: cap('Last year this company took in', '4.6 billion') },
  { id: 'R2_rainier_dusk', src: N + 'N1/N1c_aboutamazon_projectrainier-exterior.png', x: 40, y: 40, caption: cap('nine hundred billion dollars of', 'computing.') },
  { id: 'R2_rainier_video_thumb', src: N + 'N1/N1a_youtube_0TnHSRNqDqM_THUMBNAIL_thumbnail_is_not_the_shot.jpg', x: 50, y: 50, caption: cap('nine hundred billion dollars of', 'computing.') },
  { id: 'R3_pricing_release', src: N + 'N2/N2c_anthropic_prices_initial_public_offering.png', x: 50, y: 8, zoom: 1.5, dim: 1.15, caption: cap('It just priced its', 'IPO') },
  { id: 'R4_nasdaq_tower_2026', src: N + 'N2/N2d_nasdaq_tower_may_2026.jpg', x: 50, y: 40, caption: cap('at over a', 'trillion dollars.') },
  { id: 'R4_nasdaq_notice', src: N + 'N2/N2b_nasdaqtrader_DTN2026-28_anthropic_ipo_notice.png', x: 40, y: 12, zoom: 1.7, dim: 1.15, caption: cap('at over a', 'trillion dollars.') },
  { id: 'R5_meters_workshop', src: N + 'N6/N6a_poly_phase_watthour_meter_type_sd.jpg', x: 46, y: 45, caption: cap('Why it locked in that', 'power', 'so early') },
  { id: 'R5_substation_night', src: N + 'N7/N7b_substation_vaaksy_night_3840.jpg', x: 55, y: 55, caption: cap('Why it locked in that', 'power', 'so early') },
  { id: 'R6_dario_techcrunch', src: N + 'N3/N3a_dario_techcrunch_disrupt_2023_02.jpg', x: 50, y: 28, caption: cap('Meet', 'Dario Amodei.') },
  { id: 'R6_dario_no10', src: N + 'N3/N3c_dario_amodei_in_2023_ukpm.jpg', x: 50, y: 25, caption: cap('Meet', 'Dario Amodei.') },
  { id: 'R7_paper_page1', src: N + 'N4/N4a_kaplan2020_page1_300dpi.png', x: 50, y: 6, zoom: 1.9, dim: 1.15, caption: cap('He co-wrote the', 'paper') },
  { id: 'R7_paper_curve', src: N + 'N4/N4b_kaplan2020_figure1_panel_compute_800dpi.png', x: 50, y: 50, dim: 1.15, caption: cap('AI keeps getting better with', 'scale.') },
  { id: 'R8_pioneer_building', src: N + 'N5/N5a_pioneer_building_sf_2019_3_3840.jpg', x: 40, y: 45, caption: cap('Then he walked out of', 'OpenAI.') },
];
fs.writeFileSync(new URL('./frames_web.json', import.meta.url), JSON.stringify(specs, null, 1));
console.log(specs.length);
