// Plan format consumed by the Reel composition. All times are in seconds.

export type Word = {w: string; s: number; e: number};

export type Line = {start: number; end: number; words: Word[]};

export type CollageItem = {
  src: string;
  label?: string; // first word renders dark, the rest grey until spoken
  at: number; // pop-in time
};

export type LoopNode = {src?: string; label?: string; at: number; icon?: 'person' | 'you'; logo?: boolean};

export type Scene = {
  start: number;
  end: number;
  kind: 'footage' | 'text' | 'hero' | 'band' | 'collage' | 'logo' | 'chart' | 'loop' | 'quote';
  bg?: 'white' | 'black';
  src?: string; // image or video under public/
  trim?: number; // video in-point
  rate?: number;
  zoom?: [number, number]; // footage push, default [1.0, 1.06]
  focus?: [number, number]; // zoom anchor in % of the frame, default [50, 50]
  sat?: number; // saturation boost, e.g. 1.6 for a vivid hook
  punch?: boolean; // hook energy: snap-zoom in + white flash on the cut
  captionY?: number; // 0..1 of frame height
  caption?: boolean; // default true
  dark?: boolean; // caption text dark (for bright pages)
  tag?: {text: string; at?: number}; // typed serif name tag with arrow (hero)
  logo?: {src: string; at?: number; width?: number; y?: number};
  items?: CollageItem[]; // collage photos, or the three loop nodes (label = company name)
  beats?: {text: string; at: number; color?: string}[]; // loop: big keyword (+ next arrow when no `arcs`)
  nodes?: LoopNode[]; // loop: explicit nodes, 4th = YOU slot under the triangle
  arcs?: {from: number; to: number; at: number}[]; // loop: arrows, absolute draw times
  coins?: {at: number; stop?: number; kind?: 'coin' | 'bill'; n?: number; speed?: number; sfx?: string;
    floats?: {at: number; until: number; text: string}};
  short?: {at: number}; // loop: every node turns red
  alarm?: {at: number; node: number}; // loop: one node rings red
  aspect?: number; // band: clip width/height, default 16/9
  calm?: boolean; // title lines fade in without the scale slam
  kinetic?: boolean; // big slam-in caption
  red?: string[]; // kinetic: words drawn in alarm red
  shake?: boolean; // kinetic: frame shake on every word
  title?: {text: string; at?: number; size?: number; color?: string}[]; // text card: static slam-in lines (scene-relative at)
  quote?: {text: string; source: string; highlights: {text: string; at: number}[]};
  move?: 'parallax'; // still photo: slow 3D drift
  ramp?: {at: number; from: number; to: number}; // video speed ramp at an absolute time
  chart?: {title: string; points: {x: number; y: number; label?: string}[]; color?: string; dur?: number; big?: string};
};

export type Plan = {
  fps: number;
  duration: number;
  audio?: string;
  music?: string;
  musicDb?: number;
  lines: Line[];
  scenes: Scene[];
  endCard: number; // start time of the H -> HUMBL. outro (>= duration: no outro)
  captionSize?: number; // px override for line captions
  sfx?: {src: string; at: number; until?: number; db?: number}[]; // until: cut (with a short fade) at this time
  grade?: boolean; // unified dark money-green grade + vignette on footage
};
