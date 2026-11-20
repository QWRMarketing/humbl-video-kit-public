# "It sells thinking, metered by the token."  (Film 4, timeline 767-822 f, 24 fps)
# A real kWh meter (CC0: "The South Eastern Electricity Board electricity meter", Wikimedia Commons) in shallow focus.
#   767-775  dark, out of focus, camera already pushing in
#   775      rack focus onto the counter on "thinking"
#   789      0.1 drum (Azure) rolls 9 -> 0 and carries the 1s drum 8 -> 9     ("metered")
#   797      0.1 drum 0 -> 1                                                  ("by")
#   802      0.1 drum 1 -> 2, the Azure panel breathes once                   ("token.")
#   -> 822   hold, slow drift (one living thing)
# Every digit is cut from the photo's own drums (no typeset glyphs). Printed labels are inpainted away.
# usage: python -I meter.py <src.jpg> <outdir> [--still f1,f2,...]
import sys, os, math
import numpy as np, cv2

SRC, OUT = sys.argv[1], sys.argv[2]
STILLS = None
if '--still' in sys.argv:
    STILLS = [int(x) for x in sys.argv[sys.argv.index('--still') + 1].split(',')]
os.makedirs(OUT, exist_ok=True)
W, H, N = 1080, 1920, 60          # render 60 f, timeline uses 55 (767-822)
F_THINK, F_MET, F_BY, F_TOK = 8, 22, 30, 35   # word onsets relative to 767
AZURE = np.array([0x2E, 0x86, 0xFF], np.float32) / 255.0

img = cv2.imread(SRC, cv2.IMREAD_COLOR)[:, :, ::-1].astype(np.float32) / 255.0   # RGB 0..1, 1920x2560
lum = lambda a: a[..., 0] * 0.299 + a[..., 1] * 0.587 + a[..., 2] * 0.114

# ---------- 1. clean the face: inpaint printed labels (dark print on the grey face) ----------
def inpaint_rects(a, rects, thr=0.10):
    m = np.zeros(a.shape[:2], np.uint8)
    L = lum(a)
    for (x0, y0, x1, y1) in rects:
        sub = L[y0:y1, x0:x1]
        med = np.median(sub)
        red = (a[y0:y1, x0:x1, 0] > a[y0:y1, x0:x1, 1] * 1.25)
        m[y0:y1, x0:x1] = ((sub < med - thr) | red).astype(np.uint8) * 255
    m = cv2.dilate(m, np.ones((5, 5), np.uint8))
    u8 = (np.clip(a, 0, 1) * 255).astype(np.uint8)
    out = cv2.inpaint(u8, m, 6, cv2.INPAINT_TELEA)
    return out.astype(np.float32) / 255.0
LABELS = [(612, 1104, 1085, 1166),   # 10000 1000 100 10 1 0.1
          (1112, 1015, 1200, 1070),  # LOW
          (1110, 1195, 1260, 1255),  # NORMAL
          (840, 1268, 1010, 1310),   # kWh
          (700, 850, 1260, 905)]     # maker / made-in line above the counters
img = inpaint_rects(img, LABELS)
# the C96H sticker and everything below the disc slot sits far out of focus; flatten the sticker so no type survives
sx0, sy0, sx1, sy1 = 580, 1320, 760, 1420
img[sy0:sy1, sx0:sx1] = cv2.GaussianBlur(img[sy0:sy1, sx0:sx1], (0, 0), 14) * 0.55

# ---------- 2. colour: one Azure thing (the top 0.1 panel); everything else red-free ----------
def recolor(a, rect, to_azure):
    x0, y0, x1, y1 = rect
    s = a[y0:y1, x0:x1]
    r, g, b = s[..., 0], s[..., 1], s[..., 2]
    red = np.clip((r - np.maximum(g, b)) / 0.25, 0, 1)[..., None]       # soft red mask
    L = lum(s)[..., None]
    if to_azure:
        tgt = (AZURE[None, None, :] * 0.86 + 0.14 * L) * np.clip(L / 0.50, 0.25, 1.35)
    else:
        tgt = np.repeat(L * 0.8, 3, axis=2)
    a[y0:y1, x0:x1] = s * (1 - red) + tgt * red
TOP_PANEL = (1004, 996, 1112, 1106)
recolor(img, TOP_PANEL, True)
recolor(img, (1004, 1166, 1112, 1280), False)
# any other red in the frame (cables etc.) -> grey
L = lum(img)[..., None]
redm = np.clip((img[..., 0] - np.maximum(img[..., 1], img[..., 2])) / 0.25, 0, 1)[..., None]
redm[TOP_PANEL[1]:TOP_PANEL[3], TOP_PANEL[0]:TOP_PANEL[2]] = 0
img = img * (1 - redm) + np.repeat(L, 3, axis=2) * redm

