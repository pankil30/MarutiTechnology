"""Renders the three blog banners into public/images/blog (1600x900 JPG)."""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(sys.argv[1])
IMG = ROOT / "public/images"
OUT = IMG / "blog"
OUT.mkdir(parents=True, exist_ok=True)

W, H = 1600, 900
AVENIR = "/System/Library/Fonts/Avenir Next.ttc"
# Avenir Next.ttc face indexes: 0 Bold, 2 DemiBold, 5 Medium, 7 Regular
def font(size, weight="bold"):
    idx = {"bold": 0, "demi": 2, "medium": 5, "regular": 7}[weight]
    return ImageFont.truetype(AVENIR, size, index=idx)

def hexc(h, a=255):
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4)) + (a,)

def gradient(size, c1, c2, diagonal=True):
    w, h = size
    a, b = hexc(c1), hexc(c2)
    v = Image.linear_gradient("L").resize(size, Image.BICUBIC)  # top -> bottom
    if diagonal:
        hz = Image.linear_gradient("L").rotate(90).transpose(Image.FLIP_LEFT_RIGHT).resize(size, Image.BICUBIC)  # left -> right
        grad = Image.blend(v, hz, 0.5)
    else:
        grad = v
    return Image.composite(Image.new("RGBA", size, b), Image.new("RGBA", size, a), grad)

def glow(canvas, xy, r, color, alpha, blur=120):
    layer = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    x, y = xy
    d.ellipse((x - r, y - r, x + r, y + r), fill=hexc(color, alpha))
    canvas.alpha_composite(layer.filter(ImageFilter.GaussianBlur(blur)))

def dots(canvas, color, alpha, step=28, r=2, region=None):
    layer = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    x0, y0, x1, y1 = region or (0, 0, *canvas.size)
    for y in range(y0, y1, step):
        for x in range(x0, x1, step):
            d.ellipse((x - r, y - r, x + r, y + r), fill=hexc(color, alpha))
    canvas.alpha_composite(layer)

def shadow_box(canvas, box, radius, fill, shadow_alpha=60, blur=30, offset=(0, 18), outline=None):
    x0, y0, x1, y1 = box
    sh = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    ImageDraw.Draw(sh).rounded_rectangle(
        (x0 + offset[0], y0 + offset[1], x1 + offset[0], y1 + offset[1]), radius, fill=(11, 30, 63, shadow_alpha)
    )
    canvas.alpha_composite(sh.filter(ImageFilter.GaussianBlur(blur)))
    layer = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    ImageDraw.Draw(layer).rounded_rectangle(box, radius, fill=fill, outline=outline, width=2 if outline else 0)
    canvas.alpha_composite(layer)

def app_icon(n, size, radius_ratio=0.24):
    im = Image.open(IMG / f"apps/icon-{n}.png").convert("RGBA").resize((size, size), Image.LANCZOS)
    mask = Image.new("L", (size, size), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, size - 1, size - 1), int(size * radius_ratio), fill=255)
    out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    out.paste(im, (0, 0), mask)
    return out

def paste_icon(canvas, n, xy, size, shadow=True):
    x, y = xy
    if shadow:
        shadow_box(canvas, (x, y, x + size, y + size), int(size * 0.24), (255, 255, 255, 0), shadow_alpha=70, blur=18, offset=(0, 12))
        ring = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
        ImageDraw.Draw(ring).rounded_rectangle((x - 6, y - 6, x + size + 6, y + size + 6), int(size * 0.28), fill=(255, 255, 255, 255))
        canvas.alpha_composite(ring)
    canvas.alpha_composite(app_icon(n, size), (x, y))

# ---------- phone ----------
FRAME = Image.open(IMG / "phone-frame.png").convert("RGBA")  # 640x1280, see scripts/phone_frame.py
FW, FH = FRAME.size
SX0, SY0, SX1, SY1 = 34, 26, FW - 34, FH - 26
SR = 74

