import React from 'react';
import {
  AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate,
  staticFile, useCurrentFrame, useVideoConfig,
} from 'remotion';
import {loadFont as loadInter} from '@remotion/google-fonts/InterTight';
import {loadFont as loadTinos} from '@remotion/google-fonts/Tinos';
import type {CollageItem, Line, LoopNode, Plan, Scene} from './types';

const {fontFamily: SANS} = loadInter('normal', {weights: ['500', '600'], subsets: ['latin']});
const {fontFamily: SERIF} = loadTinos('italic', {weights: ['400'], subsets: ['latin']});

// Measured from the originals (1440x2560), scaled to 1080x1920.
export const W = 1080;
export const H = 1920;
const PAPER = '#FCF9FD';
const INK = '#0B0B0C';
const CAPTION_SIZE = 54;
const TRACK = '-0.045em';
const WORD_RAMP = 0.2; // seconds a new word takes to go grey -> full
const WORD_FLOOR = 0.32; // opacity a word enters at

const isVideo = (s?: string) => !!s && /\.(mp4|mov|webm|m4v)$/i.test(s);
const src = (s: string) => (/^https?:/.test(s) ? s : staticFile(s));
const ease = Easing.bezier(0.16, 1, 0.3, 1);

const useT = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return f / fps;
};

// ---------- caption: full line laid out centred, words appear as spoken ----------

const LineCaption: React.FC<{line: Line; t: number; y: number; dark: boolean; hideAt: number; scrim?: boolean; size?: number}> = ({
  line, t, y, dark, hideAt, scrim, size,
}) => {
  if (t < line.start - 0.04 || t >= hideAt) return null;
  return (
    <div style={{
      position: 'absolute', left: 54, right: 54, top: y * H, transform: 'translateY(-50%)',
      display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: '0.24em',
      ...(scrim ? {background: 'rgba(0,0,0,0.5)', borderRadius: 20, padding: '16px 28px', left: 'auto', right: 'auto', width: 'fit-content', maxWidth: W - 108, marginLeft: 'auto', marginRight: 'auto', insetInline: 54} : {}),
      fontFamily: SANS, fontWeight: 500, fontSize: size ?? CAPTION_SIZE, letterSpacing: TRACK,
      ...(size ? {flexWrap: 'nowrap', whiteSpace: 'nowrap', maxWidth: 'none'} : {}), lineHeight: 1.12, color: dark ? INK : '#FFFFFF',
      textShadow: dark ? 'none' : '0 1px 3px rgba(0,0,0,0.35), 0 2px 18px rgba(0,0,0,0.45)',
    }}>
      {line.words.map((w, i) => {
        const o = t < w.s - 0.02 ? 0 : interpolate(t, [w.s - 0.02, w.s + WORD_RAMP], [WORD_FLOOR, 1], {
          extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
        });
        return <span key={i} style={{opacity: o}}>{w.w.trim()}</span>;
      })}
    </div>
  );
};

