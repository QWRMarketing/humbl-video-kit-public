# Film 4 hook, timeline 0-130 f @ 24 fps:
# "A company that took in $4.6 billion last year has signed up for $900 billion | of computing."
# The picture carries the ratio the captions say: 900 / 4.6 = 196.
#   0-13   two suits DJing on a rooftop (YouTube Short X7lUh5rWJlI, owner-approved parody plate; never named)
#   14-29  cut on "took" to the fingers-up moment
#   30-70  "$4.6 billion last year": the footage shrinks into ONE square print, still playing
#   71-89  "has signed up for": the camera pulls back, the print multiplies 1 -> 2 (signed) -> 4 (up) -> 9 (for)
#   90-129 "$900 billion": every cell fills ring by ring -> 196 prints; the original keeps its place, lit, Azure-edged
# No text: the captions carry the numbers. usage: python -I hook.py <short.mp4> <outdir> [--still 5,45,...]
import sys, os, math, subprocess
import numpy as np, cv2

SRC, OUT = sys.argv[1], sys.argv[2]
STILLS = [int(x) for x in sys.argv[sys.argv.index('--still') + 1].split(',')] if '--still' in sys.argv else None
os.makedirs(OUT, exist_ok=True)
W, H, N = 1080, 1920, 130
SW, SH = 480, 854
AZ = (255, 134, 46)                                       # HUMBL Azure #2E86FF in BGR

# ---------- source frames (BGR uint8) ----------
cap = cv2.VideoCapture(SRC)
src = []
while True:
    ok, fr = cap.read()
    if not ok: break
    src.append(fr)
NS = len(src)
SQ = (90, 570)                                            # square crop rows: heads ~30 % down, both men in frame
def sq(i):
    return src[min(NS - 1, max(0, i))][SQ[0]:SQ[1], :]

# ---------- easing ----------
def c01(x): return min(1.0, max(0.0, x))
def e_out(x): x = c01(x); return 1 - (1 - x) ** 4                 # land: most travel early, long tail
def e_io(x): x = c01(x); return x * x * (3 - 2 * x)
def lerp(a, b, t): return a + (b - a) * t

# ---------- grid world: 11 x 19 cells (~200, the 900/4.6 = 196 ratio), wider than the frame ----------
COLS, ROWS, P = 11, 19, 98.0
ANCHOR = (5, 5)
cells = [(c, r) for r in range(ROWS) for c in range(COLS)]   # 209 prints; the wall runs past every edge
rng = np.random.default_rng(11)
OFF = {cell: int(rng.integers(452, NS - 140)) for cell in cells}     # each print plays its own moment of the dance
OFF[ANCHOR] = 566                                                    # the original continues the main clip
dist = {cell: max(abs(cell[0] - ANCHOR[0]), abs(cell[1] - ANCHOR[1])) for cell in cells}
def appear(cell):
    """frame each print appears (ring by ring after "$900")"""
    c, r = cell
    if cell == ANCHOR: return -1
    if cell == (ANCHOR[0] + 1, ANCHOR[1]): return 78                                     # signed -> 2
    if cell in ((ANCHOR[0], ANCHOR[1] + 1), (ANCHOR[0] + 1, ANCHOR[1] + 1)): return 83   # up -> 4
    if dist[cell] == 1: return 87                                                        # for -> 9
    return 91 + (dist[cell] - 2) * 1.6 + (hash(cell) % 3) * 0.5                          # $900 -> all, ring by ring

def cam(f):
    """zoom Z (screen px per world px) and the anchor's screen centre"""
    if f < 71:
        Z = lerp(7.3, 6.7, e_io((f - 40) / 31))
    elif f < 90:
        Z = lerp(6.7, 2.9, e_io((f - 71) / 19))
    else:
        Z = lerp(2.9, 1.16, e_out((f - 90) / 20)) - 0.04 * c01((f - 110) / 19)
    ay = lerp(600, 540, e_io((f - 71) / 40))
    return Z, 540.0, ay

def put(dst, img, x0, y0, alpha=1.0):
    h, w = img.shape[:2]
    X0, Y0 = max(0, x0), max(0, y0)
    X1, Y1 = min(W, x0 + w), min(H, y0 + h)
    if X1 <= X0 or Y1 <= Y0: return
    sub = img[Y0 - y0:Y1 - y0, X0 - x0:X1 - x0].astype(np.float32)
    if alpha >= 1: dst[Y0:Y1, X0:X1] = sub
    else: dst[Y0:Y1, X0:X1] = dst[Y0:Y1, X0:X1] * (1 - alpha) + sub * alpha

