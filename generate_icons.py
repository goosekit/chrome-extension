#!/usr/bin/env python3
"""Generate placeholder icons for Goosekit Chrome Extension."""
from PIL import Image, ImageDraw, ImageFont
import os

SIZES = [16, 48, 128]
OUT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "icons")
os.makedirs(OUT_DIR, exist_ok=True)

BG_COLOR = (124, 92, 252)  # #7c5cfc
TEXT_COLOR = (255, 255, 255)

for size in SIZES:
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    # Draw rounded rect background
    if size >= 48:
        r = size // 5
        draw.rounded_rectangle([(0, 0), (size - 1, size - 1)], radius=r, fill=BG_COLOR)
    else:
        draw.rectangle([(0, 0), (size - 1, size - 1)], fill=BG_COLOR)

    # Font
    font_size = max(size // 3, 8)
    font = None
    for fpath in [
        "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
        "/System/Library/Fonts/SFNSMono.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    ]:
        try:
            font = ImageFont.truetype(fpath, font_size)
            break
        except Exception:
            continue
    if font is None:
        font = ImageFont.load_default()

    text = "GK"
    bbox = draw.textbbox((0, 0), text, font=font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    x = (size - tw) // 2
    y = (size - th) // 2
    draw.text((x, y), text, fill=TEXT_COLOR, font=font)

    img.save(os.path.join(OUT_DIR, f"icon{size}.png"), "PNG")
    print(f"Generated icon{size}.png")

print("Done!")
