# Film 4 hook v2 (owner: "clean minimal and crazy motion over it"), timeline 0-130 f @ 24 fps.
# Footage stays full-bleed the whole time; the motion happens ON it. No text (captions carry the words).
#   0-13   "A company that"      the rooftop DJs, full frame, slow push
#   14-29  "took in"             cut on "took" to the fingers-up peak; step punch-in on "in" (18)
#   30-70  "$4.6 billion last year"  FREEZE: the two men stay in colour, the rooftop behind them prints into
#                                     Azure halftone; on "billion" (40) they pop forward; slow parallax after
#   71-89  "has signed up for"   unfreeze from the same frame; hard step punch-ins on signed/up/for (78/83/87)
#   90-129 "$900 billion"        the frame splits edge to edge: 1 -> 2x2 (91) -> 7x7 (97) -> 14x14 = 196 (103)
# usage: python -I hook2.py <short.mp4> <freeze_mask.png> <outdir> [--still 5,45,...]
import sys, os, math
import numpy as np, cv2

SRC, MASK, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
STILLS = [int(x) for x in sys.argv[sys.argv.index('--still') + 1].split(',')] if '--still' in sys.argv else None
os.makedirs(OUT, exist_ok=True)
W, H, N = 1080, 1920, 130
SW, SH = 480, 854
AZ = np.array([255, 134, 46], np.float32)                 # #2E86FF in BGR
INK = np.array([9, 10, 11], np.float32)                   # founded black

cap = cv2.VideoCapture(SRC)
src = []
while True:
    ok, fr = cap.read()
    if not ok: break
    src.append(fr)
NS = len(src)
def S(i): return src[min(NS - 1, max(0, i))]

def c01(x): return min(1.0, max(0.0, x))
def e_out(x): x = c01(x); return 1 - (1 - x) ** 4
def lerp(a, b, t): return a + (b - a) * t

