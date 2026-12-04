"""Make a recoloured copy of every dress-code photo for every swatch in js/config.js.

    pip install numpy pillow scipy onnxruntime
    python tools/recolour.py path/to/model.onnx

Model: https://huggingface.co/Xenova/segformer_b2_clothes (onnx/model.onnx)
Output: photos/outfits/dyed/<photo>_<hex>.jpg, cropped to the clothing so no face shows,
        plus dyed/<photo>.jpg (cropped, original colour). The page picks these up by name.
Needs Node.js on the PATH to read the config file.
"""
import json
import subprocess
import sys
from pathlib import Path

import numpy as np
import onnxruntime as ort
from PIL import Image, ImageFilter
from scipy import ndimage

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "photos" / "outfits" / "dyed"

# Segmentation classes
UPPER, SKIRT, PANTS, DRESS, SCARF = 4, 5, 6, 7, 17


# Per-photo touch-ups. If you swap a photo, delete or adjust its entry here.
# shirt_ends: (classes, fraction of image height) when the shirt and veshti blur together
SHIRT_ENDS = {"veshti-ivory": ([UPPER, DRESS], 0.678)}
CONTRAST_BLOUSE = {"saree-pastel"}   # a blouse of a very different shade gets dyed on its own
DARK_WITH_GOLD = {"saree-purple"}    # gold border on a dark fabric
FLOWERS = {"saree-green"}            # keep the marigold garland orange


def classes_for(photo: str):
    """Which parts of the outfit take the colour, judged by the photo's file name."""
    if photo in SHIRT_ENDS:
        return SHIRT_ENDS[photo][0]
    kind = photo.split("-")[0]
    if kind in ("veshti", "shirt"):
        return [UPPER]                       # veshti and trousers keep their colour
    if kind in ("suit", "kurta"):
        return [UPPER, DRESS, SKIRT, PANTS]
    return [UPPER, SKIRT, PANTS, DRESS, SCARF]


ALL_CLOTHES = [UPPER, SKIRT, PANTS, DRESS, SCARF]


def crop_box(mask, size):
    """3:4 box around the outfit. Starts at the neckline, so faces stay out of the picture."""
    W, H = size
    labels, n = ndimage.label(ndimage.binary_closing(mask > 0.5, iterations=6))
    if n == 0:
        return 0, 0, W, H
    sizes = ndimage.sum(np.ones_like(labels), labels, range(1, n + 1))
    ys, xs = np.where(labels == 1 + int(np.argmax(sizes)))
    x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
    cx, bw, bh = (x0 + x1) / 2, (x1 - x0) * 1.1, float(y1 - y0)
    if bw / bh < 0.75:
        bw = bh * 0.75
    else:
        bh = bw / 0.75                      # grow downwards only
    bw = min(bw, W)
    left = min(max(cx - bw / 2, 0), W - bw)
    bottom = min(y0 + bh, H)
    return int(left), int(y0), int(left + bw), int(bottom)


def read_config():
    js = ("global.window={};require(process.argv[1]);"
          "process.stdout.write(JSON.stringify(window.WEDDING.dressCode))")
    return json.loads(subprocess.check_output(["node", "-e", js, str(ROOT / "js" / "config.js")]))


def jobs(dress):
    """{photo path: set of hex colours}"""
    wanted = {}
    for side in ("bride", "groom"):
        for event in ("reception", "marriage"):
            for who in ("women", "men"):
                group = dress[side][event][who]
                for _, photo in group["looks"]:
                    wanted.setdefault(photo, set()).update(h.lower() for _, h in group["colours"])
    return wanted


def garment_mask(session, image, classes):
    mean = np.array([0.485, 0.456, 0.406], np.float32)
    std = np.array([0.229, 0.224, 0.225], np.float32)
    x = np.asarray(image.resize((512, 512), Image.BILINEAR), np.float32) / 255
    x = ((x - mean) / std).transpose(2, 0, 1)[None]
    logits = session.run(None, {session.get_inputs()[0].name: x})[0][0]
    big = np.stack([np.asarray(Image.fromarray(c, "F").resize(image.size, Image.BICUBIC)) for c in logits])
    big -= big.max(0, keepdims=True)
    prob = np.exp(big)
    prob /= prob.sum(0, keepdims=True)
    mask = np.clip((prob[classes].sum(0) - 0.3) / 0.4, 0, 1)
    soft = Image.fromarray((mask * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.8))
    return np.asarray(soft, np.float32) / 255


M = np.array([[0.4124, 0.3576, 0.1805], [0.2126, 0.7152, 0.0722], [0.0193, 0.1192, 0.9505]])
WHITE = np.array([0.95047, 1.0, 1.08883])


