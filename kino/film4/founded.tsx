import React from "react";
import { AbsoluteFill, Img, interpolate, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { Video } from "@remotion/media";
import { loadFont } from "@remotion/fonts";
import { useMediaDimensions } from "kino";

/* @founded house kit (measured from 4 @founded reels, Nov 2026; study in C:\Users\Asus\docu-reel\founded-reels):
   - captions centred at 49 % H, bold grotesk (Helvetica: TeX Gyre Heros Bold, cap ~40 px = 55 px font) for the key
     words, thin italic serif (Instrument Serif Italic) for the connecting words; words appear as spoken and the line
     re-centres; no box, no dark shadow (plates are framed dark behind the words); RGB fringe on everything.
   - footage graded low-key and warm: blacks lifted to ~16, highlights capped near 200 so white type is always the
     brightest thing; warm (orange) highlights, red-warm shadows; light vignette; static scanlines (~7.4 px); grain.
   - full-frame red slates (#DF052A) and white logo cards (#FCFCFC) as punctuation. */
await Promise.all([
  loadFont({ family: "FHeros", url: "kino:bd349145-8563-4c16-882f-94f7e7747b20", weight: "700" }),
  loadFont({ family: "FSerif", url: "kino:f4c86a71-afea-452d-b6b4-a3d07fa82770", weight: "400", style: "italic" }),
]);

export const RED = "#2E86FF"; // HUMBL Azure replaces the @founded red (owner: brand colour, no red)
export const PAPER = "#FCFCFC";
export const INK = "#0B0A09";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const easeOut = Easing.bezier(0.16, 1, 0.3, 1);
const FRINGE = "-1.3px 0 rgba(255,46,46,0.55), 1.3px 0 rgba(30,170,255,0.55), 0 0 14px rgba(0,0,0,0.18)";
const FRINGE_DARK = "-1.3px 0 rgba(255,46,46,0.35), 1.3px 0 rgba(30,170,255,0.35)";

/* ---------- SHOT: footage or still, cover-fit around (cx, cy) %, slow push or pull ---------- */
export const Shot: React.FC<{
  src: string; img?: boolean; w?: number; h?: number; trimBefore?: number; cx?: number; cy?: number; zoom?: number;
  move?: "in" | "out" | "left" | "right" | "none"; rate?: number; mono?: boolean; dim?: number; rate2?: number;
  playbackRate?: number; style?: React.CSSProperties;
  /* founded devices: an inverted blue "photo window" over the subject from frame win.at; a step punch-in from frame punch */
  win?: { x: number; y: number; w: number; h: number; at: number;
  }; punch?: number;
}> = ({ src, img, w: wp = 1920, h: hp = 1080, trimBefore = 0, cx = 50, cy = 50, zoom = 1, move = "in", rate = 0.035, mono, dim = 1, playbackRate = 1, style, win, punch }) => {
  const f = useCurrentFrame();
  const { width: W, height: H, fps } = useVideoConfig();
  const dims = useMediaDimensions(src);
  const w = dims?.width ?? wp, h = dims?.height ?? hp;
  const t = f / fps;
  // cover-fit, then position the crop window at (cx, cy) via objectPosition (0-100 % of the overflow)
  const k = Math.max(W / w, H / h);
  const ox = (w * k - W) > 1 ? Math.min(100, Math.max(0, ((cx / 100) * w * k - W / 2) / (w * k - W) * 100)) : 50;
  const oy = (h * k - H) > 1 ? Math.min(100, Math.max(0, ((cy / 100) * h * k - H / 2) / (h * k - H) * 100)) : 50;
  const pk = punch !== undefined && f >= punch ? 1.13 : 1;
  const s = pk * zoom * (move === "in" ? 1.02 + rate * t : move === "out" ? 1.02 + Math.max(0, 0.09 - rate * t) : 1.06);
  const pan = move === "left" ? -rate * t * W * 0.6 : move === "right" ? rate * t * W * 0.6 : 0;
  const filter = `brightness(${(0.86 * dim).toFixed(3)}) contrast(1.07) saturate(${mono ? 0 : 1.06})`;
  const media: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: W, height: H, objectFit: "cover", objectPosition: `${ox}% ${oy}%`, filter,
    scale: String(s), translate: `${pan}px 0px`, transformOrigin: `50% ${cy}%` };
  return (<AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#000", ...style }}>
      {img ? <Img src={src} style={media} /> : <Video src={src} muted trimBefore={trimBefore} playbackRate={playbackRate} style={media} />}
      <GradeLayers />
      {win && f >= win.at ? (<div style={{ position: "absolute", left: win.x, top: win.y, width: win.w, height: win.h, overflow: "hidden",
          scale: String(interpolate(f, [win.at, win.at + 4], [1.04, 1], { ...clamp, easing: easeOut })) }}>
          {img ? <Img src={src} style={{ ...media, left: -win.x, top: -win.y, filter: "invert(1) sepia(1) hue-rotate(165deg) saturate(2.4) contrast(1.15) brightness(1.02)" }} />
            : <Video src={src} muted trimBefore={trimBefore} playbackRate={playbackRate}
                style={{ ...media, left: -win.x, top: -win.y, filter: "invert(1) sepia(1) hue-rotate(165deg) saturate(2.4) contrast(1.15) brightness(1.02)" }} />}
          <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(10,20,40,0.38) 1.1px, rgba(0,0,0,0) 1.5px)", backgroundSize: "4px 4px" }} />
        </div>) : null}
    </AbsoluteFill>);
};

