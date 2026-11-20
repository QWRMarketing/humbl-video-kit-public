# Film 4 hook v3 (owner kept v2 up to the cut-out freeze; new $900B beat after it), timeline 0-130 f @ 24 fps.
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

cap = cv2.VideoCapture(SRC)                               # keep only the frames the hook uses (memory)
FIRST = 520
src = {}
k = 0
while True:
    ok, fr = cap.read()
    if not ok: break
    if k >= FIRST: src[k] = fr
    k += 1
NS = k
def S(i): return src[min(NS - 1, max(FIRST, i))]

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
LIVE_DIR = os.path.join(os.path.dirname(MASK), 'live')
def men_layer(s, f=0):
    """the cut-out men: frozen until "has" (71), then alive again from the same frame (per-frame masks)"""
    M = np.float32([[s, 0, FOOT[0] - s * FOOT[0]], [0, s, FOOT[1] - s * FOOT[1]]])
    if f >= 71:
        i = FREEZE_I + (f - 71)
        while i > FREEZE_I and not os.path.exists(os.path.join(LIVE_DIR, f'm{i}.png')): i -= 1   # hold the last cut-out
        img = frame(i)
        m = cv2.imread(os.path.join(LIVE_DIR, f'm{i}.png'), cv2.IMREAD_GRAYSCALE).astype(np.float32) / 255.0
        m = cv2.GaussianBlur(m, (0, 0), 1.0)
    else:
        img, m = freeze, mask
    col = cv2.warpAffine(img, M, (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT)
    al = cv2.warpAffine(m, M, (W, H), flags=cv2.INTER_LINEAR)
    return col, al[..., None]

# ---------- the split: CELLS[n] = an n x n full-bleed mosaic, every cell its own moment of the dance ----------
rng = np.random.default_rng(5)
OFFS = {n: rng.integers(560, NS - 60, size=(n, n)) for n in (2, 7, 14)}   # (v2 mosaic, unused in v3)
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


# ---------- the counter: $4.6B -> $900B, Heros digits, serif $ (house pairing), white with the RGB fringe ----------
from PIL import Image, ImageDraw, ImageFont
HEROS = ImageFont.truetype(r"C:/Users/Asus/docu-reel/engine/public/fonts/texgyreheros-bold.otf", 420)
SERIF = ImageFont.truetype(r"C:/Users/Asus/tools/fonts/InstrumentSerif-Italic.ttf", 470)
_cache = {}
def num_img(txt):
    """RGBA-ish (rgb, alpha) of '$' + digits + 'B', tight box"""
    if txt in _cache: return _cache[txt]
    body = txt[1:]
    w1 = SERIF.getbbox("$")[2]; w2 = HEROS.getbbox(body)[2]
    Wt, Ht = int(w1 + w2 + 60), 560
    im = Image.new("L", (Wt, Ht), 0); d = ImageDraw.Draw(im)
    d.text((10, 30), "$", font=SERIF, fill=255)
    d.text((10 + w1 + 14, 50), body, font=HEROS, fill=255)
    a = np.array(im, np.float32) / 255.0
    ys, xs = np.where(a > 0.05)
    a = a[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
    _cache[txt] = a
    return a
def value(f):
    if f >= 91: return 900.0
    x = c01((f - 71) / 20.0) ** 2.2                       # accelerating, like a meter running away
    return math.exp(math.log(4.6) + (math.log(880) - math.log(4.6)) * x)
def label(v):
    return "$%.1fB" % v if v < 10 else "$%dB" % int(v)
NUM_CY = 0.235 * H                                         # behind the heads, clear of the caption band
def counter(f):
    v = value(f)
    a = num_img(label(v))
    if f >= 91:                                           # lands from oversize, decelerating
        sc = 1.0 + 0.45 * (1 - e_out((f - 91) / 5)) + 0.025 * c01((f - 97) / 32)
        sc *= 960 / num_img("$900B").shape[1]
    else:
        arrive = 1.0 + 0.8 * (1 - e_out((f - 71) / 4))
        grow = 0.42 + 0.33 * c01((f - 71) / 20) ** 1.5
        sc = arrive * grow * 960 / num_img("$900B").shape[1]
    h, w = a.shape
    M = np.float32([[sc, 0, W / 2 - sc * w / 2], [0, sc, NUM_CY - sc * h / 2]])
    al = cv2.warpAffine(a, M, (W, H), flags=cv2.INTER_LINEAR)
    speed = (value(f + 0.5) - value(f - 0.5)) / max(1.0, v)
    if 71 < f < 91 and speed > 0.05:                      # vertical smear while it runs
        k = int(min(61, 3 + speed * 90)) | 1
        al = cv2.blur(al, (1, k))
    rgb = np.ones((H, W, 3), np.float32) * 255.0
    # house fringe: red left, blue right, low alpha
    r = np.roll(al, -3, 1); b_ = np.roll(al, 3, 1)
    rgb_al = np.maximum(al, np.maximum(r, b_) * 0.55)
    rgb = rgb * al[..., None] + np.array([46, 46, 255], np.float32) * (r * (1 - al))[..., None] * 0.55           + np.array([255, 170, 30], np.float32) * (b_ * (1 - al))[..., None] * 0.55
    return rgb / np.maximum(rgb_al[..., None], 1e-3), rgb_al[..., None]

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
    else:                                                 # FREEZE world to the end: halftone rooftop, colour men
        t = f - 30
        burst = e_out((f - 103) / 7) * (1 - 0.35 * c01((f - 110) / 19))     # "billion": the dots push out
        bg = place(HT, lerp(1.0, 0.94, c01(t / 41)) + 0.13 * burst, W / 2 + 14 * c01(t / 41), H / 2 - 10 * c01(t / 41))
        s = 1.0 + 0.075 * e_out((f - 40) / 6) + 0.02 * c01((f - 46) / 25) + 0.03 * c01((f - 71) / 20)             + 0.06 * e_out((f - 103) / 6)
        col, al = men_layer(s, f)
        if f < 32:                                        # the print lands in 2 frames: flash of the live frame
            bg = bg * 0.55 + freeze * 0.45
        shadow = cv2.GaussianBlur(al[..., 0], (0, 0), 18)
        sh = np.roll(np.roll(shadow, 14, 0), 10, 1)[..., None]
        bg = bg * (1 - 0.55 * sh * c01((f - 40) / 4))
        if f >= 71:                                       # the counter, BEHIND the men
            num, na = counter(f)
            bg = bg * (1 - na) + num * na
        pic = bg * (1 - al) + col * al
        if f >= 91 and f < 97:                            # the slam: camera kick, decaying
            k = (97 - f) / 6
            pic = place(pic, 1.0 + 0.03 * k, W / 2 + 16 * k * (1 if f % 2 else -1), H / 2 - 10 * k)
        if f in (30, 40, 91, 103): split = 11
    if split: pic = rgb_split(pic, split)
    pic = grade(pic) * VIG
    pic += rngn.normal(0, 2.4, (H, W, 1)).astype(np.float32)
    cv2.imwrite(os.path.join(OUT, f'f{f:03d}.png'), np.clip(pic, 0, 255).astype(np.uint8))
    print('frame', f, flush=True)
