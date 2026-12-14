"""Renders the reviewer avatars (Python 3 + Pillow, macOS Avenir Next font):

  public/images/reviews/user-N.jpg    Initials avatars for the sample reviews (400x400)

Reviewer avatars use initials on purpose: the reviews in data/reviews.ts are samples,
so they must not show real people's faces. Replace them with genuine reviews
(and photos, with permission) when you have them.

Usage: python3 scripts/site_images.py .
"""
import re
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

sys.path.insert(0, str(Path(__file__).parent))
import blog_banners as b  # noqa: E402  (shared drawing helpers)

ROOT = Path(sys.argv[1] if len(sys.argv) > 1 else ".")
IMG = ROOT / "public/images"


# ------------------------------------------------------- reviewer avatars
COLORS = [("#1A73E8", "#38BDF8"), ("#F59E0B", "#F97316"), ("#10B981", "#14B8A6"),
          ("#8B5CF6", "#6366F1"), ("#EF4444", "#F97316"), ("#0B1E3F", "#1A73E8")]


def avatars():
    src = (ROOT / "data/reviews.ts").read_text()
    names = re.findall(r'name:\s*"([^"]+)"', src)
    out = IMG / "reviews"
    out.mkdir(parents=True, exist_ok=True)
    for i, name in enumerate(names, 1):
        size = 400
        c1, c2 = COLORS[(i - 1) % len(COLORS)]
        im = b.gradient((size, size), c1, c2)
        glow = Image.new("RGBA", im.size, (0, 0, 0, 0))
        ImageDraw.Draw(glow).ellipse((-60, -140, 300, 200), fill=(255, 255, 255, 50))
        im.alpha_composite(glow.filter(ImageFilter.GaussianBlur(40)))
        initials = "".join(p[0] for p in name.split()[:2]).upper()
        d = ImageDraw.Draw(im)
        f = b.font(150, "demi")
        l, t, r, bt = d.textbbox((0, 0), initials, font=f)
        d.text(((size - (r - l)) / 2 - l, (size - (bt - t)) / 2 - t), initials, font=f, fill=(255, 255, 255, 255))
        im.convert("RGB").save(out / f"user-{i}.jpg", "JPEG", quality=90, optimize=True)
        print("wrote", out / f"user-{i}.jpg", initials)


if __name__ == "__main__":
    avatars()