def frame(i, zoom=1.0, fx=540.0, fy=860.0):
    """full-bleed frame i, zoomed about the focal point (fx, fy) in output px"""
    s = W / SW * zoom
    # the focal point stays put: out = (src - c) * s + c_out, with c chosen so (fx,fy) maps from its unzoomed source
    sx, sy = fx / (W / SW), fy / (W / SW)
    M = np.float32([[s, 0, fx - s * sx], [0, s, fy - s * sy]])
    return cv2.warpAffine(S(i), M, (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT).astype(np.float32)

def rgb_split(img, px):
    out = img.copy()
    out[..., 2] = np.roll(img[..., 2], px, axis=1)
    out[..., 0] = np.roll(img[..., 0], -px, axis=1)
    return out

# ---------- the freeze: halftone rooftop + colour cut-out ----------
FREEZE_I = 582
freeze = frame(FREEZE_I)
mask = cv2.imread(MASK, cv2.IMREAD_GRAYSCALE).astype(np.float32) / 255.0
mask = cv2.GaussianBlur(mask, (0, 0), 1.0)
def halftone_bg(img, cell=15, scale=1.12):
    """Azure dots on founded black; dot area follows brightness (screen print on black)"""
    BW, BH = int(W * scale), int(H * scale)
    g = cv2.cvtColor(cv2.resize(img.astype(np.uint8), (BW, BH)), cv2.COLOR_BGR2GRAY).astype(np.float32) / 255.0
    g = np.clip((g - 0.12) / 0.8, 0, 1) ** 1.25
    SS = 3
    can = np.zeros((BH * SS, BW * SS), np.uint8)
    ang = math.radians(45); ca, sa = math.cos(ang), math.sin(ang)
    R = int(math.hypot(BW, BH))
    for gy in range(-R, R, cell):
        for gx in range(-R, R, cell):
            x = gx * ca - gy * sa + BW / 2; y = gx * sa + gy * ca + BH / 2
            if not (0 <= x < BW and 0 <= y < BH): continue
            r = cell * 0.62 * math.sqrt(g[int(y), int(x)])
            if r > 0.6: cv2.circle(can, (int(x * SS), int(y * SS)), int(r * SS), 255, -1, lineType=cv2.LINE_AA)
    m = cv2.resize(can, (BW, BH), interpolation=cv2.INTER_AREA).astype(np.float32)[..., None] / 255.0
    return INK * (1 - m) + AZ * m
HT = halftone_bg(freeze)                                 # 1.12x canvas, drifts behind the men
def place(img, s, cx, cy):
    """scale an image about its centre and place its centre at (cx, cy) on the output"""
    h, w = img.shape[:2]
    M = np.float32([[s, 0, cx - s * w / 2], [0, s, cy - s * h / 2]])
    return cv2.warpAffine(img, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
FOOT = (540.0, 1560.0)                                    # the men pop forward about their waistline at the decks
def men_layer(s):
    M = np.float32([[s, 0, FOOT[0] - s * FOOT[0]], [0, s, FOOT[1] - s * FOOT[1]]])
    col = cv2.warpAffine(freeze, M, (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT)
    al = cv2.warpAffine(mask, M, (W, H), flags=cv2.INTER_LINEAR)
    return col, al[..., None]

# ---------- the split: CELLS[n] = an n x n full-bleed mosaic, every cell its own moment of the dance ----------
rng = np.random.default_rng(5)
OFFS = {n: rng.integers(560, NS - 60, size=(n, n)) for n in (2, 7, 14)}
def mosaic(n, f, drift):
    cw, ch = W / n, H / n
    out = np.zeros((H, W, 3), np.float32)
    for r in range(n):
        for c in range(n):
            i = int(OFFS[n][r, c]) + f
            x0, y0 = int(round(c * cw)), int(round(r * ch))
            x1, y1 = int(round((c + 1) * cw)), int(round((r + 1) * ch))
            out[y0:y1, x0:x1] = cv2.resize(S(i), (x1 - x0, y1 - y0), interpolation=cv2.INTER_AREA)
    if drift != 1.0:
        out = place(out, drift, W / 2, H / 2)
    return out

def grade(img):
    x = img / 255.0
    x = 0.04 + np.clip(x, 0, 1) ** 1.05 * 0.88
    x[..., 2] *= 1.03; x[..., 0] *= 0.96
    return x * 255.0
yy = (np.arange(H, dtype=np.float32)[:, None] / H - 0.45) / 0.7
xx = (np.arange(W, dtype=np.float32)[None, :] / W - 0.5) / 0.8
VIG = (1 - 0.45 * np.clip(xx ** 2 + yy ** 2, 0, 1) ** 1.5)[..., None]

STEP = {78: 1.12, 83: 1.26, 87: 1.42}
rngn = np.random.default_rng(3)
frames = STILLS if STILLS is not None else range(N)
for f in frames:
    split = 0
    if f < 14:                                            # "A company that"
        pic = frame(624 + f, 1.0 + 0.035 * f / 14)
    elif f < 30:                                          # "took in": cut on took, step punch on in
        z = 1.05 if f < 18 else 1.24 + 0.02 * (f - 18) / 12
        pic = frame(566 + (f - 14), z, 540, 760)
        if f == 18: split = 10
    elif f < 71:                                          # FREEZE: colour men over an Azure halftone rooftop
        t = f - 30
        bg = place(HT, lerp(1.0, 0.94, t / 41) * (1 / 1.12) * 1.12, W / 2 + 14 * t / 41, H / 2 - 10 * t / 41)
        s = 1.0 + 0.075 * e_out((f - 40) / 6) + 0.02 * c01((f - 46) / 25)
        col, al = men_layer(s)
        if f < 32:                                        # the print lands in 2 frames: flash of the live frame
            bg = bg * 0.55 + freeze * 0.45
        shadow = cv2.GaussianBlur(al[..., 0], (0, 0), 18)
        sh = np.roll(np.roll(shadow, 14, 0), 10, 1)[..., None]
        pic = bg * (1 - 0.55 * sh * c01((f - 40) / 4)) * (1 - al) + col * al
        if f == 30 or f == 40: split = 9
    elif f < 91:                                          # unfreeze from the same frame; hard step punch-ins
        z = 1.0
        for k, v in STEP.items():
            if f >= k: z = v
        pic = frame(FREEZE_I + (f - 71), z, 540, 780)
        if f in STEP: split = 10
    else:                                                 # "$900 billion": the frame splits edge to edge
        n = 2 if f < 97 else (7 if f < 103 else 14)
        drift = 1.0 + (0.06 * c01((f - 103) / 26) if n == 14 else 0.0)
        pic = mosaic(n, f, drift)
        pic *= 0.80 if n == 2 else (0.70 if n == 7 else 0.64)   # the busier it gets, the lower it sits under the captions
        if f in (91, 97, 103): split = 12
    if split: pic = rgb_split(pic, split)
    pic = grade(pic) * VIG
    pic += rngn.normal(0, 2.4, (H, W, 1)).astype(np.float32)
    cv2.imwrite(os.path.join(OUT, f'f{f:03d}.png'), np.clip(pic, 0, 255).astype(np.uint8))
    print('frame', f, flush=True)