/* ---------- GRADE: the warm low-key finish, rendered INSIDE each shot (Kino isolates root layers, so a
   separate blend layer cannot reach the footage) ---------- */
export const GradeLayers: React.FC = () => (<AbsoluteFill style={{ pointerEvents: "none" }}>
    <AbsoluteFill style={{ backgroundColor: "rgb(15,11,10)", mixBlendMode: "lighten" }} />
    <AbsoluteFill style={{ backgroundColor: "rgba(255,150,70,0.07)", mixBlendMode: "overlay" }} />
    <AbsoluteFill style={{ backgroundColor: "rgba(40,60,90,0.06)", mixBlendMode: "soft-light" }} />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 75% 62% at 50% 48%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.42) 100%)" }} />
  </AbsoluteFill>);

/* ---------- FINISH: scanlines + grain over everything (very low opacity) ---------- */
export const Finish: React.FC<{ style?: React.CSSProperties;
}> = ({ style }) => {
  const f = useCurrentFrame();
  const seed = f % 24;
  return (<AbsoluteFill style={{ pointerEvents: "none", ...style }} comments={[{
    id: "oFjr68UGFby3FfEJc5e2K",
    text: "why is this frame here remove it and give me exact smooth cuts please&#x20;",
    userId: "user_3LSHBlXKxQ8qYsp3DvfMQJKMXF7",
    resolvedBy: "agent",
    recipient: "agent",
    createdAt: "2026-11-19T10:19:22.715Z",
    replies: [{
      id: "ff0db2d3-17a1-4464-b057-da5293b8c4a1",
      text: "Fixed (Claude Code): the seven-buyers motion started one frame early and showed the last frame of the old revenue card. Trim moved 87 -> 88; the cut is now clean (checked 66.375 / 66.417 / 66.458 s).",
      userId: "agent",
      createdAt: "2026-11-19T10:23:59.123Z"
    }, {
      id: "reply-oFjr68-full-sweep",
      text: "Picture agent: I swept every cut in the film for stray frames (all 51 shots checked frame by frame against their sources) and fixed 9 more: 11 MOTION ended on 4 blurry frames (now ends at 491, PIC 09 starts there); PIC 19 ended on 1 frame of typing hands and PIC 20 opened on 15 frames of a 'Dublin' title card (re-cut on the words: woman 822, hands typing 843, man leaving 862); PIC 22d ended on 1 frame of another ad shot (runners 880-899, road 899-915); PIC 23, 26 and 34 opened on 5, 12 and 5 frames of a different shot (trims moved); PIC 43 ended on 1 frame of the next shot. Re-checked on the rendered frames. FOR CLAUDE CODE: please keep 11 MOTION at 320+171 if storyboard4 regenerates.",
      userId: "agent",
      createdAt: "2026-11-19T12:10:51.987Z",
      agent: "claude"
    }],
    relativeFrame: 1594
  }, {
    id: "cKvtrj8ZgcnBl8cKqjEBp",
    text: "I want to work on this at the end - but instead of this animation and motion - i want to add this video - https\\://youtube.com/shorts/X7lUh5rWJlI?si=\\_AdFICSgbD4Lx3N9 and tghen use clause code motionmaxing repo to make a crazy hook well done thought of using multiple references and crazy motion on of this footage in a clean founded style video reference way&#x20;",
    userId: "user_3LSHBlXKxQ8qYsp3DvfMQJKMXF7",
    resolvedBy: "agent",
    recipient: "agent",
    createdAt: "2026-11-19T10:26:48.260Z",
    replies: [{
      id: "reply-cKvtrj8Z-prepped",
      text: "Prepared, not swapped in yet (you said you'll do this at the end). The Short is in the library and the hook brief for Claude Code's motionmaxxing pass is at /plan/HOOK_BRIEF_short.md, with a comment on 0-152. Two cautions: it's only 480x854, so it'll be soft at full frame; and though it's titled 'Dario Amodei, Sam Altman', the two men DJing don't clearly look like them, and similar clips are AI parodies. That clashes with this film's no-AI / no-stand-in rule, so please confirm before it goes in.",
      userId: "agent",
      createdAt: "2026-11-19T10:29:54.065Z",
      agent: "claude"
    }, {
      id: "reply-cKvtrj8Z-confirmed",
      text: "Confirmed by the owner: use the Short as a playful/parody hook, but don't label the two men as Amodei and Altman (no name tags, captions or callouts). Noted in /plan/HOOK_BRIEF_short.md for Claude Code's motionmaxxing pass.",
      userId: "agent",
      createdAt: "2026-11-19T10:30:35.450Z",
      agent: "claude"
    }, {
      id: "62b56a7c-1b74-49be-a9fd-d5adb5f37a1d",
      text: "Hook v2 is in (Claude Code), 0-130 f, replacing PIC 01-02 and the revenue-card motion. The Short stays full-bleed; the motion is on top of it: the cut lands on \"took\", a punch-in on \"in\"; on \"$4.6\" the frame freezes, the men stay in colour, and the rooftop prints into Azure halftone; they pop forward on \"billion\"; it unfreezes with step punch-ins on \"signed / up / for\"; on \"$900\" the frame splits edge to edge 1 -> 4 -> 49 -> 196 copies, every one dancing (900 / 4.6 = 196). No names or text on the two men. Left open for your review at playback.",
      userId: "agent",
      createdAt: "2026-11-19T10:49:18.562Z"
    }, {
      id: "87742cb5-d5b3-4dea-9653-8d21a5d8f57f",
      text: "Hook v3 (Claude Code), per your note \"I like it till the two cut-outs come\": everything up to the freeze is unchanged. After it, the men come alive again inside the halftone world. Behind them, a giant counter lands as \"$4.6B\" on \"has\" and runs up ($11B... $181B... $502B, smeared like a meter) through \"signed up for\". It slams onto \"$900B\" on \"$900\" with a camera kick, and the dots push out on \"billion\". The 1 -> 196 split is gone.",
      userId: "agent",
      createdAt: "2026-11-19T11:29:29.249Z"
    }],
    relativeFrame: 63
  }]}>
      <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(180deg, rgba(0,0,0,0.13) 0px, rgba(0,0,0,0.13) 1.2px, rgba(0,0,0,0) 1.2px, rgba(0,0,0,0) 7.36px)", opacity: 0.55 }} />
      <svg width={540} height={960} style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", opacity: 0.05 }}>
        <filter id="fgrain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={seed} stitchTiles="stitch" /><feColorMatrix type="saturate" values="0" /></filter>
        <rect width="100%" height="100%" filter="url(#fgrain)" />
      </svg>
    </AbsoluteFill>);
};

