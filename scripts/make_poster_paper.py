"""Generate the WANTED poster's paper: an aged, folded, torn sheet (RGBA WebP),
plus a soft wall shadow for it.

    python scripts/make_poster_paper.py src/assets

writes poster-paper.webp (the sheet, transparent outside its torn edge) and
poster-shadow.webp (a small blurred shadow, scaled up in CSS). Everything is
procedural and seeded, so the output is reproducible.

Layout constants shared with Hero.jsx: the sheet is W x H, nails sit at NAILS
(fractions of W/H) and folds at FOLD_X / FOLD_Y.
"""
import math
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

W, H = 900, 1242                      # aspect 0.7246 (CSS: aspect-[900/1242])
NAILS = [(0.085, 0.042), (0.915, 0.042)]
FOLD_X = [0.5]
FOLD_Y = [0.355, 0.69]
rng = np.random.default_rng(1907)


def field(gw, gh, seed):
    """Smooth random field: a gw x gh grid of noise upscaled bicubically."""
    r = np.random.default_rng(seed).standard_normal((gh, gw)).astype(np.float32)
    im = Image.fromarray(r, mode='F').resize((W, H), Image.BICUBIC)
    return np.asarray(im)


def fbm(octaves, seed):
    out = np.zeros((H, W), np.float32)
    amp, total = 1.0, 0.0
    for i, (gw, gh) in enumerate(octaves):
        out += amp * field(gw, gh, seed + i)
        total += amp
        amp *= 0.5
    out /= total
    return out / (np.abs(out).max() + 1e-6)


def edge_profile(n, seed, margin, amp, bites):
    """Torn-edge inset along one side: low-frequency wander + fibre jitter + a few bites."""
    r = np.random.default_rng(seed)
    t = np.linspace(0, 1, n)
    prof = np.full(n, float(margin))
    for k, a in ((3, 1.0), (7, 0.55), (17, 0.3), (41, 0.18)):
        prof += amp * a * np.sin(2 * math.pi * k * t + r.uniform(0, 6.28)) / 1.6
    prof += r.normal(0, 0.9, n)                       # fibre jitter
    for _ in range(bites):                             # small tears / bites
        c, w, d = r.uniform(0.08, 0.92), r.uniform(0.012, 0.035), r.uniform(7, 16)
        prof += d * np.exp(-((t - c) / w) ** 2)
    return np.clip(prof, 2, None)


# ---- torn outline as functions of position ---------------------------------
top = edge_profile(W, 11, 10, 5.5, 2)
bot = edge_profile(W, 12, 12, 7.5, 3)
lef = edge_profile(H, 13, 9, 5.0, 2)
rig = edge_profile(H, 14, 10, 6.0, 2)
# bottom-right corner has lost a chunk
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
corner = np.clip(((xx - (W - 70)) + (yy - (H - 58))) * 0.9, 0, None)

d_top = yy - top[None, :]
d_bot = (H - 1 - bot[None, :]) - yy
d_lef = xx - lef[:, None]
d_rig = (W - 1 - rig[:, None]) - xx
d_cor = 30 - corner + 4 * field(60, 80, 5)          # ragged, not a straight cut
dist = np.minimum.reduce([d_top, d_bot, d_lef, d_rig, d_cor])   # >0 inside, px to the edge
alpha = np.clip(dist + 0.5, 0, 1)

# ---- paper colour ----------------------------------------------------------
light = np.array([243, 229, 192], np.float32)
mid = np.array([226, 203, 153], np.float32)
dark = np.array([150, 104, 54], np.float32)

mott = fbm([(4, 6), (9, 12), (19, 26), (41, 56)], 3)            # large mottling
blot = fbm([(7, 9), (15, 20)], 21)                               # tea-coloured blotches
t = 0.42 + 0.22 * mott + 0.10 * np.clip(blot, 0, None)
# light falls from the top left
t += 0.10 * ((xx / W) * 0.6 + (yy / H) * 0.4) - 0.05
t = np.clip(t, 0, 1)[..., None]
rgb = light * (1 - t) + mid * t

# burnt, darkened edges (noisy width)
edge_noise = fbm([(12, 16), (30, 42)], 40)
burn_w = 40 + 26 * edge_noise
burn = np.exp(-np.clip(dist, 0, None) / np.clip(burn_w, 8, None))
burn = (burn * (0.75 + 0.25 * edge_noise))[..., None]
rgb = rgb * (1 - 0.74 * burn) + dark * (0.74 * burn)
rim = np.exp(-np.clip(dist, 0, None) / 2.2)[..., None]
rgb = rgb * (1 - 0.35 * rim) + np.array([110, 72, 34], np.float32) * (0.35 * rim)

