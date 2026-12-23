#!/usr/bin/env python3
"""Tách nền ảnh chân dung theo đường viền kẻ tay.
  .venv/bin/python -I cutout.py grid <ảnh> <lưới.png> [x0 y0 x1 y1]   lưới tọa độ để đọc đường viền
  .venv/bin/python -I cutout.py cut  <ảnh> <viền.json> <ra.png> [đỏ lục lam]
viền.json: danh sách [x, y] theo pixel ảnh gốc, đi một vòng quanh nhân vật. Ba số cuối nhân vào từng kênh màu."""
import json, sys
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter
if len(sys.argv) < 4 or sys.argv[1] not in ('grid', 'cut'): sys.exit(__doc__)
mode, im = sys.argv[1], Image.open(sys.argv[2]).convert('RGB')
if mode == 'grid':
    x0, y0, x1, y1 = map(int, sys.argv[4:8]) if len(sys.argv) >= 8 else (0, 0, *im.size)
    s = 1400 / max(x1 - x0, y1 - y0); step = next(k for k in (10, 20, 50, 100, 200, 500, 1000) if k * s >= 60)
    c = im.crop((x0, y0, x1, y1)).resize((round((x1 - x0) * s), round((y1 - y0) * s)), Image.LANCZOS); d = ImageDraw.Draw(c)
    for x in range(-(-x0 // step) * step, x1, step): d.line([(x - x0) * s, 0, (x - x0) * s, c.height], fill='cyan'); d.text(((x - x0) * s + 2, 2), str(x), fill='yellow', stroke_width=1, stroke_fill='black')
    for y in range(-(-y0 // step) * step, y1, step): d.line([0, (y - y0) * s, c.width, (y - y0) * s], fill='cyan'); d.text((2, (y - y0) * s + 2), str(y), fill='yellow', stroke_width=1, stroke_fill='black')
    c.save(sys.argv[3]); sys.exit()
p = json.load(open(sys.argv[3]))
if len(p) < 20: sys.exit('Đường viền cần ít nhất 20 điểm')
for _ in range(3):  # Chaikin: bo góc
    p = [q for a, b in zip(p, p[1:] + p[:1]) for q in ((a[0] * .75 + b[0] * .25, a[1] * .75 + b[1] * .25), (a[0] * .25 + b[0] * .75, a[1] * .25 + b[1] * .75))]
K = max(1, min(2, 2400 / max(im.size))); size = (round(im.width * K), round(im.height * K))
big = im.filter(ImageFilter.MedianFilter(3)).filter(ImageFilter.GaussianBlur(.7)).resize(size, Image.LANCZOS).filter(ImageFilter.UnsharpMask(7, 75, 3))
tone = list(map(float, sys.argv[5:8])) if len(sys.argv) >= 8 else [1, 1, 1]
big = Image.merge('RGB', [ch.point([min(255, int(v * t)) for v in range(256)]) for ch, t in zip(big.split(), tone)])
big = ImageEnhance.Contrast(big).enhance(1.08); m = Image.new('L', size, 0)
ImageDraw.Draw(m).polygon([(x * K, y * K) for x, y in p], fill=255); big.putalpha(m.filter(ImageFilter.GaussianBlur(2.2))); big.save(sys.argv[4])