/* ---------- CAP: one phrase, built word by word, centred (re-centres as words land) ---------- */
export type Word = { t: string; b?: boolean; at: number;
};
export const Cap: React.FC<{ words: Word[]; y?: number; size?: number; color?: string; box?: boolean; dark?: boolean; style?: React.CSSProperties;
}> = ({
  words, y = 49, size = 55, color = "#FFFFFF", box, dark, style,
}) => {
  const f = useCurrentFrame();
  /* Owner (19 Nov): the line must not re-centre as words arrive ("glitches of text appearing"). The whole phrase is
     laid out from frame 0 with unspoken words invisible, so no word ever moves sideways; each word eases in
     (opacity + a 0.12-em rise + a small unblur over REVEAL frames), starting 1 frame before it is heard. */
  const all = words.filter(w => w.t.length > 0);
  if (!all.length || f < all[0].at - 1) return null;
  const REVEAL = 5;
  const ink = dark ? INK : color;
  const boxO = interpolate(f, [all[0].at - 1, all[0].at + 3], [0, 1], { ...clamp, easing: easeOut });
  return (<div style={{ position: "absolute", left: 0, right: 0, top: `${y}%`, translate: "0 -50%", textAlign: "center", whiteSpace: "nowrap", ...style }}>
      <span style={{ display: "inline-block", padding: box ? `${size * 0.14}px ${size * 0.3}px ${size * 0.2}px` : 0, backgroundColor: box ? RED : "transparent", opacity: box ? boxO : 1 }}>
        {all.map((w, i) => {
          const p = interpolate(f, [w.at - 1, w.at - 1 + REVEAL], [0, 1], { ...clamp, easing: easeOut });
          const serif = box || !w.b;
          return (<span key={i} style={{
              display: "inline-block", opacity: p, translate: `0 ${(1 - p) * size * 0.12}px`, filter: p < 1 ? `blur(${(1 - p) * 3}px)` : undefined,
              color: ink, fontFamily: serif ? "FSerif" : "FHeros", fontStyle: serif ? "italic" : "normal",
              fontWeight: serif ? 400 : 700, fontSize: serif ? size * 1.13 : size, letterSpacing: serif ? "-0.01em" : "-0.045em",
              lineHeight: 1, marginLeft: i === 0 ? 0 : size * 0.2, textShadow: dark || box ? (box ? "none" : FRINGE_DARK) : FRINGE,
            }}>{w.t}</span>);
        })}
      </span>
    </div>);
};

