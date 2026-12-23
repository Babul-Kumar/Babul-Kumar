import base64
import os
from PIL import Image, ImageEnhance

source_path = os.path.join("assets", "Babulprofile.jpeg")
if not os.path.exists(source_path):
    raise FileNotFoundError(f"Source portrait not found: {source_path}")

with Image.open(source_path) as im:
    width, height = im.size
    print(f"Source image size: {width}x{height}")

    crop_box = (320, 30, 1240, 950)
    if width < crop_box[2] or height < crop_box[3]:
        # Fallback to centered square crop if source image dimensions differ
        side = min(width, height)
        left = (width - side) // 2
        top = (height - side) // 2
        crop_box = (left, top, left + side, top + side)

    crop = im.crop(crop_box)
    crop = crop.resize((480, 480), Image.Resampling.LANCZOS)

# Subtle contrast enhancement for editorial studio finish
crop = ImageEnhance.Contrast(crop).enhance(1.05)

out_path = os.path.join("assets", "portrait_processed.jpg")
crop.save(out_path, "JPEG", quality=88, optimize=True)

with open(out_path, "rb") as img_file:
    b64_data = base64.b64encode(img_file.read()).decode("utf-8")

b64_path = os.path.join("assets", "portrait_base64.txt")
with open(b64_path, "w", encoding="utf-8") as b64_file:
    b64_file.write(b64_data)

print(f"Processed portrait saved to {out_path} ({os.path.getsize(out_path)} bytes)")
print(f"Base64 saved to {b64_path} ({len(b64_data)} characters)")
