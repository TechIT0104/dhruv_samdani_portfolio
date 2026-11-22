"""Generate a seamless old sea-chart (portolan) background tile as SVG.

Usage (from the repo root):
    python scripts/make_chart.py src/assets/chart.svg            # day chart (Base gear)
    python scripts/make_chart.py src/assets/chart-night.svg --night   # night chart (Gear 5)

Wind roses with fading rhumb lines (ink / blue / red, the portolan colour code),
islands with depth contours, a dotted voyage route and sea names; the night
chart is drawn in moonlit lavender and adds stars.
Every element that can cross the tile edge is drawn at all 9 wrap offsets,
so the tile repeats without visible seams.

Rhumb lines fade with a radial-gradient *stroke* rather than a mask: masks force
an offscreen layer per rose and made scrolling janky; gradients are free.
"""
import math
import random
import sys

NIGHT = '--night' in sys.argv
W, H = 1600, 2000
if NIGHT:
    INK, BLUE, RED = '#e9e2ff', '#9d86ff', '#ff6f91'
    PAPER, LAND = '#140d26', '#2c2158'
    LINE_OP = {'ink': 0.10, 'blue': 0.13, 'red': 0.09}
else:
    INK, BLUE, RED = '#3a2614', '#1f7fb5', '#d7263d'
    PAPER, LAND = '#f4e8cc', '#dcc48e'
    LINE_OP = {'ink': 0.13, 'blue': 0.12, 'red': 0.09}
random.seed(1907)

roses = [(330, 430), (1290, 1090), (560, 1730)]
islands = [(1170, 330, 78), (190, 1190, 92), (1430, 1760, 58), (930, 1430, 46), (760, 150, 40)]
route = [(190, 1190), (560, 1000), (930, 1430), (1290, 1640), (1430, 1760)]
labels = [
    ('East Blue', 430, 900, -6),
    ('Grand Line', 980, 640, -9),
    ('Calm Belt', 1120, 1260, 4),
    ('New World', 300, 1560, -4),
    ('Reverse Mountain', 1060, 90, 0),
]

OFFS = [(dx, dy) for dx in (-W, 0, W) for dy in (-H, 0, H)]
out = []
a = out.append