def to_lab(rgb):
    lin = np.where(rgb > 0.04045, ((rgb + 0.055) / 1.055) ** 2.4, rgb / 12.92)
    xyz = lin @ M.T / WHITE
    f = np.where(xyz > 0.008856, np.cbrt(xyz), 7.787 * xyz + 16 / 116)
    return np.stack([116 * f[..., 1] - 16, 500 * (f[..., 0] - f[..., 1]), 200 * (f[..., 1] - f[..., 2])], -1)


def to_rgb(lab):
    fy = (lab[..., 0] + 16) / 116
    f = np.stack([fy + lab[..., 1] / 500, fy, fy - lab[..., 2] / 200], -1)
    xyz = np.where(f ** 3 > 0.008856, f ** 3, (f - 16 / 116) / 7.787) * WHITE
    lin = np.clip(xyz @ np.linalg.inv(M).T, 0, 1)
    return np.where(lin > 0.0031308, 1.055 * lin ** (1 / 2.4) - 0.055, 12.92 * lin)


def ramp(x, start, end):
    return np.clip((x - start) / (end - start), 0, 1)


def shade(lab, median, target):
    """Keep the photo's folds and shadows; move only the overall shade and hue."""
    L, a, b = lab[..., 0], lab[..., 1], lab[..., 2]
    new_l = target[0] + (L - median[0]) * 0.9
    new_l = np.where(new_l < 14, 14 * np.exp((new_l - 14) / 14), new_l)
    new_l = np.where(new_l > 90, 100 - 10 * np.exp(-(new_l - 90) / 10), new_l)
    chroma = np.clip(1 - np.abs(new_l - target[0]) / 130, 0.6, 1)
    return np.stack([new_l,
                     target[1] * chroma + (a - median[1]) * 0.15,
                     target[2] * chroma + (b - median[2]) * 0.15], -1)


def dye(lab, mask, hex_colour, photo):
    target = to_lab(np.array([int(hex_colour[i:i + 2], 16) for i in (1, 3, 5)]) / 255)
    median = np.median(lab[mask > 0.6], axis=0)
    L, a, b = lab[..., 0], lab[..., 1], lab[..., 2]
    weight = mask.copy()
    kind = photo.split("-")[0]
    if kind == "suit":                       # leave the shirt under the jacket alone
        weight *= 1 - ramp(L - median[0], 20, 32)
    if photo in DARK_WITH_GOLD:
        weight *= 1 - 0.9 * ramp(b, 8, 20) * ramp(L - median[0], 10, 24)
    elif kind in ("saree", "lehenga", "gown"):  # keep gold borders and embroidery
        gold = ramp(b, 24, 38) * (1 - ramp(a, 20, 32)) * ramp(np.hypot(a - median[1], b - median[2]), 24, 40)
        weight *= 1 - 0.85 * gold
    if photo in FLOWERS:
        weight *= 1 - ramp(b, 30, 45) * ramp(L, 40, 55) * ramp(a, 12, 28)

    new = shade(lab, median, target)
    if photo in CONTRAST_BLOUSE:
        blouse = ramp(median[0] - L, 12, 22) * ramp(a, 35, 48)
        part = (mask > 0.6) & (blouse > 0.5)
        if part.sum() > 200:
            own = shade(lab, np.median(lab[part], axis=0), target - np.array([5, 0, 0]))
            new = new + (own - new) * blouse[..., None]
    return lab + (new - lab) * weight[..., None]


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    session = ort.InferenceSession(sys.argv[1], providers=["CPUExecutionProvider"])
    OUT.mkdir(parents=True, exist_ok=True)
    made = 0
    for photo, colours in jobs(read_config()).items():
        image = Image.open(ROOT / photo).convert("RGB")
        name = Path(photo).stem
        mask = garment_mask(session, image, classes_for(name))
        if name in SHIRT_ENDS:
            rows = np.linspace(0, 1, image.height)[:, None]
            mask = mask * (1 - ramp(rows, SHIRT_ENDS[name][1] - 0.004, SHIRT_ENDS[name][1] + 0.004))
        if (mask > 0.6).sum() < 500:
            print(f"! no clothing found in {photo}, skipped")
            continue
        lab = to_lab(np.asarray(image, np.float64) / 255)
        box = crop_box(garment_mask(session, image, ALL_CLOTHES), image.size)
        save = lambda img, path: img.crop(box).save(path, quality=80, optimize=True, progressive=True)
        save(image, OUT / f"{name}.jpg")
        for colour in sorted(colours):
            result = Image.fromarray((to_rgb(dye(lab, mask, colour, name)) * 255 + 0.5).astype(np.uint8))
            save(result, OUT / f"{name}_{colour[1:]}.jpg")
            made += 1
        print(f"{name}: {len(colours)} colours, outfit covers {mask.mean():.0%} of the photo")
    print(f"{made} images written to {OUT}")


if __name__ == "__main__":
    main()