def plate(i, dim):
    """queue-style ground: the same footage, blurred and darkened"""
    fr = cv2.resize(src[min(NS - 1, i)], (W, int(W * SH / SW)), interpolation=cv2.INTER_LINEAR)
    fr = cv2.resize(fr, (W // 8, H // 8))
    fr = cv2.GaussianBlur(fr, (0, 0), 3)
    return cv2.resize(fr, (W, H)).astype(np.float32) * dim

def grade(img):
    x = img / 255.0
    x = 0.04 + np.clip(x, 0, 1) ** 1.05 * 0.86
    x[..., 2] *= 1.03; x[..., 0] *= 0.95                  # a touch warm (BGR)
    return x * 255.0

def vignette():
    yy = (np.arange(H, dtype=np.float32)[:, None] / H - 0.42) / 0.65
    xx = (np.arange(W, dtype=np.float32)[None, :] / W - 0.5) / 0.75
    return (1 - 0.6 * np.clip(xx ** 2 + yy ** 2, 0, 1) ** 1.4)[..., None]
VIG = vignette()

def full_frame(i, push):
    fr = src[min(NS - 1, i)]
    s = W / SW * push
    M = np.float32([[s, 0, W / 2 - s * SW / 2], [0, s, H / 2 - s * SH / 2]])
    return cv2.warpAffine(fr, M, (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT).astype(np.float32)

frames = STILLS if STILLS is not None else range(N)
rngn = np.random.default_rng(3)
for f in frames:
    if f < 14:                                            # "A company that"
        pic = full_frame(624 + f, 1.0 + 0.04 * f / 14)
    elif f < 30:                                          # "took in" - cut on "took" to the fingers-up peak
        pic = full_frame(566 + (f - 14), 1.06 + 0.035 * (f - 14) / 16)
    elif f < 40:                                          # the frame shrinks into the print (decelerating land)
        t = e_out((f - 30) / 10)
        Z, ax, ay = cam(40)
        side = P * Z * 0.92
        d0 = np.array([0, 0, W, H], np.float32)
        d1 = np.array([ax - side / 2, ay - side / 2, ax + side / 2, ay + side / 2], np.float32)
        d = d0 + (d1 - d0) * t
        dw, dh = d[2] - d[0], d[3] - d[1]
        # source rect with the dest's aspect, sliding its centre from frame centre to the square crop's centre
        sh_ = min(SH, SW * dh / dw); sw_ = sh_ * dw / dh
        scy = lerp(SH / 2, (SQ[0] + SQ[1]) / 2, t)
        sy0 = int(max(0, min(SH - sh_, scy - sh_ / 2))); sx0 = int((SW - sw_) / 2)
        i = 566 + (f - 14)
        crop = src[min(NS - 1, i)][sy0:sy0 + int(sh_), sx0:sx0 + int(sw_)]
        tile = cv2.resize(crop, (max(1, int(dw)), max(1, int(dh))), interpolation=cv2.INTER_CUBIC)
        pic = plate(i, 0.30 * t + 1.0 * (1 - t))
        sh_mask = np.zeros((H, W), np.float32)            # soft contact shadow under the print
        cv2.rectangle(sh_mask, (int(d[0]) + 10, int(d[1]) + 18), (int(d[2]) + 10, int(d[3]) + 18), 1.0, -1)
        pic *= (1 - 0.55 * t * cv2.GaussianBlur(sh_mask, (0, 0), 22))[..., None]
        put(pic, tile, int(d[0]), int(d[1]))
    else:                                                 # the grid world
        Z, ax, ay = cam(f)
        i_anchor = 566 + (f - 14)
        pic = plate(i_anchor, 0.30)
        side = P * Z * 0.92
        shadow = np.zeros((H, W), np.float32)
        draws = []
        for cell in cells:
            a = appear(cell)
            if f < a: continue
            k = e_out((f - a) / 5)                        # each print lands from 1.25x, decelerating
            cx = ax + (cell[0] - ANCHOR[0]) * P * Z
            cy = ay + (cell[1] - ANCHOR[1]) * P * Z
            s = side * (1.25 - 0.25 * k)
            if cx + s / 2 < 0 or cx - s / 2 > W or cy + s / 2 < 0 or cy - s / 2 > H: continue
            draws.append((cell, cx, cy, s, k))
            cv2.rectangle(shadow, (int(cx - s / 2) + 4, int(cy - s / 2) + 7), (int(cx + s / 2) + 4, int(cy + s / 2) + 7), 1.0, -1)
        pic *= (1 - 0.5 * cv2.GaussianBlur(shadow, (0, 0), max(2, side * 0.06)))[..., None]
        for cell, cx, cy, s, k in draws:
            si = int(round(s))
            if si < 2: continue
            i = (i_anchor if cell == ANCHOR else OFF[cell] + f)
            t = cv2.resize(sq(i), (si, si), interpolation=cv2.INTER_AREA if si < 480 else cv2.INTER_CUBIC).astype(np.float32)
            if cell != ANCHOR:                            # the many: dimmed, flatter, so the one stays lit
                g = t.mean(2, keepdims=True)
                t = (t * 0.55 + g * 0.45) * 0.50
            put(pic, t, int(cx - s / 2), int(cy - s / 2), alpha=min(1.0, k * 2.5))
        # the original: Azure edge, drawn after its neighbours land (from "signed")
        if f >= 78:
            cx, cy = ax, ay
            th = max(6, int(round(side * 0.03)))
            o = int(side / 2) + th // 2 + 1
            e = e_out((f - 78) / 6)
            col = tuple(int(c * e) for c in AZ)
            cv2.rectangle(pic, (int(cx - o), int(cy - o)), (int(cx + o), int(cy + o)), col, th, lineType=cv2.LINE_AA)
    pic = grade(pic) * VIG
    pic += rngn.normal(0, 2.6, (H, W, 1)).astype(np.float32)
    cv2.imwrite(os.path.join(OUT, f'f{f:03d}.png'), np.clip(pic, 0, 255).astype(np.uint8))
    print('frame', f, flush=True)