a(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">')

# ---- rhumb lines: one path per colour per rose copy, stroked with a fading radial gradient ----
L = 1350
defs, paths = [], []
for ri, (rx, ry) in enumerate(roses):
    for oi, (dx, dy) in enumerate(OFFS):
        cx, cy = rx + dx, ry + dy
        if cx + L < 0 or cx - L > W or cy + L < 0 or cy - L > H:
            continue  # this copy cannot reach the tile
        groups = {'ink': [], 'blue': [], 'red': []}
        for k in range(32):
            ang = math.radians(k * 11.25)
            x2, y2 = cx + L * math.cos(ang), cy + L * math.sin(ang)
            key = 'ink' if k % 4 == 0 else 'blue' if k % 2 == 0 else 'red'
            groups[key].append(f'M{cx:.0f} {cy:.0f}L{x2:.0f} {y2:.0f}')
        for key, col in (('ink', INK), ('blue', BLUE), ('red', RED)):
            gid = f'g{ri}{oi}{key[0]}'
            op = LINE_OP[key]
            defs.append(
                f'<radialGradient id="{gid}" gradientUnits="userSpaceOnUse" cx="{cx}" cy="{cy}" r="{L}">'
                f'<stop offset="0" stop-color="{col}" stop-opacity="{op}"/>'
                f'<stop offset=".55" stop-color="{col}" stop-opacity="{op * 0.55:.3f}"/>'
                f'<stop offset="1" stop-color="{col}" stop-opacity="0"/></radialGradient>'
            )
            paths.append(f'<path d="{"".join(groups[key])}" stroke="url(#{gid})" stroke-width="1" fill="none"/>')
a('<defs>' + ''.join(defs) + '</defs>')
out.extend(paths)


def rose_emblem(cx, cy):
    s = [f'<g transform="translate({cx} {cy})" opacity="{0.24 if NIGHT else 0.2}">']
    s.append(f'<circle r="58" fill="none" stroke="{INK}" stroke-width="1.2"/>')
    s.append(f'<circle r="52" fill="none" stroke="{INK}" stroke-width=".6" stroke-dasharray="2 4"/>')
    # 16-point star: 4 long, 4 medium, 8 short
    for k in range(16):
        ang = math.radians(k * 22.5 - 90)
        r = 84 if k % 4 == 0 else 56 if k % 2 == 0 else 34
        w = 11 if k % 4 == 0 else 8 if k % 2 == 0 else 5
        tip = (r * math.cos(ang), r * math.sin(ang))
        l = (w * math.cos(ang - math.pi / 2), w * math.sin(ang - math.pi / 2))
        rr = (w * math.cos(ang + math.pi / 2), w * math.sin(ang + math.pi / 2))
        fill = INK if k % 2 == 0 else PAPER
        s.append(f'<path d="M{l[0]:.1f} {l[1]:.1f} L{tip[0]:.1f} {tip[1]:.1f} L{rr[0]:.1f} {rr[1]:.1f} Z" fill="{fill}" stroke="{INK}" stroke-width=".8"/>')
        if k % 4 == 0:  # shade half of each long point
            s.append(f'<path d="M0 0 L{tip[0]:.1f} {tip[1]:.1f} L{rr[0]:.1f} {rr[1]:.1f} Z" fill="{PAPER}"/>')
    s.append(f'<circle r="4" fill="{RED}"/>')
    s.append(f'<text y="-92" text-anchor="middle" font-family="Georgia, serif" font-size="18" font-style="italic" fill="{INK}">N</text>')
    s.append('</g>')
    return ''.join(s)


for rx, ry in roses:
    for dx, dy in OFFS:
        cx, cy = rx + dx, ry + dy
        if -120 < cx < W + 120 and -120 < cy < H + 120:
            a(rose_emblem(cx, cy))


# ---- islands with coastline + depth contours ----
def blob(cx, cy, R, scale=1.0, n=140, seed=0):
    rnd = random.Random(seed)
    terms = [(k, rnd.uniform(0.04, 0.16) / k ** 0.6, rnd.uniform(0, 6.28)) for k in range(2, 8)]
    pts = []
    for i in range(n):
        t = 2 * math.pi * i / n
        r = R * scale * (1 + sum(amp * math.sin(k * t + ph) for k, amp, ph in terms))
        pts.append((cx + r * math.cos(t), cy + r * math.sin(t)))
    return 'M' + ' L'.join(f'{x:.1f} {y:.1f}' for x, y in pts) + ' Z'


for i, (ix, iy, R) in enumerate(islands):
    seed = 100 + i
    a(f'<path d="{blob(ix, iy, R, 1.42, seed=seed)}" fill="none" stroke="{BLUE}" stroke-opacity=".16" stroke-width="1" stroke-dasharray="3 6"/>')
    a(f'<path d="{blob(ix, iy, R, 1.2, seed=seed)}" fill="none" stroke="{BLUE}" stroke-opacity=".2" stroke-width="1"/>')
    a(f'<path d="{blob(ix, iy, R, 1.0, seed=seed)}" fill="{LAND}" fill-opacity="{0.55 if NIGHT else 0.35}" stroke="{INK}" stroke-opacity="{0.22 if NIGHT else 0.32}" stroke-width="1.6"/>')
    for j in range(2):  # a couple of hills
        hx = ix + (j - 0.5) * R * 0.5
        hy = iy + R * 0.05 * (j - 0.5)
        a(f'<path d="M{hx-12:.0f} {hy+6:.0f} Q{hx:.0f} {hy-14:.0f} {hx+12:.0f} {hy+6:.0f}" fill="none" stroke="{INK}" stroke-opacity="{0.2 if NIGHT else 0.28}" stroke-width="1.3"/>')

# ---- dotted voyage route with an X at the end ----
d = f'M{route[0][0]} {route[0][1]}'
for (x0, y0), (x1, y1) in zip(route, route[1:]):
    mx, my = (x0 + x1) / 2, (y0 + y1) / 2
    d += f' Q{mx + (y1 - y0) * 0.25:.0f} {my - (x1 - x0) * 0.25:.0f} {x1} {y1}'
a(f'<path d="{d}" fill="none" stroke="{RED}" stroke-opacity=".3" stroke-width="2" stroke-dasharray="2 9" stroke-linecap="round"/>')
ex, ey = route[-1]
a(f'<g stroke="{RED}" stroke-opacity=".38" stroke-width="3" stroke-linecap="round"><line x1="{ex-9}" y1="{ey-9}" x2="{ex+9}" y2="{ey+9}"/><line x1="{ex+9}" y1="{ey-9}" x2="{ex-9}" y2="{ey+9}"/></g>')

# ---- sea names ----
for text, x, y, rot in labels:
    a(f'<text x="{x}" y="{y}" transform="rotate({rot} {x} {y})" text-anchor="middle" font-family="Georgia, \'Times New Roman\', serif" '
      f'font-style="italic" font-size="27" letter-spacing="6" fill="{INK}" fill-opacity="{0.13 if NIGHT else 0.15}">{text}</text>')

# ---- tiny wave marks scattered on the sea ----
for _ in range(26):
    x, y = random.uniform(40, W - 40), random.uniform(40, H - 40)
    if any(math.hypot(x - ix, y - iy) < R * 1.6 for ix, iy, R in islands):
        continue
    a(f'<path d="M{x-14:.0f} {y:.0f} q7 -7 14 0 t14 0" fill="none" stroke="{BLUE}" stroke-opacity=".22" stroke-width="1.4" stroke-linecap="round"/>')

# ---- night sky: pin-prick stars and a few four-point sparkles ----
if NIGHT:
    star_rng = random.Random(42)
    dots = []
    for _ in range(170):
        x, y = star_rng.uniform(0, W), star_rng.uniform(0, H)
        dots.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{star_rng.uniform(0.6, 1.7):.1f}" fill-opacity="{star_rng.uniform(0.25, 0.75):.2f}"/>')
    a('<g fill="#ffffff">' + ''.join(dots) + '</g>')
    for _ in range(16):
        x, y, s = star_rng.uniform(30, W - 30), star_rng.uniform(30, H - 30), star_rng.uniform(5, 10)
        a(f'<path d="M{x:.0f} {y-s:.1f} Q{x:.0f} {y:.0f} {x+s:.1f} {y:.0f} Q{x:.0f} {y:.0f} {x:.0f} {y+s:.1f} Q{x:.0f} {y:.0f} {x-s:.1f} {y:.0f} Q{x:.0f} {y:.0f} {x:.0f} {y-s:.1f}Z" '
          f'fill="#f4efff" fill-opacity="{star_rng.uniform(0.35, 0.7):.2f}"/>')

a('</svg>')
open(sys.argv[1], 'w', encoding='utf-8').write(''.join(out))
print('bytes', sum(len(s) for s in out))
