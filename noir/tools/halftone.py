"""Halftone duotone cut-out (editorial print look). Input: a cut-out PNG with alpha. Output: dots in one ink colour on
transparent, keeping the cut-out's silhouette. Usage: halftone.py in.png out.png [hex=#2E86FF] [cell=9] [angle=45] [crop=x0,y0,x1,y1]"""
import sys, math
from PIL import Image, ImageDraw, ImageOps, ImageFilter
src, dst = sys.argv[1], sys.argv[2]
ink = sys.argv[3] if len(sys.argv) > 3 else "#2E86FF"
cell = int(sys.argv[4]) if len(sys.argv) > 4 else 9
ang = float(sys.argv[5]) if len(sys.argv) > 5 else 45
im = Image.open(src).convert("RGBA")
if len(sys.argv) > 6:
    x0, y0, x1, y1 = [int(v) for v in sys.argv[6].split(",")]; im = im.crop((x0, y0, x1, y1))
if im.width > 1400: im = im.resize((1400, int(im.height * 1400 / im.width)), Image.LANCZOS)
alpha = im.split()[3]
g = ImageOps.autocontrast(ImageOps.grayscale(im.convert("RGB")), cutoff=1)
g = ImageOps.equalize(g).filter(ImageFilter.UnsharpMask(2, 140, 2)).point(lambda v: int(255 * (v / 255) ** 1.35))
W, H = g.size; S = 3  # supersample
out = Image.new("L", (W * S, H * S), 0); d = ImageDraw.Draw(out)
ca, sa = math.cos(math.radians(ang)), math.sin(math.radians(ang)); R = int(math.hypot(W, H))
for gy in range(-R, R, cell):
    for gx in range(-R, R, cell):
        x = gx * ca - gy * sa + W / 2; y = gx * sa + gy * ca + H / 2
        if not (0 <= x < W and 0 <= y < H) or alpha.getpixel((int(x), int(y))) < 128: continue
        dark = 1 - g.getpixel((int(x), int(y))) / 255
        r = cell * 0.72 * math.sqrt(dark)
        if r > 0.4: d.ellipse([(x - r) * S, (y - r) * S, (x + r) * S, (y + r) * S], fill=255)
mask = out.resize((W, H), Image.LANCZOS)
col = Image.new("RGBA", (W, H), ink); col.putalpha(Image.composite(mask, Image.new("L", (W, H), 0), alpha))
col.save(dst); print(dst, col.size)