def phone(draw_screen, screen_bg=("#EEF4FE", "#FFFFFF")):
    screen = gradient((SX1 - SX0, SY1 - SY0), screen_bg[0], screen_bg[1], diagonal=False)
    draw_screen(screen)
    mask = Image.new("L", screen.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, screen.size[0] - 1, screen.size[1] - 1), SR, fill=255)
    ph = Image.new("RGBA", FRAME.size, (0, 0, 0, 0))
    ph.paste(screen, (SX0, SY0), mask)
    ph.alpha_composite(FRAME)
    return ph

def place_phone(canvas, ph, x, y, height, angle=0):
    scale = height / FH
    p = ph.resize((int(FW * scale), int(height)), Image.LANCZOS)
    if angle:
        p = p.rotate(angle, resample=Image.BICUBIC, expand=True)
    # shadow
    sh = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    a = p.split()[3].point(lambda v: 90 if v > 0 else 0)
    sh_img = Image.new("RGBA", p.size, (11, 30, 63, 0))
    sh_img.putalpha(a)
    sh.paste(sh_img, (x + 10, y + 40), sh_img)
    canvas.alpha_composite(sh.filter(ImageFilter.GaussianBlur(40)))
    canvas.alpha_composite(p, (x, y))

def status_bar(d, color="#111827"):
    # sits beside the Dynamic Island (island spans x 159..345 of the screen)
    d.text((62, 32), "9:41", font=font(30, "demi"), fill=hexc(color))
    d.rounded_rectangle((462, 42, 510, 62), 6, fill=hexc(color, 200))