# ---------- 3. drums: hand-measured windows and glyph boxes (source px, 1920x2560) ----------
def glyph(x0, y0, x1, y1, pad=3):
    """alpha of a white drum glyph keyed off the drum black"""
    t = lum(img[y0 - pad:y1 + pad, x0 - pad:x1 + pad])
    al = np.clip((t - 0.30) / 0.28, 0, 1)
    return cv2.GaussianBlur(al, (0, 0), 0.5)
def fit(al, h):
    k = h / al.shape[0]
    return np.clip(cv2.resize(al, None, fx=k, fy=k, interpolation=cv2.INTER_CUBIC), 0, 1)
GH = 54   # glyph tile height incl. pad (the 0.1 drum's 9 is 48 px of ink)
G9_TENTH = glyph(1027, 1032, 1052, 1080)
G8_ONES = glyph(954, 1030, 978, 1077)
G9 = glyph(884, 1031, 908, 1079)
G7 = glyph(655, 1031, 677, 1079)
G0 = glyph(723, 1198, 750, 1242)
G1 = glyph(882, 1198, 896, 1243)
G2 = glyph(953, 1198, 976, 1243)
G8 = G8_ONES
# tiles listed from k=-1 (the digit just above, partly visible as in the photo) upward
TENTH = [fit(G8, GH), fit(G9_TENTH, GH), fit(G0, GH), fit(G1, GH), fit(G2, GH)]
ONES = [fit(G7, GH), fit(G8_ONES, GH), fit(G9, GH)]
WIN_TENTH = (1021, 1019, 1075, 1086, 1039.5)   # x0,y0,x1,y1, glyph column centre x
WIN_ONES = (951, 1015, 989, 1089, 966.0)
GLYPH_CY = {WIN_TENTH: 1056.0, WIN_ONES: 1053.5}
PITCH = 53.0

def _face(win):
    x0, y0, x1, y1, _ = win
    M = 6
    crop = img[y0 - M:y1 + M, x0 - M:x1 + M]
    al = np.clip((lum(crop) - 0.30) / 0.28, 0, 1)
    mask = np.zeros(al.shape, np.uint8)
    mask[M:-M, M:-M] = (al[M:-M, M:-M] > 0.08).astype(np.uint8) * 255
    mask = cv2.dilate(mask, np.ones((5, 5), np.uint8))
    u8 = (np.clip(crop, 0, 1) * 255).astype(np.uint8)
    face = cv2.inpaint(u8, mask, 5, cv2.INPAINT_TELEA).astype(np.float32) / 255.0
    ink = crop[al > 0.85].mean(0) if (al > 0.85).sum() > 20 else np.array([0.8, 0.78, 0.74], np.float32)
    return face[M:-M, M:-M], ink.astype(np.float32)
FACES = {}

