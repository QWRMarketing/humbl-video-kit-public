/* HUMBL motion templates: shared helpers on top of the motionmaxxing runtime (Motion.film). Frames at 24 fps.
   House motion rules these helpers bake in (GUARDRAILS section 2): fast start with a long settle, no bounce, uneven staggers,
   things enter from a direction that makes sense, one thing drifts at a time, everything is a pure function of the frame. */
const Kit = {
  /* start a film: Kit.film(frames) -> M */
  film(frames, opts = {}) {
    const M = Motion.film({ fps: 24, duration: frames / 24, width: 1080, height: 1920, clock: 'smooth', ...opts });
    if (new URLSearchParams(location.search).get('guide')) document.querySelectorAll('.guide').forEach(g => g.style.display = 'block');
    return M;
  },
  /* the one living thing on a held frame: a slow push on the ground or the plate */
  drift(M, sel, frames, from = 1.04, to = 1.10) { M.kf(sel, 'scale', [[0, from], [frames, to, 'cruise']]); },
  /* a print or card lands: from slightly large and rotated, decelerating, then a 2 px settle. dir: 'below' | 'above' | 'left' | 'right' */
  land(M, sel, at, o = {}) {
    const d = { below: { y: 70 }, above: { y: -70 }, left: { x: -80 }, right: { x: 80 } }[o.dir || 'below'];
    const rot = o.rot == null ? -1.5 : o.rot;
    M.enter(sel, { at, frames: o.frames || 11, ease: 'softLand', from: { ...d, scale: o.scale || 1.06, rotation: rot + (o.spin == null ? 2.5 : o.spin), opacity: 0 },
      to: { rotation: rot }, smear: o.smear === false ? false : { axis: d.y != null ? 'y' : 'x', px: 22, frames: 3 } });
    const s = at + (o.frames || 11);
    M.kf(sel, 'y', [[s, 0], [s + 5, 2, 'glide'], [s + 14, 0, 'glide']]);
  },
  /* a cut-out rises onto its mark (feet stay planted: scale from the bottom) */
  rise(M, sel, at, o = {}) {
    M.enter(sel, { at, frames: o.frames || 12, ease: 'softLand', from: { y: o.y || 90, scale: .965, opacity: 0 }, smear: { axis: 'y', px: 26, frames: 3 } });
  },
  /* highlighter bar sweeps left to right over a region, then a hand-drawn ring draws around it */
  highlight(M, bar, at, frames = 7) { M.kf(bar, 'scaleX', [[0, 0], [at, 0], [at + frames, 1, 'whip']]); },
  draw(M, path, at, frames = 12) {
    const el = document.querySelector(path); const len = el.getTotalLength();
    el.style.strokeDasharray = len; el.style.strokeDashoffset = len;
    M.kf(path, 'strokeDashoffset', [[0, len], [at, len], [at + frames, 0, 'softLand']]);
  },
  /* static grain layer (deterministic: fixed seed) */
  grain() {
    return '<div class="grain"><svg xmlns="http://www.w3.org/2000/svg"><filter id="gn"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 1.1 -.2"/></filter><rect width="100%" height="100%" filter="url(#gn)"/></svg></div>';
  },
  /* PREVIEW captions, so a piece can be judged the way it will be seen. In a film the captions come from the edit (the caption
     kit), not from here. Fixed mid-frame; the whole phrase is laid out at once and each word fades in on its own frame.
     phrases: [{ from, to, box, words: [{ t: 'Steve', b: true, at: 4 }, ...] }]   b = bold key word; at = frame the word is heard */
  caps(M, phrases, o = {}) {
    const host = document.createElement('div'); host.className = 'caps' + (o.dark ? ' dark' : '');
    host.innerHTML = phrases.map((p, i) => `<div class="cap${p.box ? ' box' : ''}" id="cap${i}"><span class="ln">` +
      p.words.map((w, k) => `<span class="${w.b ? 'b' : 's'}" id="cap${i}w${k}">${w.t}</span>`).join(' ') + '</span></div>').join('');
    document.getElementById('main').appendChild(host);
    phrases.forEach((p, i) => {
      M.show('#cap' + i, p.from, p.to);
      p.words.forEach((w, k) => {
        const a = Math.max(1, w.at - 1);
        M.kf(`#cap${i}w${k}`, 'opacity', [[0, 0], [a, 0], [a + 5, 1, 'softLand']]);
        M.kf(`#cap${i}w${k}`, 'y', [[0, 7], [a, 7], [a + 5, 0, 'softLand']]);
      });
    });
  },
  guide() { return '<div class="guide"><i class="top"></i><i class="band"></i><i class="bot"></i></div>'; },
};