def pill(canvas, xy, text, fg, bg, size=26, pad=(26, 12), icon_dot=None):
    d = ImageDraw.Draw(canvas)
    f = font(size, "demi")
    tw = d.textlength(text, font=f)
    x, y = xy
    extra = 26 if icon_dot else 0
    box = (x, y, x + tw + pad[0] * 2 + extra, y + size + pad[1] * 2 + 4)
    layer = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    ld = ImageDraw.Draw(layer)
    ld.rounded_rectangle(box, (box[3] - box[1]) // 2, fill=bg)
    if icon_dot:
        cy = (box[1] + box[3]) // 2
        ld.ellipse((x + pad[0], cy - 7, x + pad[0] + 14, cy + 7), fill=icon_dot)
    ld.text((x + pad[0] + extra, y + pad[1] - 2), text, font=f, fill=fg)
    canvas.alpha_composite(layer)
    return box

def headline(canvas, xy, lines, colors, size=104, gap=8):
    d = ImageDraw.Draw(canvas)
    f = font(size, "bold")
    x, y = xy
    for line, col in zip(lines, colors):
        d.text((x, y), line, font=f, fill=col)
        y += size + gap
    return y

def stat_card(canvas, box, icon_fn, value, label, accent):
    x0, y0, x1, y1 = box
    shadow_box(canvas, box, 26, (255, 255, 255, 255), shadow_alpha=55, blur=28)
    s = y1 - y0 - 36
    tile = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    ImageDraw.Draw(tile).rounded_rectangle((x0 + 18, y0 + 18, x0 + 18 + s, y0 + 18 + s), 18, fill=hexc(accent, 34))
    canvas.alpha_composite(tile)
    d = ImageDraw.Draw(canvas)
    icon_fn(d, (x0 + 18, y0 + 18, x0 + 18 + s, y0 + 18 + s), accent)
    d.text((x0 + 36 + s, y0 + 16), value, font=font(38, "bold"), fill=hexc("#111827"))
    d.text((x0 + 36 + s, y0 + 62), label, font=font(22, "medium"), fill=hexc("#6B7280"))

def ic_download(d, b, c):
    x0, y0, x1, y1 = b
    cx = (x0 + x1) // 2
    d.line((cx, y0 + 16, cx, y1 - 22), fill=hexc(c), width=6)
    d.line((cx - 13, y1 - 35, cx, y1 - 22, cx + 13, y1 - 35), fill=hexc(c), width=6, joint="curve")
    d.line((x0 + 16, y1 - 13, x1 - 16, y1 - 13), fill=hexc(c), width=6)

def ic_globe(d, b, c):
    x0, y0, x1, y1 = b
    m = 14
    d.ellipse((x0 + m, y0 + m, x1 - m, y1 - m), outline=hexc(c), width=5)
    cx = (x0 + x1) // 2
    d.ellipse((cx - 10, y0 + m, cx + 10, y1 - m), outline=hexc(c), width=4)
    cy = (y0 + y1) // 2
    d.line((x0 + m, cy, x1 - m, cy), fill=hexc(c), width=4)

def sparkle(d, cx, cy, r, color):
    k = r * 0.28
    pts = [(cx, cy - r), (cx + k, cy - k), (cx + r, cy), (cx + k, cy + k), (cx, cy + r), (cx - k, cy + k), (cx - r, cy), (cx - k, cy - k)]
    d.polygon(pts, fill=color)

def ic_spark(d, b, c):
    x0, y0, x1, y1 = b
    sparkle(d, (x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) * 0.32, hexc(c))

def ic_check(d, b, c):
    x0, y0, x1, y1 = b
    d.line((x0 + 18, (y0 + y1) // 2, x0 + 30, y1 - 20, x1 - 16, y0 + 20), fill=hexc(c), width=7, joint="curve")

def finish(canvas, name):
    canvas.convert("RGB").save(OUT / name, "JPEG", quality=88, optimize=True, progressive=True)
    print("wrote", OUT / name)

# =====================================================================
# 1. Building mobile apps for millions (deep blue)
# =====================================================================
def banner_millions():
    c = gradient((W, H), "#1A73E8", "#0B1E3F")
    glow(c, (1250, 150), 380, "#38BDF8", 120)
    glow(c, (200, 850), 320, "#1A73E8", 160)
    dots(c, "#FFFFFF", 28, region=(0, 0, 760, 900))

    pill(c, (110, 170), "MOBILE APPS", hexc("#FFFFFF"), (255, 255, 255, 40), icon_dot=hexc("#34D399"))
    headline(c, (110, 260), ["Built for", "millions"], [hexc("#FFFFFF"), hexc("#7DD3FC")], size=118)
    ImageDraw.Draw(c).text((114, 560), "Lessons from 30+ Android & iOS apps", font=font(32, "medium"), fill=(255, 255, 255, 200))

    # rings
    rings = Image.new("RGBA", c.size, (0, 0, 0, 0))
    rd = ImageDraw.Draw(rings)
    for r, a in ((380, 40), (290, 55)):
        rd.ellipse((1150 - r, 470 - r, 1150 + r, 470 + r), outline=(255, 255, 255, a), width=2)
    c.alpha_composite(rings)

    def screen(s):
        d = ImageDraw.Draw(s)
        status_bar(d)
        d.text((60, 120), "My Apps", font=font(48, "bold"), fill=hexc("#111827"))
        size, gap = 128, 52
        n = 1
        for row in range(4):
            for col in range(3):
                x = 62 + col * (size + gap)
                y = 220 + row * (size + 70)
                s.alpha_composite(app_icon((n - 1) % 12 + 1, size), (x, y))
                n += 1
        # bottom chart card
        d.rounded_rectangle((44, 1000, 508, 1170), 34, fill=hexc("#FFFFFF"))
        d.text((74, 1020), "Downloads", font=font(26, "demi"), fill=hexc("#6B7280"))
        bars = [40, 62, 55, 80, 96, 118]
        for i, h in enumerate(bars):
            x = 76 + i * 70
            d.rounded_rectangle((x, 1150 - h, x + 40, 1150), 10, fill=hexc("#1A73E8", 120 + i * 22))

    place_phone(c, phone(screen), 980, 75, 760, angle=-4)
    paste_icon(c, 3, (850, 150), 110)
    paste_icon(c, 8, (1370, 110), 92)
    paste_icon(c, 5, (1380, 660), 104)
    stat_card(c, (800, 560, 1130, 670), ic_download, "3M+", "Downloads", "#1A73E8")
    stat_card(c, (1190, 410, 1490, 520), ic_globe, "50+", "Countries", "#10B981")
    finish(c, "blog-1.jpg")

# =====================================================================
# 2. UI design principles (light)
# =====================================================================
def banner_ui():
    c = gradient((W, H), "#FFFFFF", "#DCE8FD")
    glow(c, (1300, 120), 360, "#1A73E8", 60)
    glow(c, (150, 820), 300, "#F59E0B", 40)
    dots(c, "#1A73E8", 40, region=(0, 0, 1600, 900))
    veil = Image.new("RGBA", c.size, (255, 255, 255, 0))
    ImageDraw.Draw(veil).rectangle((0, 0, 760, 900), fill=(255, 255, 255, 130))
    c.alpha_composite(veil.filter(ImageFilter.GaussianBlur(80)))

    pill(c, (110, 170), "UI / UX DESIGN", hexc("#1A73E8"), hexc("#DCE8FD"), icon_dot=hexc("#F59E0B"))
    headline(c, (110, 260), ["Design that", "feels simple"], [hexc("#111827"), hexc("#1A73E8")], size=112)
    ImageDraw.Draw(c).text((114, 550), "5 principles behind our everyday apps", font=font(32, "medium"), fill=hexc("#6B7280"))

    # swatches
    for i, col in enumerate(["#1A73E8", "#0B1E3F", "#38BDF8", "#F59E0B", "#10B981"]):
        x = 114 + i * 78
        shadow_box(c, (x, 640, x + 60, 700), 30, hexc(col), shadow_alpha=40, blur=12, offset=(0, 8))

    def screen(s):
        d = ImageDraw.Draw(s)
        status_bar(d)
        d.text((60, 120), "Good morning", font=font(30, "medium"), fill=hexc("#6B7280"))
        d.text((60, 160), "Your tools", font=font(50, "bold"), fill=hexc("#111827"))
        # hero card
        hero = gradient((464, 230), "#1A73E8", "#38BDF8")
        m = Image.new("L", hero.size, 0)
        ImageDraw.Draw(m).rounded_rectangle((0, 0, 463, 229), 36, fill=255)
        s.paste(hero, (44, 250), m)
        d.text((80, 290), "Scan & share", font=font(36, "bold"), fill=hexc("#FFFFFF"))
        d.text((80, 340), "One tap, done.", font=font(26, "medium"), fill=(255, 255, 255, 220))
        d.rounded_rectangle((80, 400, 250, 450), 25, fill=hexc("#FFFFFF"))
        d.text((112, 408), "Start", font=font(26, "demi"), fill=hexc("#1A73E8"))
        # list rows
        for i, n in enumerate([2, 6, 9, 4]):
            y = 520 + i * 135
            d.rounded_rectangle((44, y, 508, y + 112), 28, fill=hexc("#FFFFFF"))
            s.alpha_composite(app_icon(n, 76), (66, y + 18))
            d.rounded_rectangle((164, y + 30, 164 + 200 - i * 20, y + 48), 9, fill=hexc("#111827", 200))
            d.rounded_rectangle((164, y + 64, 164 + 140 + i * 15, y + 80), 8, fill=hexc("#6B7280", 90))
            d.ellipse((450, y + 40, 482, y + 72), fill=hexc("#EEF4FE"))
        # tab bar
        d.rounded_rectangle((44, 1090, 508, 1180), 45, fill=hexc("#111827"))
        for i in range(4):
            x = 100 + i * 112
            d.ellipse((x, 1122, x + 26, 1148), fill=hexc("#1A73E8") if i == 0 else (255, 255, 255, 110))

    place_phone(c, phone(screen, ("#F5F8FC", "#FFFFFF")), 990, 70, 770, angle=3)

    # "Aa" type card
    shadow_box(c, (790, 170, 1000, 360), 30, hexc("#FFFFFF"))
    d = ImageDraw.Draw(c)
    d.text((826, 190), "Aa", font=font(96, "bold"), fill=hexc("#111827"))
    d.text((828, 310), "Inter · 16/24", font=font(22, "medium"), fill=hexc("#6B7280"))
    # spacing / grid card
    shadow_box(c, (1250, 580, 1490, 740), 30, hexc("#FFFFFF"))
    for row in range(2):
        for col in range(3):
            x = 1278 + col * 66
            y = 608 + row * 56
            d.rounded_rectangle((x, y, x + 52, y + 42), 10, fill=hexc("#1A73E8", 60 + (row * 3 + col) * 25))
    stat_card(c, (780, 600, 1100, 710), ic_check, "Clear", "Thumb-friendly", "#10B981")
    paste_icon(c, 7, (1380, 160), 96)
    finish(c, "blog-2.jpg")

# =====================================================================
# 3. How AI is changing mobile apps (navy to violet)
# =====================================================================
def banner_ai():
    c = gradient((W, H), "#0B1E3F", "#4338CA")
    glow(c, (1200, 420), 360, "#8B5CF6", 150)
    glow(c, (1450, 80), 220, "#38BDF8", 110)
    dots(c, "#FFFFFF", 22, region=(0, 0, 760, 900))

    pill(c, (110, 170), "ARTIFICIAL INTELLIGENCE", hexc("#FFFFFF"), (255, 255, 255, 40), icon_dot=hexc("#C4B5FD"))
    headline(c, (110, 260), ["Smarter apps", "with AI"], [hexc("#FFFFFF"), hexc("#C4B5FD")], size=112)
    ImageDraw.Draw(c).text((114, 550), "Fast, private, on-device features", font=font(32, "medium"), fill=(255, 255, 255, 200))

    d = ImageDraw.Draw(c)
    for (x, y, r, a) in ((700, 110, 30, 220), (740, 640, 22, 170), (1470, 540, 26, 200), (860, 800, 16, 150)):
        sparkle(d, x, y, r, (255, 255, 255, a))

    def screen(s):
        sd = ImageDraw.Draw(s)
        status_bar(sd)
        sd.text((60, 120), "Enhance", font=font(50, "bold"), fill=hexc("#111827"))
        # "photo": before / after split
        photo = gradient((464, 520), "#F59E0B", "#8B5CF6")
        pd = ImageDraw.Draw(photo)
        pd.ellipse((290, 60, 400, 170), fill=(255, 255, 255, 200))
        pd.polygon([(0, 520), (0, 330), (150, 210), (300, 360), (464, 240), (464, 520)], fill=hexc("#0B1E3F", 180))
        left = photo.crop((0, 0, 232, 520)).convert("L").convert("RGBA")
        photo.paste(left, (0, 0))
        pd.line((232, 0, 232, 520), fill=hexc("#FFFFFF"), width=6)
        pd.ellipse((206, 234, 258, 286), fill=hexc("#FFFFFF"))
        m = Image.new("L", photo.size, 0)
        ImageDraw.Draw(m).rounded_rectangle((0, 0, 463, 519), 36, fill=255)
        s.paste(photo, (44, 210), m)
        # AI chips
        for i, (label, col) in enumerate([("Auto-enhance", "#4338CA"), ("Remove background", "#1A73E8"), ("Text recognition", "#10B981")]):
            y = 770 + i * 108
            sd.rounded_rectangle((44, y, 508, y + 88), 26, fill=hexc("#FFFFFF"))
            sd.rounded_rectangle((64, y + 16, 120, y + 72), 16, fill=hexc(col, 40))
            sparkle(sd, 92, y + 44, 18, hexc(col))
            sd.text((140, y + 24), label, font=font(30, "demi"), fill=hexc("#111827"))

    place_phone(c, phone(screen), 990, 75, 760, angle=-3)
    stat_card(c, (1160, 300, 1500, 410), ic_spark, "On-device", "Private & fast", "#8B5CF6")
    stat_card(c, (1220, 760, 1500, 870), ic_check, "0.2s", "Processing", "#10B981")
    paste_icon(c, 4, (860, 160), 96)
    paste_icon(c, 10, (830, 600), 100)
    finish(c, "blog-3.jpg")

if __name__ == "__main__":
    banner_millions()
    banner_ui()
    banner_ai()
