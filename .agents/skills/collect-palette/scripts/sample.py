"""Suggest prominent visible colors in a local reference image. Requires Pillow."""
import argparse
from collections import Counter

from PIL import Image


def samples(image):
    # Keep only opaque pixels. Use frequent actual pixels within coarse RGB bins.
    image = image.convert("RGBA")
    stride = max(1, int((image.width * image.height / 250000) ** 0.5))
    bins = {}
    for y in range(0, image.height, stride):
        for x in range(0, image.width, stride):
            r, g, b, a = image.getpixel((x, y))
            if a == 255:
                key = r // 32, g // 32, b // 32
                bins.setdefault(key, Counter())[r, g, b] += 1
    ordered = sorted(bins.values(), key=lambda c: sum(c.values()), reverse=True)
    total = sum(sum(c.values()) for c in ordered)
    if not total:
        raise ValueError("No opaque samples. Inspect transparency separately.")
    for counts in ordered[:20]:
        rgb = counts.most_common(1)[0][0]
        yield "#%02X%02X%02X" % rgb, sum(counts.values()) / total


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("image")
    args = parser.parse_args()
    with Image.open(args.image) as source:
        for color, share in samples(source):
            print(f"{color}  {share:6.2%} of sampled pixels in this color bin")
