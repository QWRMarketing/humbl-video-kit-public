// Caption words = the SCRIPT's words (as written on screen), timed by the ASR onsets of vo_v3.wav.
import fs from 'node:fs';
const W = JSON.parse(fs.readFileSync('words_v3.json', 'utf8'));
const script = `A company that took in $4.6 billion last year has signed up for $900 billion of computing. Nobody could say why. This week it priced at over a trillion dollars. Meet Dario Amodei. He did not pick one cloud. He signed with all three. $110 billion with Amazon. $121 with Google. $47 with Microsoft. Ten gigawatts of power, held into the 2030s, by a five year old company. Nobody understood what it was all for. Then the reason arrived. Anthropic does not sell software. It sells thinking, metered by the token. A person asks one question and leaves. An agent runs for hours and bills the whole time. Revenue went from $41 million in 2023 to $17 billion last quarter. By one investor's count, 55 cents of every enterprise dollar spent on AI models goes to Anthropic. Serving all of it takes chips. He booked them early. Power stations are not bought during a blackout. This month the Nasdaq fell 5.5% in a day. The press called this listing the test for AI. Orders came in six times over. Here is the part they leave out. Nvidia, Google, Microsoft and four more agreed to buy $26 billion of the stock. The companies selling him the power are buying into the company burning it.`.split(/\s+/);
console.log('script words', script.length, 'asr words', W.length);
// align by normalised letters; ASR merges "$4 .6" etc, so walk both lists greedily
const norm = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const out = []; let j = 0;
for (let i = 0; i < script.length; i++) {
  const s = norm(script[i]);
  let k = j, best = -1;
  for (; k < Math.min(W.length, j + 4); k++) { const a = norm(W[k].w); if (a && (a === s || s.startsWith(a) || a.startsWith(s) || (s.length > 3 && a.slice(0, 3) === s.slice(0, 3)))) { best = k; break; } }
  if (best < 0) best = Math.min(j, W.length - 1);
  out.push({ t: script[i], at: W[best].s, end: W[best].e }); j = best + 1;
}
const bad = out.filter((o, i) => i && o.at < out[i - 1].at);
console.log('non-monotonic', bad.length);
fs.writeFileSync('captions_v3.json', JSON.stringify(out, null, 0));
console.log(out.slice(0, 40).map(o => o.t + '@' + o.at).join(' '));
