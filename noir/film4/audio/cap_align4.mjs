// DP alignment of script words to ASR words; unmatched script words get interpolated times.
import fs from 'node:fs';
const W = JSON.parse(fs.readFileSync('words_paced.json', 'utf8'));
const src = fs.readFileSync('cap_words.mjs', 'utf8').match(/const script = `([\s\S]*?)`/)[1].split(/\s+/);
const n = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const sim = (a, b) => { a = n(a); b = n(b); if (!a || !b) return 0; if (a === b) return 2; if (a.length > 2 && b.length > 2 && (a.startsWith(b.slice(0, 3)) || b.startsWith(a.slice(0, 3)))) return 1; if ((a.startsWith(b) || b.startsWith(a)) && Math.min(a.length, b.length) >= 2) return 1; return -1; };
const S = src.length, A = W.length, D = Array.from({ length: S + 1 }, () => new Float64Array(A + 1)), P = Array.from({ length: S + 1 }, () => new Int8Array(A + 1));
for (let i = 1; i <= S; i++) { D[i][0] = -i; P[i][0] = 1; } for (let j = 1; j <= A; j++) { D[0][j] = -j; P[0][j] = 2; }
for (let i = 1; i <= S; i++) for (let j = 1; j <= A; j++) {
  const m = D[i - 1][j - 1] + sim(src[i - 1], W[j - 1].w), u = D[i - 1][j] - 1, l = D[i][j - 1] - 1;
  if (m >= u && m >= l) { D[i][j] = m; P[i][j] = 0; } else if (u >= l) { D[i][j] = u; P[i][j] = 1; } else { D[i][j] = l; P[i][j] = 2; }
}
const at = new Array(S).fill(null); let i = S, j = A;
while (i > 0 && j > 0) { if (P[i][j] === 0) { if (sim(src[i - 1], W[j - 1].w) > 0) at[i - 1] = W[j - 1]; i--; j--; } else if (P[i][j] === 1) i--; else j--; }
const out = src.map((t, k) => ({ t, at: at[k]?.s ?? null, end: at[k]?.e ?? null }));
for (let k = 0; k < S; k++) if (out[k].at == null) { const p = out.slice(0, k).reverse().find(o => o.at != null), q = out.slice(k + 1).find(o => o.at != null); out[k].at = p ? (q ? (p.end + q.at) / 2 : p.end) : 0; out[k].end = out[k].at + 0.15; out[k].interp = true; }
fs.writeFileSync('captions_v4.json', JSON.stringify(out));
console.log('interp:', out.filter(o => o.interp).map(o => o.t).join(' '));
console.log(out.filter(o => /Meet|trillion|Then|Here|Anthropic|cloud|Nobody|blackout|burning/.test(o.t)).map(o => o.t + '@' + o.at.toFixed(2)).join('  '));
