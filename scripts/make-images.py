"""Generates the placeholder/derived images in public/static.

- favicon.svg: crops the embedded image in the original logo SVG to its visible
  content so the icon fills the whole favicon square.
- logo-mark.png: the same cropped mark, used in the header.
- hero-bg.jpg: soft abstract placeholder for the home hero (replace with a photo).
- og-image.jpg: 1200x630 social-share placeholder (logo on brand background).

Run: python scripts/make-images.py
"""
import base64
import io
import re
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

STATIC = Path(__file__).resolve().parent.parent / "public" / "static"
SOURCE_SVG = STATIC / "source" / "ozeri-logo.svg"

NAVY = (44, 62, 92)
CREAM = (251, 247, 242)
BLUSH = (232, 200, 190)
SKY = (196, 212, 228)


def cropped_mark():
    svg = SOURCE_SVG.read_text()
    data = re.search(r"base64,([^\"']+)", svg).group(1)
    img = Image.open(io.BytesIO(base64.b64decode(data))).convert("RGBA")
    bbox = img.getchannel("A").point(lambda a: 255 if a > 20 else 0).getbbox()
    img = img.crop(bbox)
    # Pad to a square with a little breathing room.
    side = int(max(img.size) * 1.08)
    square = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    square.paste(img, ((side - img.width) // 2, (side - img.height) // 2), img)
    return square


def write_favicon(mark):
    buf = io.BytesIO()
    mark.resize((256, 256), Image.LANCZOS).save(buf, "PNG", optimize=True)
    b64 = base64.b64encode(buf.getvalue()).decode()
    (STATIC / "favicon.svg").write_text(
        '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" '
        'width="256" height="256" viewBox="0 0 256 256">'
        f'<image width="256" height="256" xlink:href="data:image/png;base64,{b64}"/></svg>\n'
    )
    mark.resize((160, 160), Image.LANCZOS).save(STATIC / "logo-mark.png", optimize=True)


def soft_background(size):
    w, h = size
    img = Image.new("RGB", size, CREAM)
    draw = ImageDraw.Draw(img)
    for (cx, cy, r, color) in [
        (0.15, 0.25, 0.45, BLUSH),
        (0.85, 0.20, 0.40, SKY),
        (0.70, 0.90, 0.50, BLUSH),
        (0.25, 0.95, 0.35, SKY),
    ]:
        rr = r * max(w, h)
        draw.ellipse([cx * w - rr, cy * h - rr, cx * w + rr, cy * h + rr], fill=color)
    return img.filter(ImageFilter.GaussianBlur(max(w, h) // 8))


def write_hero():
    soft_background((1920, 1080)).save(STATIC / "images" / "hero-bg.jpg", quality=85)


def write_og():
    og = soft_background((1200, 630))
    logo = Image.open(STATIC / "full-logo.jpeg").convert("RGB").resize((460, 460), Image.LANCZOS)
    mask = Image.new("L", logo.size, 0)
    ImageDraw.Draw(mask).ellipse([0, 0, *logo.size], fill=255)
    og.paste(logo, ((1200 - 460) // 2, (630 - 460) // 2), mask)
    og.save(STATIC / "og-image.jpg", quality=88)


if __name__ == "__main__":
    (STATIC / "images").mkdir(exist_ok=True)
    mark = cropped_mark()
    write_favicon(mark)
    write_hero()
    write_og()
    print("done")
