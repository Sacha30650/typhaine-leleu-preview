from pathlib import Path
from urllib.parse import urlparse
import io, re, requests
from PIL import Image, ImageOps

OUT = Path(__file__).parent / "assets" / "images"
OUT.mkdir(parents=True, exist_ok=True)
base = "https://typhaineleleu.fr/wp-content/uploads/"
assets = {
    "logo.png": base + "2026/04/Design-sans-titre3-1-e1780381107986.png",
    "brand-mark.png": base + "2026/04/Logo-Principal-2-Pour-Les-Ecrans-300-dpi-1000-x-1000-pixels-PNG-1-1024x1024.png",
    "hero.webp": base + "2026/06/DSC_0363-2048x1360.webp",
    "portrait.webp": base + "2026/06/received_981551012825017-768x1708.webp",
}
gallery = [
"DSC_0328-scaled.webp","IMG_1532-scaled-e1781245839264.webp","DSC_0340-scaled.webp",
"DSC_0406-scaled-e1781245780632.webp","DSC_0330-scaled.webp","DSC_0401-scaled.webp",
"DSC_0339-scaled.webp","IMG_1529-scaled-e1781245809746.webp","DSC_0412-scaled.webp",
"DSC_0421-scaled.webp","DSC_0372-1-scaled.webp","IMG_1536-scaled.webp",
"DSC_0335-scaled.webp","IMG_1543-scaled.webp","DSC_0355-scaled-e1781245724821.webp",
"DSC_0336-scaled.webp","DSC_0363-1-scaled.webp","IMG_1537-scaled.webp",
"DSC_0366-scaled.webp","DSC_0373-1-scaled-e1781245738974.webp","DSC_0382-scaled-e1781245749356.webp",
"DSC_0383-1-scaled-e1781245759150.webp","DSC_0394-scaled-e1781245769946.webp","DSC_0427-1-scaled.webp"
]
for i, name in enumerate(gallery, 1):
    assets[f"gallery-{i:02d}.webp"] = base + "2026/06/" + name

session = requests.Session()
session.headers["User-Agent"] = "Mozilla/5.0 TyphaineLeleuPreview/1.0"
for filename, url in assets.items():
    target = OUT / filename
    print(f"Downloading {url}")
    response = session.get(url, timeout=60)
    response.raise_for_status()
    image = Image.open(io.BytesIO(response.content))
    image = ImageOps.exif_transpose(image)
    if filename.endswith(".png"):
        image.thumbnail((900, 900), Image.Resampling.LANCZOS)
        image.save(target, optimize=True)
    else:
        max_side = 1800 if filename == "hero.webp" else 1400
        image.thumbnail((max_side, max_side), Image.Resampling.LANCZOS)
        if image.mode not in ("RGB", "RGBA"):
            image = image.convert("RGB")
        image.save(target, "WEBP", quality=82, method=6)
    print(f"  -> {target.name} {image.width}x{image.height} ({target.stat().st_size // 1024} KB)")
