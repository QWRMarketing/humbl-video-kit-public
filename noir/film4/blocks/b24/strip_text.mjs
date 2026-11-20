// Founded-cohesion pass on the approved motion (index_v2 -> index_v3): remove every text layer (grey-block words, labels,
// stamps, name tag, slate words) so ONE caption system carries all words; move cards out of the 44-54 % caption band.
// The motion itself (pops, counts, ticks, trails, drifts) is untouched.
import fs from 'node:fs';
let h = fs.readFileSync('index_v2.html', 'utf8');
// grey-block word lines: <div class="L c" ...> containing only .bw spans
h = h.replace(/[ \t]*<div class="L c"[^>]*>(?:<span class="bw[\s\S]*?<\/span><\/span>)+<\/div>\n?/g, '');
const dropDivs = ['s1_ly', 's2_comp', 's4_lab', 's5_tag', 's7_src', 's8_st1', 's8_st2', 's8_src'];
for (const id of dropDivs) {
  const re = new RegExp('[ \\t]*<div class="L[^"]*" id="' + id + '"[^\\n]*\\n');
  h = h.replace(re, '');
}
// line-level removals of text wrappers (S5 name line, S6 "He signed with all three", S10 slate words)
h = h.split('\n').filter(l => !/id="s5_meet"|id="s6_s"|id="s10_a"|id="s10_b"/.test(l)).join('\n');
// move cards / figures out of the caption band
const mv = [
  ['id="s1_card" style="left:190px;right:190px;top:930px', 'id="s1_card" style="left:190px;right:190px;top:1110px'],
  ['id="s2_big" style="left:70px;right:70px;top:560px', 'id="s2_big" style="left:70px;right:70px;top:1090px'],
  ['id="s7_a" style="left:90px;right:90px;top:260px;height:300px', 'id="s7_a" style="left:90px;right:90px;top:200px;height:280px'],
  ['id="s7_g" style="left:90px;right:90px;top:600px;height:300px', 'id="s7_g" style="left:90px;right:90px;top:510px;height:280px'],
  ['id="s7_m" style="left:90px;right:90px;top:940px;height:300px', 'id="s7_m" style="left:90px;right:90px;top:1090px;height:280px'],
  ['id="s8_tot" style="top:840px"', 'id="s8_tot" style="top:1090px"'],
];
for (const [a, b] of mv) { if (!h.includes(a)) console.log('MISS', a); h = h.replace(a, b); }
h = h.replace(/(id="s4_h2?1?" style="top:)560px/g, '$11080px');
// drop animation calls that target removed elements
h = h.replace(/bw\('#w\d+', F\(\d+\)\);\s*/g, '');
for (const id of [...dropDivs, 's5_meet', 's5_name', 's6_s', 's6_all', 's10_a', 's10_b']) {
  h = h.replace(new RegExp("(?:pop|M\\.enter)\\('#" + id + "'[^;]*;[ \\t]*", 'g'), '');
}
fs.writeFileSync('index_v3.html', h);
console.log('bw left:', (h.match(/class="bw/g) || []).length, '| refs to removed ids:', [...dropDivs, 's5_meet', 's5_name', 's6_s', 's6_all', 's10_a', 's10_b', '#w1'].filter(i => h.includes("'#" + i)).join(','));