/* ---------- NAME: two-line intro ("Meet" small serif over a bigger bold name) ---------- */
export const Name: React.FC<{ pre: string; name: string; preAt: number; nameAt: number; y?: number; size?: number; style?: React.CSSProperties;
}> = ({ pre, name, preAt, nameAt, y = 49, size = 55, style }) => {
  const f = useCurrentFrame();
  const o1 = interpolate(f, [preAt, preAt + 3], [0, 1], clamp);
  const o2 = interpolate(f, [nameAt, nameAt + 3], [0, 1], clamp);
  return (<div style={{ position: "absolute", left: 0, right: 0, top: `${y}%`, translate: "0 -50%", textAlign: "center", whiteSpace: "nowrap", zIndex: 4, ...style }}>
      <div style={{ opacity: o1, fontFamily: "FSerif", fontStyle: "italic", fontSize: size * 1.15, color: "#fff", lineHeight: 1, textShadow: FRINGE, marginBottom: size * 0.05 }}>{pre}</div>
      <div style={{ opacity: f >= nameAt ? o2 : 0, fontFamily: "FHeros", fontWeight: 700, fontSize: size * 1.5, letterSpacing: "-0.05em", color: "#fff", lineHeight: 1, textShadow: FRINGE }}>{name}</div>
    </div>);
};

/* ---------- SLATE: full-frame colour (red punctuation / black silence) ---------- */
export const Slate: React.FC<{ color: string; style?: React.CSSProperties;
}> = ({ color, style }) => (<AbsoluteFill style={{ backgroundColor: color, ...style }} />);