// big slam-in caption for punch lines: each word drops in from 1.7x with a blur, key words in red
const normW = (w: string) => w.toLowerCase().replace(/[^a-z0-9$%]/g, '');
const KineticCaption: React.FC<{line: Line; t: number; y: number; dark: boolean; hideAt: number; red?: string[]; scrim?: boolean}> = ({
  line, t, y, dark, hideAt, red,
}) => {
  if (t < line.start - 0.04 || t >= hideAt) return null;
  const reds = new Set((red ?? []).map(normW));
  return (
    <div style={{
      position: 'absolute', left: 64, right: 64, top: y * H, transform: 'translateY(-50%)',
      display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: '0.22em', rowGap: 4,
      fontFamily: SANS, fontWeight: 600, fontSize: 92, letterSpacing: '-0.055em', lineHeight: 1.02,
      color: dark ? INK : '#FFFFFF',
      textShadow: dark ? 'none' : '0 2px 6px rgba(0,0,0,0.45), 0 6px 40px rgba(0,0,0,0.55)',
    }}>
      {line.words.map((w, i) => {
        const lt = t - (w.s - 0.03);
        const sc = interpolate(lt, [0, 0.16], [1.7, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
        const o = interpolate(lt, [0, 0.05], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        const bl = interpolate(lt, [0, 0.12], [8, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        return (
          <span key={i} style={{display: 'inline-block', opacity: o, transform: `scale(${sc})`, filter: `blur(${bl}px)`,
            color: reds.has(normW(w.w)) ? RED : undefined}}>{w.w.trim()}</span>
        );
      })}
    </div>
  );
};

// ---------- brand ----------

const Badge: React.FC = () => (
  <div style={{position: 'absolute', left: 153, top: 172, width: 126, height: 68, background: INK,
    display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <Img src={staticFile('brand/h.png')} style={{height: 36}} />
  </div>
);

const EndCard: React.FC = () => {
  const t = useT();
  const word = interpolate(t, [0.85, 1.25], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  const url = interpolate(t, [1.25, 2.1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: '#000', alignItems: 'center', justifyContent: 'center'}}>
      {t < 0.85 ? (
        <Img src={staticFile('brand/h.png')} style={{height: 54, opacity: interpolate(t, [0, 0.1], [0, 1], {extrapolateRight: 'clamp'})}} />
      ) : (
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <div style={{width: 460, overflow: 'hidden', clipPath: `inset(0 ${(1 - word) * 50}% 0 ${(1 - word) * 50}%)`,
            filter: `blur(${(1 - word) * 10}px)`}}>
            <Img src={staticFile('brand/humbl.png')} style={{width: 460, display: 'block'}} />
          </div>
          <div style={{marginTop: 4, fontFamily: SANS, fontSize: 24, letterSpacing: '-0.03em',
            color: `rgba(255,255,255,${0.35 + 0.65 * url})`, opacity: url > 0 ? 1 : 0}}>heyhumbl.ai</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- media ----------

const GRADE = 'contrast(1.14) saturate(0.8) brightness(0.94)';

const Media: React.FC<{s: Scene; style?: React.CSSProperties; dur: number; grade?: boolean}> = ({s, style, dur, grade}) => {
  const t = useT();
  const {fps} = useVideoConfig();
  const [z0, z1] = s.zoom ?? [1, 1]; // house rule: no camera drift unless asked
  const z = interpolate(t, [0, dur], [z0, z1], {extrapolateRight: 'clamp'});
  const pz = s.punch ? interpolate(t, [0, 0.28], [1.22, 1], {extrapolateRight: 'clamp', easing: ease}) : 1;
  const [fx, fy] = s.focus ?? [50, 50];
  // parallax: slow 3D drift so a still photo reads as a camera move
  const u = interpolate(t, [0, dur], [0, 1], {extrapolateRight: 'clamp'});
  const par = s.move === 'parallax'
    ? `perspective(1400px) rotateY(${-6 + 12 * u}deg) rotateX(${2 - 3 * u}deg) translateX(${-24 + 48 * u}px) scale(1.1) `
    : '';
  const st: React.CSSProperties = {width: '100%', height: '100%', objectFit: 'cover', objectPosition: `${fx}% ${fy}%`,
    transform: `${par}scale(${z * pz})`, transformOrigin: `${fx}% ${fy}%`,
    filter: s.sat ? `saturate(${s.sat}) contrast(1.08)` : grade ? GRADE : undefined, ...style};
  if (!s.src) return null;
  if (!isVideo(s.src)) return <Img src={src(s.src)} style={st} />;
  const trim = s.trim ?? 0;
  if (s.ramp) {
    // speed ramp: two runs of the same clip, the second picking up exactly where the first left off
    const rel = Math.max(0.05, s.ramp.at - s.start);
    const cut = Math.round(rel * fps);
    return (
      <>
        <Sequence durationInFrames={cut}>
          <OffthreadVideo src={src(s.src)} muted startFrom={Math.round(trim * fps)} playbackRate={s.ramp.from} style={st} />
        </Sequence>
        <Sequence from={cut}>
          <OffthreadVideo src={src(s.src)} muted startFrom={Math.round((trim + rel * s.ramp.from) * fps)} playbackRate={s.ramp.to} style={st} />
        </Sequence>
      </>
    );
  }
  return <OffthreadVideo src={src(s.src)} muted startFrom={Math.round(trim * fps)} playbackRate={s.rate ?? 1} style={st} />;
};

// dark vignette + faint money-green cast that ties stock footage into one film
const GradeOverlay: React.FC = () => (
  <>
    <AbsoluteFill style={{background: 'rgba(0,70,50,0.22)', mixBlendMode: 'soft-light'}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 48%, rgba(0,0,0,0.55) 100%)'}} />
  </>
);

// white pop on a hook cut, gone in ~0.15 s
const Flash: React.FC = () => {
  const o = interpolate(useT(), [0, 0.15], [0.55, 0], {extrapolateRight: 'clamp'});
  return o > 0 ? <AbsoluteFill style={{background: '#fff', opacity: o}} /> : null;
};

const LogoOverlay: React.FC<{logo: NonNullable<Scene['logo']>}> = ({logo}) => {
  const t = useT() - (logo.at ?? 0);
  if (t < 0) return null;
  const p = interpolate(t, [0, 0.35], [0, 1], {extrapolateRight: 'clamp', easing: ease});
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: (logo.y ?? 0.44) * H, transform: 'translateY(-50%)',
      display: 'flex', justifyContent: 'center', clipPath: `inset(${(1 - p) * 100}% 0 0 0)`}}>
      <Img src={src(logo.src)} style={{width: logo.width ?? 520, transform: `translateY(${(1 - p) * 40}px)`}} />
    </div>
  );
};

// typed serif name tag in a black box, with a hand-drawn arrow that draws in
const NameTag: React.FC<{tag: NonNullable<Scene['tag']>; imgTop: number; dur: number}> = ({tag, imgTop, dur}) => {
  const at = Math.min(tag.at ?? 0.15, dur * 0.1);
  const t = useT() - at;
  if (t < 0) return null;
  // finish typing by half the shot, so short shots still show the whole name
  const cps = Math.max(13, tag.text.length / Math.max(0.3, (dur - at) * 0.5));
  const n = Math.min(tag.text.length, Math.floor(t * cps) + 1);
  const cursor = Math.floor(t * 2.2) % 2 === 0;
  const draw = interpolate(t, [0.05, Math.min(0.45, (dur - at) * 0.5)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  const tagY = imgTop - 230;
  return (
    <>
      <div style={{position: 'absolute', left: W * 0.5, top: tagY, transform: 'translateX(-50%)', background: INK,
        padding: '4px 10px 6px', fontFamily: SERIF, fontStyle: 'italic', fontSize: 48, color: '#fff', whiteSpace: 'pre'}}>
        {tag.text.slice(0, n)}<span style={{opacity: cursor ? 1 : 0, fontStyle: 'normal', fontWeight: 300}}>|</span>
      </div>
      <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
        <path d={`M ${W * 0.5 + 135} ${imgTop + 10} C ${W * 0.5 + 150} ${tagY + 150}, ${W * 0.5 + 120} ${tagY + 110}, ${W * 0.5 + 72} ${tagY + 82}`}
          fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" pathLength={1}
          strokeDasharray={1} strokeDashoffset={1 - draw} />
        <path d={`M ${W * 0.5 + 66} ${tagY + 104} L ${W * 0.5 + 70} ${tagY + 80} L ${W * 0.5 + 94} ${tagY + 84}`}
          fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" opacity={draw > 0.9 ? 1 : 0} />
      </svg>
    </>
  );
};

// slide in from the right with motion blur, as on the white pages
const SlideIn: React.FC<{children: React.ReactNode; style: React.CSSProperties}> = ({children, style}) => {
  const t = useT();
  const p = interpolate(t, [0, 0.27], [0, 1], {extrapolateRight: 'clamp', easing: ease});
  return (
    <div style={{...style, transform: `translateX(${(1 - p) * W * 0.32}px)`, filter: `blur(${(1 - p) * 14}px)`, opacity: Math.min(1, p * 3)}}>
      {children}
    </div>
  );
};

// ---------- collage: staircase of photos popping in, labels act as captions ----------

const SLOTS = [
  {x: 0.05, y: 0.27, w: 0.34}, {x: 0.30, y: 0.36, w: 0.30}, {x: 0.50, y: 0.45, w: 0.42},
  {x: 0.58, y: 0.58, w: 0.30}, {x: 0.08, y: 0.58, w: 0.32}, {x: 0.30, y: 0.67, w: 0.30},
];

const Pop: React.FC<{item: CollageItem; i: number; t: number; line?: Line}> = ({item, i, t, line}) => {
  const lt = t - item.at;
  if (lt < 0) return null;
  const slot = SLOTS[i % SLOTS.length];
  const p = interpolate(lt, [0, 0.22], [0, 1], {extrapolateRight: 'clamp', easing: ease});
  const words = (item.label ?? '').split(' ');
  // a slot hugging the right edge has no room for a label beside it: put the label underneath
  const side = slot.x + slot.w > 0.7 ? {right: 0, top: '100%', marginTop: 12} : {left: '100%', top: 18, marginLeft: 14};
  return (
    <div style={{position: 'absolute', left: slot.x * W, top: slot.y * H, width: slot.w * W}}>
      <Img src={src(item.src)} style={{width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', display: 'block', transform: `scale(${0.88 + 0.12 * p})`, opacity: p, transformOrigin: '50% 50%'}} />
      {item.label ? (
        <div style={{position: 'absolute', ...side, whiteSpace: 'nowrap', fontFamily: SANS,
          fontWeight: 500, fontSize: 30, letterSpacing: TRACK, display: 'flex', gap: '0.22em'}}>
          {words.map((w, k) => {
            const spoken = line?.words.find((lw) => lw.w.trim().toLowerCase().replace(/[^a-z0-9$.]/g, '') === w.toLowerCase().replace(/[^a-z0-9$.]/g, ''));
            const on = spoken ? t >= spoken.s : lt > 0.25 * (k + 1);
            return <span key={k} style={{color: k === 0 || on ? INK : '#9A979B', opacity: k === 0 || lt > 0.05 ? 1 : 0}}>{w}</span>;
          })}
        </div>
      ) : null}
    </div>
  );
};

// ---------- loop: nodes, arrows that draw on cue, money circling, stop / snap / red states ----------

const LOOP_R = 160;
const LOOP_P: [number, number][] = [[540, 620], [830, 1140], [250, 1140], [540, 1530]];
const LOOP_C: [number, number] = [540, 967];
const RED = '#FF3B30';
const GREEN = '#1F9D55';
const nodeR = (i: number) => (i === 3 ? 122 : LOOP_R);

const arcBetween = (a: number, b: number) => {
  const A = LOOP_P[a], B = LOOP_P[b];
  const d = Math.hypot(B[0] - A[0], B[1] - A[1]);
  const ux = (B[0] - A[0]) / d, uy = (B[1] - A[1]) / d;
  const p0: [number, number] = [A[0] + ux * (nodeR(a) + 22), A[1] + uy * (nodeR(a) + 22)];
  const p2: [number, number] = [B[0] - ux * (nodeR(b) + 30), B[1] - uy * (nodeR(b) + 30)];
  const m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
  const ox = m[0] - LOOP_C[0], oy = m[1] - LOOP_C[1], ol = Math.hypot(ox, oy) || 1;
  const bulge = a < 3 && b < 3 ? 130 : 0;
  const p1: [number, number] = [m[0] + (ox / ol) * bulge, m[1] + (oy / ol) * bulge];
  return {p0, p1, p2};
};
type Q = ReturnType<typeof arcBetween>;
const arcOf = (i: number) => arcBetween(i, (i + 1) % 3);
const qAt = (q: Q, u: number) => {
  const k = 1 - u;
  return {
    x: k * k * q.p0[0] + 2 * k * u * q.p1[0] + u * u * q.p2[0],
    y: k * k * q.p0[1] + 2 * k * u * q.p1[1] + u * u * q.p2[1],
    a: Math.atan2(2 * k * (q.p1[1] - q.p0[1]) + 2 * u * (q.p2[1] - q.p1[1]), 2 * k * (q.p1[0] - q.p0[0]) + 2 * u * (q.p2[0] - q.p1[0])),
  };
};
const back = Easing.out(Easing.back(1.8));
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const Person: React.FC = () => (
  <svg viewBox="0 0 100 100" style={{width: '100%', height: '100%'}}>
    <circle cx={50} cy={38} r={17} fill={INK} />
    <path d="M18 92 C 20 66, 34 58, 50 58 C 66 58, 80 66, 82 92 Z" fill={INK} />
  </svg>
);

const Loop: React.FC<{s: Scene}> = ({s}) => {
  const {fps} = useVideoConfig();
  const t = useT() + s.start;
  const nodes: LoopNode[] = s.nodes ?? (s.items ?? []).slice(0, 3).map((it) => ({src: it.src, label: it.label, at: it.at}));
  const beats = s.beats ?? [];
  const DRAW = 0.45;
  const arcs = s.arcs ?? beats.slice(0, 3).map((b, i) => ({from: i, to: (i + 1) % 3, at: b.at}));
  const closed = s.arcs ? Infinity : beats.length === 3 ? beats[2].at + DRAW : Infinity;
  const coins = s.coins ?? (isFinite(closed) ? {at: closed, n: 3, kind: 'coin' as const, speed: 1.1} : undefined);
  const n = coins?.n ?? 3, speed = coins?.speed ?? 1.1;
  const lapAt = (tt: number, k = 0) => (tt - (coins?.at ?? 0)) * speed + (k * 3) / n;
  const stopT = coins?.stop ?? Infinity;
  const stopArc = isFinite(stopT) ? Math.floor(lapAt(stopT)) % 3 : -1; // arc the money was on when it stopped
  const snap = t >= stopT ? interpolate(t - stopT, [0, 0.15], [0, 1], clamp) : 0;
  const isShort = s.short && t >= s.short.at;
  const group = interpolate(t, [s.start, s.end], [1, 1.04], clamp);
  const beatIdx = beats.reduce((acc, b, i) => (t >= b.at - 0.02 ? i : acc), -1);

  // money crossing a node: +float text and an optional clink, both locked to the animation
  const crossings: {tc: number; node: number}[] = [];
  if (coins && (coins.floats || coins.sfx)) {
    const end = Math.min(stopT, s.end);
    for (let m = Math.ceil(lapAt(coins.at) + 1e-6); m <= Math.floor(lapAt(end)); m++) {
      crossings.push({tc: coins.at + m / speed, node: ((m % 3) + 3) % 3});
    }
  }

  return (
    <AbsoluteFill style={{background: PAPER}}>
      <AbsoluteFill style={{transform: `scale(${group})`, transformOrigin: `${LOOP_C[0]}px ${LOOP_C[1]}px`}}>
        <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
          {arcs.map((ar, i) => {
            const q = arcBetween(ar.from, ar.to);
            const p = interpolate(t, [ar.at, ar.at + DRAW], [0, 1], {...clamp, easing: ease});
            if (p <= 0) return null;
            const broken = ar.from < 3 && ar.to === (ar.from + 1) % 3 && ar.from === stopArc && snap > 0;
            const col = broken || (isShort && ar.from < 3 && ar.to < 3) ? RED : INK;
            const h = qAt(q, Math.max(0.02, p));
            const gap = 0.18 * snap;
            return (
              <g key={i}>
                <path d={`M ${q.p0[0]} ${q.p0[1]} Q ${q.p1[0]} ${q.p1[1]} ${q.p2[0]} ${q.p2[1]}`} pathLength={1}
                  fill="none" stroke={col} strokeWidth={9} strokeLinecap="round"
                  strokeDasharray={broken ? `${0.5 - gap / 2} ${gap} 1` : '1'} strokeDashoffset={broken ? 0 : 1 - p} />
                <polygon points="0,-17 30,0 0,17" fill={col} transform={`translate(${h.x} ${h.y}) rotate(${(h.a * 180) / Math.PI})`} />
              </g>
            );
          })}
          {coins && t >= coins.at
            ? Array.from({length: n}).map((_, k) => {
                const tt = Math.min(t, stopT);
                const lap = ((lapAt(tt, k) % 3) + 3) % 3;
                const pos = qAt(arcOf(Math.floor(lap)), lap % 1);
                const o = interpolate(t, [coins.at, coins.at + 0.2], [0, 1], clamp) * (t > stopT ? interpolate(t - stopT, [0.15, 0.5], [1, 0], clamp) : 1);
                return coins.kind === 'bill' ? (
                  <g key={k} transform={`translate(${pos.x} ${pos.y})`} opacity={o}>
                    <rect x={-62} y={-32} width={124} height={64} rx={8} fill="#2E9E5B" stroke="#fff" strokeWidth={5} />
                    <text y={13} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={34} fill="#fff">$100</text>
                  </g>
                ) : (
                  <g key={k} transform={`translate(${pos.x} ${pos.y})`} opacity={o}>
                    <circle r={30} fill={GREEN} stroke="#fff" strokeWidth={5} />
                    <text y={12} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={34} fill="#fff">$</text>
                  </g>
                );
              })
            : null}
        </svg>
        {nodes.map((nd, i) => {
          const lt = t - nd.at;
          if (lt < 0 || i > 3) return null;
          const R = nodeR(i);
          const pop = interpolate(lt, [0, 0.32], [0, 1], {extrapolateRight: 'clamp', easing: back});
          const hits = arcs.filter((ar) => ar.to === i).map((ar) => ar.at + DRAW).filter((h) => t >= h);
          const lastHit = hits.length ? Math.max(...hits) : -1;
          const bump = lastHit >= 0 ? interpolate(t - lastHit, [0, 0.12, 0.3], [1, 1.1, 1], {extrapolateRight: 'clamp'}) : 1;
          const grey = i === stopArc && snap > 0;
          const alarm = s.alarm && s.alarm.node === i && t >= s.alarm.at;
          const red = isShort || alarm;
          const shake = isShort ? Math.sin((t - s.short!.at) * 70 + i) * interpolate(t - s.short!.at, [0, 0.35], [10, 0], clamp) : 0;
          const ring = alarm ? (t - s.alarm!.at) % 0.9 : -1;
          const [x, y] = LOOP_P[i];
          const border = `${i === 3 ? 8 : 7}px solid ${red ? RED : INK}`;
          return (
            <div key={i} style={{position: 'absolute', left: x - R, top: y - R, width: R * 2,
              transform: `translateX(${shake}px) scale(${pop * bump})`, transformOrigin: `${R}px ${R}px`,
              filter: grey ? 'grayscale(1)' : undefined, opacity: grey ? 0.45 : 1}}>
              {ring >= 0 ? (
                <div style={{position: 'absolute', left: R - R * (1 + ring), top: R - R * (1 + ring), width: R * 2 * (1 + ring), height: R * 2 * (1 + ring),
                  borderRadius: '50%', border: `6px solid ${RED}`, opacity: 1 - ring / 0.9, boxSizing: 'border-box'}} />
              ) : null}
              <div style={{width: R * 2, height: R * 2, borderRadius: '50%', border, boxSizing: 'border-box', overflow: 'hidden',
                background: nd.icon === 'you' ? (red ? RED : INK) : nd.icon === 'person' ? '#ECE8EE' : '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                {nd.icon === 'you' ? (
                  <span style={{fontFamily: SANS, fontWeight: 600, fontSize: 64, letterSpacing: TRACK, color: '#fff'}}>YOU</span>
                ) : nd.icon === 'person' ? (
                  <div style={{width: '78%', height: '78%', marginTop: '18%'}}><Person /></div>
                ) : nd.src ? (
                  <Img src={src(nd.src)} style={nd.logo ? {width: '70%', height: '70%', objectFit: 'contain'} : {width: '100%', height: '100%', objectFit: 'cover'}} />
                ) : null}
              </div>
              {nd.label ? (
                // top node: label above, so the returning arrow doesn't land on it
                <div style={{position: 'absolute', left: -60, right: -60, ...(i === 0 ? {bottom: '100%', marginBottom: 12} : {top: '100%', marginTop: 14}),
                  textAlign: 'center', fontFamily: SANS, fontWeight: 600, fontSize: 38, letterSpacing: TRACK, color: red ? RED : INK}}>{nd.label}</div>
              ) : null}
            </div>
          );
        })}
        {crossings.map(({tc, node}, k) => {
          const lt = t - tc;
          if (!coins?.floats || tc < coins.floats.at || tc > coins.floats.until || lt < 0 || lt > 0.9) return null;
          const [x, y] = LOOP_P[node];
          return (
            <div key={k} style={{position: 'absolute', left: x + 70, top: y - nodeR(node) - 30 - lt * 90, opacity: interpolate(lt, [0, 0.1, 0.6, 0.9], [0, 1, 1, 0]),
              fontFamily: SANS, fontWeight: 600, fontSize: 48, letterSpacing: TRACK, color: GREEN, whiteSpace: 'nowrap'}}>{coins.floats.text}</div>
          );
        })}
        {beatIdx >= 0 ? (() => {
          const b = beats[beatIdx];
          const lt = t - b.at;
          const sc = interpolate(lt, [0, 0.2], [1.45, 1], {...clamp, easing: ease});
          const o = interpolate(lt, [-0.02, 0.08], [0, 1], clamp);
          return (
            <div style={{position: 'absolute', left: 0, right: 0, top: LOOP_C[1] - 10, transform: `translateY(-50%) scale(${sc})`,
              opacity: o, textAlign: 'center', fontFamily: SANS, fontWeight: 600, fontSize: 70, letterSpacing: TRACK, color: b.color ?? INK}}>
              {b.text}
            </div>
          );
        })() : null}
      </AbsoluteFill>
      {coins?.sfx
        ? crossings.filter((c) => c.tc >= s.start && c.tc < s.end).map((c, k) => (
            <Sequence key={k} from={Math.round((c.tc - s.start) * fps)} durationInFrames={Math.round(0.8 * fps)}>
              <Audio src={src(coins.sfx!)} volume={0.45} />
            </Sequence>
          ))
        : null}
    </AbsoluteFill>
  );
};

// ---------- chart card ----------

const Chart: React.FC<{c: NonNullable<Scene['chart']>}> = ({c}) => {
  const t = useT();
  const p = interpolate(t, [0.1, 0.1 + (c.dur ?? 1.3)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  const col = c.color ?? '#3CC79A';
  const big = interpolate(t, [0.1 + (c.dur ?? 1.3), 0.3 + (c.dur ?? 1.3)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  const cw = 820, ch = 420;
  const xs = c.points.map((q) => q.x), ys = c.points.map((q) => q.y);
  const px = (x: number) => 60 + ((x - Math.min(...xs)) / (Math.max(...xs) - Math.min(...xs) || 1)) * (cw - 120);
  const py = (y: number) => ch - 56 - ((y - Math.min(...ys)) / (Math.max(...ys) - Math.min(...ys) || 1)) * (ch - 196);
  const d = c.points.map((q, i) => `${i ? 'L' : 'M'} ${px(q.x)} ${py(q.y)}`).join(' ');
  return (
    <div style={{position: 'absolute', left: (W - cw) / 2, top: H * 0.43 - ch / 2, width: cw, height: ch, background: '#fff',
      boxShadow: '0 30px 60px rgba(0,0,0,0.10)', borderRadius: 4}}>
      <div style={{position: 'absolute', left: 30, top: 24, fontFamily: SANS, fontWeight: 500, fontSize: 32, letterSpacing: '-0.03em', color: '#333'}}>{c.title}</div>
      <svg width={cw} height={ch}>
        <path d={d} fill="none" stroke={col} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
        {c.points.map((q, i) => (i / (c.points.length - 1) <= p + 0.001 ? (
          <g key={i}>
            <circle cx={px(q.x)} cy={py(q.y)} r={7} fill={col} />
            {q.label ? <text x={px(q.x)} y={py(q.y) - 18} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={34} fill="#333">{q.label}</text> : null}
          </g>
        ) : null))}
      </svg>
      {c.big ? (
        <div style={{position: 'absolute', right: 34, top: 64, fontFamily: SANS, fontWeight: 600, fontSize: 120, letterSpacing: '-0.05em',
          color: col, opacity: big, transform: `scale(${1.4 - 0.4 * big})`, transformOrigin: '100% 0%'}}>{c.big}</div>
      ) : null}
    </div>
  );
};

// ---------- quote card: the source's own words, highlighter swipes on cue ----------

const Quote: React.FC<{s: Scene}> = ({s}) => {
  const t = useT() + s.start;
  const q = s.quote!;
  const parts: {txt: string; at?: number}[] = [];
  let rest = q.text;
  for (const h of [...q.highlights].sort((x, y) => q.text.indexOf(x.text) - q.text.indexOf(y.text))) {
    const i = rest.indexOf(h.text);
    if (i < 0) continue;
    parts.push({txt: rest.slice(0, i)}, {txt: h.text, at: h.at});
    rest = rest.slice(i + h.text.length);
  }
  parts.push({txt: rest});
  const push = s.calm ? 1 : interpolate(t, [s.start, s.end], [1, 1.07], {extrapolateRight: 'clamp'});
  const night = s.bg === 'black';
  return (
    <AbsoluteFill style={{background: night ? '#000' : PAPER}}>
      <SlideIn style={{position: 'absolute', left: 70, right: 70, top: H * 0.25, transform: `scale(${push})`}}>
        <div style={{transform: `scale(${push})`, transformOrigin: '50% 30%'}}>
          <div style={{fontFamily: SERIF, fontSize: 200, lineHeight: 0.6, color: night ? '#5A565C' : '#C9C4CC', height: 90}}>&ldquo;</div>
          <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 56, lineHeight: 1.24, letterSpacing: '-0.035em', color: night ? '#FFFFFF' : INK}}>
            {parts.map((p, i) => {
              if (p.at === undefined) return <span key={i}>{p.txt}</span>;
              const w = interpolate(t, [p.at, p.at + 0.5], [0, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
              return (
                <span key={i} style={{backgroundImage: 'linear-gradient(#FFE14D, #FFE14D)', backgroundRepeat: 'no-repeat',
                  backgroundSize: `${w}% 88%`, backgroundPosition: '0 70%', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone',
                  color: night && w > 50 ? INK : undefined}}>{p.txt}</span>
              );
            })}
          </div>
          <div style={{marginTop: 34, display: 'flex', alignItems: 'center', gap: 16, fontFamily: SANS, fontWeight: 500, fontSize: 30,
            letterSpacing: '-0.02em', color: night ? '#9A969C' : '#6E6A70'}}>
            <div style={{width: 48, height: 3, background: night ? '#9A969C' : '#6E6A70'}} />{q.source}
          </div>
        </div>
      </SlideIn>
    </AbsoluteFill>
  );
};

// text card with its own slam-in lines (for on-screen text nobody speaks, e.g. the CTA)
const TitleLines: React.FC<{s: Scene}> = ({s}) => {
  const t = useT();
  const dark = s.kind !== 'footage' && s.bg !== 'black';
  return (
    <div style={{position: 'absolute', left: 70, right: 70, top: H * 0.5, transform: 'translateY(-50%)', display: 'flex',
      flexDirection: 'column', alignItems: 'center', gap: 26, textAlign: 'center'}}>
      {(s.title ?? []).map((l, i) => {
        const lt = t - (l.at ?? i * 0.4);
        const sc = s.calm ? 1 : interpolate(lt, [0, 0.18], [1.6, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
        const o = interpolate(lt, [0, 0.06], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        return (
          <div key={i} style={{fontFamily: SANS, fontWeight: 600, fontSize: l.size ?? 84, lineHeight: 1.04, letterSpacing: '-0.05em',
            color: l.color ?? (dark ? INK : '#fff'), opacity: o, transform: `scale(${sc})`,
            textShadow: dark ? 'none' : '0 2px 6px rgba(0,0,0,0.5), 0 6px 40px rgba(0,0,0,0.6)'}}>{l.text}</div>
        );
      })}
    </div>
  );
};

// ---------- scene ----------

const SceneView: React.FC<{s: Scene; dur: number; grade?: boolean}> = ({s, dur, grade}) => {
  const bg = s.bg === 'black' ? '#000' : PAPER;
  switch (s.kind) {
    case 'footage':
      return (
        <AbsoluteFill style={{background: '#000'}}>
          <Media s={s} dur={dur} grade={grade} />
          {grade ? <GradeOverlay /> : null}
          {s.logo ? <LogoOverlay logo={s.logo} /> : null}
          {s.title ? <TitleLines s={s} /> : null}
          {s.punch ? <Flash /> : null}
        </AbsoluteFill>
      );
    case 'text':
      return <AbsoluteFill style={{background: bg}}>{s.title ? <TitleLines s={s} /> : null}</AbsoluteFill>;
    case 'logo':
      return (
        <AbsoluteFill style={{background: bg}}>
          {s.logo ? <LogoOverlay logo={{y: 0.5, width: 420, ...s.logo}} /> : null}
        </AbsoluteFill>
      );
    case 'band':
      return (
        <AbsoluteFill style={{background: bg}}>
          {(() => {
            // band height follows the clip's aspect so nothing is cropped; calm = no slide-in
            const bh = W / (s.aspect ?? 16 / 9);
            const style: React.CSSProperties = {position: 'absolute', left: 0, top: H * 0.5 - bh / 2, width: W, height: bh, overflow: 'hidden'};
            const media = <Media s={{...s, zoom: s.zoom ?? [1, 1]}} dur={dur} />;
            return s.calm ? <div style={style}>{media}</div> : <SlideIn style={style}>{media}</SlideIn>;
          })()}
        </AbsoluteFill>
      );
    case 'hero': {
      const imgH = W * 0.9 * 0.5;
      const top = H * 0.585 - imgH / 2;
      return (
        <AbsoluteFill style={{background: bg}}>
          <SlideIn style={{position: 'absolute', left: W * 0.05, top, width: W * 0.9, height: imgH, overflow: 'hidden'}}>
            <Media s={{...s, zoom: s.zoom ?? [1, 1]}} dur={dur} />
          </SlideIn>
          {s.tag ? <NameTag tag={s.tag} imgTop={top} dur={dur} /> : null}
        </AbsoluteFill>
      );
    }
    case 'chart':
      return <AbsoluteFill style={{background: bg}}>{s.chart ? <Chart c={s.chart} /> : null}</AbsoluteFill>;
    case 'loop':
      return <Loop s={s} />;
    case 'quote':
      return <Quote s={s} />;
    default:
      return <AbsoluteFill style={{background: bg}} />;
  }
};

const CollageLayer: React.FC<{s: Scene; lines: Line[]}> = ({s, lines}) => {
  const t = useT() + s.start;
  return (
    <AbsoluteFill style={{background: s.bg === 'black' ? '#000' : PAPER}}>
      {(s.items ?? []).map((it, i) => (
        <Pop key={i} item={it} i={i} t={t} line={lines.find((l) => it.at >= l.start - 0.3 && it.at <= l.end + 0.1)} />
      ))}
    </AbsoluteFill>
  );
};

// defaults per page type, measured from the originals
const captionYFor = (s?: Scene) => {
  if (!s) return 0.5;
  if (s.captionY !== undefined) return s.captionY;
  if (s.kind === 'hero') return 0.755;
  if (s.kind === 'band') return 0.70;
  if (s.kind === 'footage') return 0.74;
  if (s.kind === 'logo') return 0.6;
  if (s.kind === 'chart') return 0.64;
  if (s.kind === 'loop') return 0.82;
  if (s.kind === 'quote') return 0.82;
  return 0.5;
};
const darkFor = (s?: Scene) =>
  (s?.kind === 'footage' ? false : s?.dark) ?? (!!s && s.bg !== 'black' && ['text', 'hero', 'band', 'logo', 'chart', 'collage', 'loop', 'quote'].includes(s.kind));

export const Reel: React.FC<{plan: Plan}> = ({plan}) => {
  const {fps} = useVideoConfig();
  const t = useT();
  const scene = plan.scenes.find((s) => t >= s.start && t < s.end);
  const lineIdx = plan.lines.findIndex((l, i) => t >= l.start - 0.04 && t < (plan.lines[i + 1]?.start ?? Infinity));
  const line = plan.lines[lineIdx];
  const hideAt = line ? Math.min(line.end + 0.35, plan.lines[lineIdx + 1]?.start ?? Infinity) : 0;
  const ending = t >= plan.endCard;
  // frame shake on every spoken word of a `shake` scene
  const hit = scene?.shake && line ? line.words.filter((w) => w.s <= t && w.s >= scene.start - 0.05).pop() : undefined;
  const amp = hit ? interpolate(t - hit.s, [0, 0.3], [20, 0], {extrapolateRight: 'clamp'}) : 0;
  const f = Math.round(t * fps);
  const shakeT = amp ? `translate(${Math.sin(f * 2.3) * amp}px, ${Math.cos(f * 3.7) * amp}px)` : undefined;
  const Cap = scene?.kinetic ? KineticCaption : LineCaption;

  return (
    <AbsoluteFill style={{background: PAPER}}>
      <AbsoluteFill style={{transform: shakeT}}>
        {plan.scenes.map((s, i) => (
          <Sequence key={i} from={Math.round(s.start * fps)} durationInFrames={Math.max(1, Math.round(s.end * fps) - Math.round(s.start * fps))}>
            {s.kind === 'collage' ? <CollageLayer s={s} lines={plan.lines} /> : <SceneView s={s} dur={s.end - s.start} grade={plan.grade} />}
          </Sequence>
        ))}
        {!ending && line && scene?.caption !== false && scene?.kind !== 'collage' ? (
          <Cap line={line} t={t} y={captionYFor(scene)} dark={darkFor(scene)} hideAt={hideAt} red={scene?.red} scrim={scene?.kind === 'footage'} size={plan.captionSize} />
        ) : null}
      </AbsoluteFill>
      {!ending ? <Badge /> : null}
      {plan.endCard < plan.duration ? (
        <Sequence from={Math.round(plan.endCard * fps)}>
          <EndCard />
        </Sequence>
      ) : null}
      {plan.audio ? <Audio src={src(plan.audio)} /> : null}
      {plan.music ? <Audio src={src(plan.music)} volume={Math.pow(10, (plan.musicDb ?? -9) / 20)} /> : null}
      {(plan.sfx ?? []).map((x, i) => {
        const base = Math.min(1, Math.pow(10, (x.db ?? -6) / 20));
        const len = x.until ? Math.max(1, Math.round((x.until - x.at) * fps)) : undefined;
        return (
          <Sequence key={`sfx${i}`} from={Math.max(0, Math.round(x.at * fps))} durationInFrames={len}>
            <Audio src={src(x.src)} volume={(fr) => (len ? base * Math.min(1, (len - fr) / 9) : base)} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