def drum_layer(win, tiles, p, speed, ticks=None):
    x0, y0, x1, y1, gcx = win
    ww, wh = x1 - x0, y1 - y0
    if win not in FACES:
        FACES[win] = _face(win)
    face, ink = FACES[win]
    alpha = np.zeros((wh, ww), np.float32)
    cyw = GLYPH_CY[win] - y0
    for i, t in enumerate(tiles):
        k = i - 1
        th, tw = t.shape
        gy = int(round(cyw - th / 2 + (k - p) * PITCH))
        gx = int(round(gcx - x0 - tw / 2))
        ys0, ys1 = max(0, gy), min(wh, gy + th)
        xs0, xs1 = max(0, gx), min(ww, gx + tw)
        if ys1 > ys0 and xs1 > xs0:
            alpha[ys0:ys1, xs0:xs1] = np.maximum(alpha[ys0:ys1, xs0:xs1], t[ys0 - gy:ys1 - gy, xs0 - gx:xs1 - gx])
    if ticks is not None:                                                # graduations roll with the drum
        tx0, tile = ticks
        per = tile.shape[0]
        off = int(round(p * PITCH)) % per
        reps = np.concatenate([tile] * (wh // per + 3), 0)[off:off + wh]
        tw_ = min(tile.shape[1], ww - tx0)
        alpha[:, tx0:tx0 + tw_] = np.maximum(alpha[:, tx0:tx0 + tw_], reps[:, :tw_])
    if speed > 0.02:                                                     # vertical motion blur while rolling
        kk = int(min(41, 1 + speed * PITCH * 0.5)) | 1
        alpha = cv2.blur(alpha, (1, kk))
    yy = np.linspace(-1, 1, wh)[:, None, None]
    shade = 1 - 0.55 * np.abs(yy) ** 2.2                                 # ink falls off over the curve of the drum
    a3 = alpha[..., None]
    return (x0, y0, x1, y1), face * (1 - a3) + ink[None, None, :] * shade * a3

_tk = lum(img[1022:1086, 1054:1067])
_tal = np.clip((_tk - 0.30) / 0.28, 0, 1)
_prof = _tal.mean(1) - _tal.mean()
_ac = [float(np.dot(_prof[:-s], _prof[s:])) for s in range(4, 9)]
_per = 4 + int(np.argmax(_ac))
TICKS = (1054 - 1021, _tal[8:8 + _per * 2])

# ---------- 4. timing ----------
def ease_out(x):  # land decelerates (motionmaxxing: most travel early, long tail, no bounce)
    x = min(1, max(0, x)); return 1 - (1 - x) ** 4
def ease_io(x):
    x = min(1, max(0, x)); return x * x * (3 - 2 * x)
ROLL = 5
def tenth_pos(f):
    p = 0.0
    for i, s in enumerate((F_MET, F_BY, F_TOK)):
        p += ease_out((f - s) / ROLL)
    return p
def ones_pos(f):
    return ease_out((f - F_MET) / ROLL)

# ---------- 5. camera + focus ----------
STRIP_CX, STRIP_CY = 850.0, 1050.0
def cam(f):
    s = 2.15 + (3.0 - 2.15) * ease_io(f / 40.0) + 0.004 * max(0, f - 40)
    cx = 985 + 12 * ease_io(f / 59.0)
    out_y = H * 0.335                                                    # counter row sits at 33.5 % H (caption band clear)
    cy = STRIP_CY + (H / 2 - out_y) / s
    return s, cx, cy

def warp(a, s, cx, cy, interp=cv2.INTER_LANCZOS4):
    M = np.float32([[s, 0, W / 2 - s * cx], [0, s, H / 2 - s * cy]])
    return cv2.warpAffine(a, M, (W, H), flags=interp, borderMode=cv2.BORDER_REFLECT)

# depth-of-field mask in source space: sharp band around the top counter row
yy = np.arange(img.shape[0], dtype=np.float32)[:, None]
xx = np.arange(img.shape[1], dtype=np.float32)[None, :]
band = np.clip(1 - (np.abs(yy - 1052) - 44) / 55, 0, 1) * np.clip(1 - (np.abs(xx - 900) - 260) / 110, 0, 1)
band = band.astype(np.float32)

rng = np.random.default_rng(7)
frames = STILLS if STILLS is not None else range(N)
for f in frames:
    a = img.copy()
    p, p1 = tenth_pos(f), ones_pos(f)
    dp = tenth_pos(f + 0.5) - tenth_pos(f - 0.5)
    dp1 = ones_pos(f + 0.5) - ones_pos(f - 0.5)
    (x0, y0, x1, y1), rgb = drum_layer(WIN_TENTH, TENTH, p, abs(dp), TICKS)
    a[y0:y1, x0:x1] = rgb
    (x0, y0, x1, y1), rgb = drum_layer(WIN_ONES, ONES, p1, abs(dp1))
    a[y0:y1, x0:x1] = rgb
    # "token." -> the Azure panel breathes once (lift 0 -> 14 % -> 0 over ~10 f)
    if f >= F_TOK:
        k = math.sin(min(1, (f - F_TOK) / 10) * math.pi) * 0.14
        X0, Y0, X1, Y1 = TOP_PANEL
        sub = a[Y0:Y1, X0:X1]
        az = np.clip((sub[..., 2] - sub[..., 0]) / 0.3, 0, 1)[..., None]
        a[Y0:Y1, X0:X1] = sub * (1 + k * az)
    s, cx, cy = cam(f)
    sharp = warp(a, s, cx, cy)
    sharp = np.clip(sharp * 1.35 - cv2.GaussianBlur(sharp, (0, 0), 2.0) * 0.35, 0, 1)
    m = warp(band, s, cx, cy, cv2.INTER_LINEAR)[..., None]
    soft = cv2.GaussianBlur(sharp, (0, 0), 15)
    pic = sharp * m + soft * (1 - m)
    # out of focus = darker and flatter, so the white captions stay the brightest thing
    Lp = lum(pic)[..., None]
    pic = pic * (0.30 + 0.70 * m)
    pic = pic * (0.55 + 0.45 * m) + Lp * (0.45 - 0.45 * m) * (0.38 + 0.62 * m)
    # rack focus: everything soft until "thinking", then snaps in (most travel in the first frames)
    r = 11 * (1 - ease_out((f - F_THINK + 1) / 6))
    if r > 0.3:
        pic = cv2.GaussianBlur(pic, (0, 0), r)
    # founded grade: warm low-key, blacks lifted ~0.06, highlights held ~0.68
    pic = 0.055 + np.clip(pic, 0, 1) ** 1.08 * 0.66
    pic[..., 0] *= 1.035; pic[..., 2] *= 0.93
    vy = (np.arange(H, dtype=np.float32)[:, None] / H - 0.40) / 0.62
    vx = (np.arange(W, dtype=np.float32)[None, :] / W - 0.5) / 0.75
    pic *= (1 - 0.55 * np.clip(vx ** 2 + vy ** 2, 0, 1) ** 1.3)[..., None]
    pic += rng.normal(0, 0.011, (H, W, 1)).astype(np.float32)
    out = (np.clip(pic, 0, 1) * 255 + 0.5).astype(np.uint8)[:, :, ::-1]
    cv2.imwrite(os.path.join(OUT, f'f{f:03d}.png'), out)
    print('frame', f, 'p=%.2f' % p, flush=True)