# stains with darker drying rings
for cx, cy, rx, ry, s in [(0.78, 0.18, 70, 58, 0.06), (0.2, 0.82, 95, 80, 0.05), (0.62, 0.9, 50, 42, 0.07), (0.12, 0.3, 40, 52, 0.05)]:
    cx, cy = cx * W, cy * H
    n = 1 + 0.12 * field(10, 12, int(cx + cy))
    r = np.sqrt(((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2) / n
    inside = np.clip(1 - r, 0, 1) ** 0.6 * s
    ring = np.exp(-((r - 1) / 0.035) ** 2) * s * 1.6
    k = (inside + ring)[..., None]
    rgb = rgb * (1 - k) + dark * k

# foxing: small rust-brown specks
fox = np.zeros((H, W), np.float32)
for _ in range(90):
    x, y = rng.uniform(0, W), rng.uniform(0, H)
    rr = rng.uniform(1.2, 5.5)
    fox += rng.uniform(0.05, 0.22) * np.exp(-(((xx - x) ** 2 + (yy - y) ** 2) / (2 * rr * rr)))
fox = np.clip(fox, 0, 0.35)[..., None]
rgb = rgb * (1 - fox) + np.array([140, 84, 36], np.float32) * fox

# fold creases: dark crease line, light ridge beside it, panel shading, abrasion
abr = fbm([(30, 40), (80, 110)], 77)
for fx in FOLD_X:
    x0 = fx * W
    d = xx - x0
    crease = np.exp(-(d / 1.1) ** 2) * 0.16 + np.exp(-((d - 2.2) / 1.4) ** 2) * -0.10
    shade = np.where(d > 0, np.exp(-d / 60) * 0.035, 0)
    wear = np.exp(-(d / 5) ** 2) * np.clip(abr, 0, None) * -0.08
    k = (crease + shade + wear)[..., None]
    rgb = rgb * (1 - k)
for fy in FOLD_Y:
    y0 = fy * H
    d = yy - y0
    crease = np.exp(-(d / 1.1) ** 2) * 0.15 + np.exp(-((d - 2.2) / 1.4) ** 2) * -0.09
    shade = np.where(d < 0, np.exp(d / 70) * 0.03, 0)
    wear = np.exp(-(d / 5) ** 2) * np.clip(abr, 0, None) * -0.07
    k = (crease + shade + wear)[..., None]
    rgb = rgb * (1 - k)

# rust halos and puckering around the nail holes
for nx, ny in NAILS:
    cx, cy = nx * W, ny * H
    r = np.sqrt((xx - cx) ** 2 + (yy - cy) ** 2)
    halo = (np.exp(-r / 16) * 0.32 + np.exp(-r / 45) * 0.08)[..., None]
    rgb = rgb * (1 - halo) + np.array([120, 62, 22], np.float32) * halo
    ang = np.arctan2(yy - cy, xx - cx)
    pucker = np.cos(ang * 5 + 0.7) * np.exp(-r / 38) * np.clip((r - 10) / 10, 0, 1) * 0.05
    rgb = rgb * (1 - pucker[..., None])

# fine grain (kept gentle so the WebP stays small)
grain = rng.normal(0, 1, (H, W)).astype(np.float32)
grain = (4 * grain + np.roll(grain, 1, 0) + np.roll(grain, -1, 0) + np.roll(grain, 1, 1) + np.roll(grain, -1, 1)) / 8  # soften
rgb *= (1 + 0.035 * grain)[..., None]

img = Image.fromarray(np.clip(rgb, 0, 255).astype(np.uint8), 'RGB')

# paper fibres
fib = Image.new('RGBA', (W, H), (0, 0, 0, 0))
dr = ImageDraw.Draw(fib)
for _ in range(1400):
    x, y = rng.uniform(0, W), rng.uniform(0, H)
    ln, a = rng.uniform(5, 22), rng.uniform(0, math.pi)
    pts = [(x, y)]
    for s in range(4):
        a += rng.normal(0, 0.35)
        x, y = x + math.cos(a) * ln / 4, y + math.sin(a) * ln / 4
        pts.append((x, y))
    col = (255, 248, 226, int(rng.uniform(25, 60))) if rng.random() < 0.55 else (110, 70, 30, int(rng.uniform(14, 34)))
    dr.line(pts, fill=col, width=1)
fib = fib.filter(ImageFilter.GaussianBlur(0.4))
img = Image.alpha_composite(img.convert('RGBA'), fib)

img.putalpha(Image.fromarray((alpha * 255).astype(np.uint8), 'L'))

out = Path(sys.argv[1] if len(sys.argv) > 1 else '.')
img.save(out / 'poster-paper.webp', 'WEBP', quality=80, method=6, alpha_quality=90)

# ---- wall shadow: blurred silhouette on a padded canvas ---------------------
PAD = 0.12                                  # padding on each side, as a fraction of W
pw, ph = int(W * (1 + 2 * PAD)), int(H + 2 * PAD * W)
sh = Image.new('L', (pw, ph), 0)
sil = Image.fromarray((alpha * 255).astype(np.uint8), 'L')
sh.paste(sil, (int(PAD * W), int(PAD * W + 0.018 * H)))     # dropped a little
sh = sh.resize((pw // 6, ph // 6), Image.BILINEAR).filter(ImageFilter.GaussianBlur(5))
shadow = Image.new('RGBA', sh.size, (38, 20, 6, 0))
shadow.putalpha(sh.point(lambda v: int(v * 0.55)))
shadow.save(out / 'poster-shadow.webp', 'WEBP', quality=70, method=6)
print('paper', (out / 'poster-paper.webp').stat().st_size, 'shadow', (out / 'poster-shadow.webp').stat().st_size,
      'shadow box pad', PAD, 'top offset px', 0.018 * H)
