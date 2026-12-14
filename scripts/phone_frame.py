"""Renders public/images/phone-frame.png: a realistic modern iPhone-style frame
(titanium band, side buttons, black bezel, Dynamic Island, glass reflection)
with a transparent screen.

Output: 640x1280 PNG. Screen area: x 34..606, y 26..1254, corner radius 74
(left/right 5.3125%, top/bottom 2.03125%, radius 12.94% / 6.03%).

Usage: python3 scripts/phone_frame.py .
"""
import sys
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw, ImageFilter

ROOT = Path(sys.argv[1] if len(sys.argv) > 1 else ".")
OUT = ROOT / "public/images/phone-frame.png"

S = 3  # supersample factor
W, H = 640, 1280

def sc(v):
    return int(round(v * S))

def rrect_mask(size, box, r):
    m = Image.new("L", size, 0)
    ImageDraw.Draw(m).rounded_rectangle([sc(v) for v in box], sc(r), fill=255)
    return m

def h_gradient(size, stops):
    """Horizontal gradient through (pos 0..1, (r,g,b)) stops."""
    w, h = size
    row = Image.new("RGB", (w, 1))
    px = row.load()
    for x in range(w):
        t = x / (w - 1)
        for (p0, c0), (p1, c1) in zip(stops, stops[1:]):
            if p0 <= t <= p1:
                k = (t - p0) / (p1 - p0 or 1)
                px[x, 0] = tuple(int(c0[i] + (c1[i] - c0[i]) * k) for i in range(3))
                break
    return row.resize((w, h)).convert("RGBA")

size = (sc(W), sc(H))
img = Image.new("RGBA", size, (0, 0, 0, 0))

# Body, inset 8px each side so side buttons can stick out
BODY = (8, 0, W - 8, H)
BODY_R = 100

TITANIUM = [
    (0.00, (92, 95, 101)),
    (0.03, (196, 199, 205)),
    (0.07, (128, 131, 138)),
    (0.50, (150, 153, 160)),
    (0.93, (128, 131, 138)),
    (0.97, (206, 209, 214)),
    (1.00, (88, 91, 97)),
]

# ---- side buttons (drawn first, body covers their inner half) ----
buttons = Image.new("RGBA", size, (0, 0, 0, 0))
bd = ImageDraw.Draw(buttons)
btn_fill = (120, 123, 130, 255)
for (x0, y0, x1, y1) in [
    (2, 232, 14, 292),    # action button
    (2, 360, 14, 470),    # volume up
    (2, 500, 14, 610),    # volume down
    (W - 14, 400, W - 2, 580),  # side button
]:
    bd.rounded_rectangle([sc(x0), sc(y0), sc(x1), sc(y1)], sc(4), fill=btn_fill)
    bd.line([sc(x0 + 2), sc(y0 + 6), sc(x0 + 2), sc(y1 - 6)], fill=(200, 203, 208, 255), width=sc(1.2))
img.alpha_composite(buttons)

# ---- titanium band ----
band = h_gradient(size, TITANIUM)
band.putalpha(rrect_mask(size, BODY, BODY_R))
img.alpha_composite(band)

# subtle top/bottom shading on the band
shade = Image.new("RGBA", size, (0, 0, 0, 0))
sd = ImageDraw.Draw(shade)
sd.rounded_rectangle([sc(v) for v in BODY], sc(BODY_R), outline=(40, 42, 46, 160), width=sc(1.5))
img.alpha_composite(shade)

# inner highlight line (chamfer)
hl = Image.new("RGBA", size, (0, 0, 0, 0))
ImageDraw.Draw(hl).rounded_rectangle(
    [sc(v) for v in (BODY[0] + 4, BODY[1] + 4, BODY[2] - 4, BODY[3] - 4)], sc(BODY_R - 4),
    outline=(235, 237, 240, 170), width=sc(1.4),
)
img.alpha_composite(hl)

# ---- black bezel ----
BEZEL = (BODY[0] + 9, BODY[1] + 9, BODY[2] - 9, BODY[3] - 9)
bez = Image.new("RGBA", size, (8, 8, 10, 255))
bez.putalpha(rrect_mask(size, BEZEL, BODY_R - 9))
img.alpha_composite(bez)
# faint inner ring where glass meets frame
ring = Image.new("RGBA", size, (0, 0, 0, 0))
ImageDraw.Draw(ring).rounded_rectangle([sc(v) for v in BEZEL], sc(BODY_R - 9), outline=(60, 62, 68, 255), width=sc(1))
img.alpha_composite(ring)

# ---- cut the screen out ----
SCREEN = (34, 26, W - 34, H - 26)
SCREEN_R = 74
hole = rrect_mask(size, SCREEN, SCREEN_R)
alpha = ImageChops.subtract(img.split()[3], hole)
img.putalpha(alpha)

# ---- glass reflection over the screen (very subtle) ----
refl = Image.new("RGBA", size, (0, 0, 0, 0))
rd = ImageDraw.Draw(refl)
rd.polygon([(sc(34), sc(26)), (sc(420), sc(26)), (sc(34), sc(560))], fill=(255, 255, 255, 22))
refl = refl.filter(ImageFilter.GaussianBlur(sc(30)))
refl_alpha = ImageChops.multiply(refl.split()[3], hole)
refl.putalpha(refl_alpha)
img.alpha_composite(refl)

# ---- Dynamic Island ----
isl = Image.new("RGBA", size, (0, 0, 0, 0))
idr = ImageDraw.Draw(isl)
IW, IH, IY = 186, 54, 48
ix0 = (W - IW) / 2
idr.rounded_rectangle([sc(ix0), sc(IY), sc(ix0 + IW), sc(IY + IH)], sc(IH / 2), fill=(0, 0, 0, 255))
# camera lens
cx, cy, r = ix0 + IW - 30, IY + IH / 2, 11
idr.ellipse([sc(cx - r), sc(cy - r), sc(cx + r), sc(cy + r)], fill=(14, 16, 26, 255))
idr.ellipse([sc(cx - 6), sc(cy - 6), sc(cx + 6), sc(cy + 6)], fill=(26, 32, 58, 255))
idr.ellipse([sc(cx - 3.5), sc(cy - 5), sc(cx - 0.5), sc(cy - 2)], fill=(90, 110, 170, 200))
img.alpha_composite(isl)

img = img.resize((W, H), Image.LANCZOS)
img.save(OUT, optimize=True)
print("wrote", OUT, img.size)