/* ---------- CARD: white logo card, logo drifts in scale, RGB fringe ---------- */
export const Card: React.FC<{ src: string; width: number; y?: number; style?: React.CSSProperties;
}> = ({ src, width, y = 50, style }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = 1 + 0.03 * (f / fps);
  return (<AbsoluteFill style={{ backgroundColor: PAPER, ...style }}>
      <Img src={src} style={{ position: "absolute", left: "50%", top: `${y}%`, width, translate: "-50% -50%", scale: String(s),
        filter: "drop-shadow(-1.4px 0 rgba(255,40,40,0.45)) drop-shadow(1.4px 0 rgba(20,160,255,0.45))" }} />
    </AbsoluteFill>);
};

/* ---------- COUNT: money counting up ("$64" serif italic + "BILLION" bold caps) ---------- */
export const Count: React.FC<{ from: number; to: number; prefix?: string; unit: string; decimals?: number; dur?: number; y?: number; size?: number; commas?: boolean; style?: React.CSSProperties;
}> = ({
  from, to, prefix = "$", unit, decimals = 0, dur = 16, y = 49, size = 96, commas, style,
}) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [0, dur], [from, to], { ...clamp, easing: easeOut });
  const num = commas ? Math.round(v).toLocaleString("en-US") : v.toFixed(decimals);
  return (<div style={{ position: "absolute", left: 0, right: 0, top: `${y}%`, translate: "0 -50%", textAlign: "center", whiteSpace: "nowrap", color: "#fff", ...style }}>
      <span style={{ fontFamily: "FSerif", fontStyle: "italic", fontSize: size, lineHeight: 1, textShadow: FRINGE, fontVariantNumeric: "tabular-nums" }}>{prefix}{num}</span>
      {unit ? <span style={{ fontFamily: "FHeros", fontWeight: 700, fontSize: size * 0.34, letterSpacing: "0.02em", marginLeft: size * 0.14, textShadow: FRINGE }}>{unit}</span> : null}
    </div>);
};

/* ---------- PAPER: a document receipt framed on a region, with red marks drawing on ---------- */
export type Mark = { x0: number; y0: number; x1: number; y1: number; at: number; kind?: "box" | "line";
};
export const Paper: React.FC<{ src: string; pw: number; ph: number; region: number[]; marks?: Mark[]; rate?: number; bg?: string; style?: React.CSSProperties;
}> = ({
  src, pw, ph, region, marks = [], rate = 0.03, bg = "#0b0a09", style,
}) => {
  const f = useCurrentFrame();
  const { width: W, height: H, fps } = useVideoConfig();
  const [rx0, ry0, rx1, ry1] = region;
  const k = (W * 0.98) / (rx1 - rx0);
  const ox = W / 2 - ((rx0 + rx1) / 2) * k, oy = H / 2 - ((ry0 + ry1) / 2) * k;
  const s = 1 + rate * (f / fps);
  return (<AbsoluteFill style={{ backgroundColor: bg, overflow: "hidden", ...style }}>
      <AbsoluteFill style={{ scale: String(s), transformOrigin: "50% 50%" }}>
        <Img src={src} style={{ position: "absolute", left: ox, top: oy, width: pw * k, height: ph * k, filter: "brightness(0.8) contrast(1.12) sepia(0.22) blur(0.4px)" }} />
        {marks.map((m, i) => {
          const p = interpolate(f, [m.at, m.at + 6], [0, 1], { ...clamp, easing: easeOut });
          const x = ox + m.x0 * k, y = oy + m.y0 * k, w = (m.x1 - m.x0) * k, h = (m.y1 - m.y0) * k;
          return m.kind === "line"
            ? <div key={i} style={{ position: "absolute", left: x, top: y + h - 6, width: w * p, height: 6, backgroundColor: RED }} />
            : <div key={i} style={{ position: "absolute", left: x - 8, top: y - 8, width: w + 16, height: h + 16, border: `5px solid ${RED}`, opacity: p, scale: String(1.08 - 0.08 * p) }} />;
        })}
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 62% 55% at 48% 46%, rgba(255,190,120,0.10) 0%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.62) 100%)" }} />
    </AbsoluteFill>);
};
