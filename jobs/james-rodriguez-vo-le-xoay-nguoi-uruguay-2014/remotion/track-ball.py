"""Dò tâm quả bóng và độ trôi máy quay trên các khung quay chậm 330-367 của F2.
Chạy: .venv/bin/python jobs/<slug>/remotion/track-ball.py  ->  ball.json"""
import json, numpy as np
from PIL import Image
from scipy import ndimage as ni
S = "james-rodriguez-vo-le-xoay-nguoi-uruguay-2014"; SRC = f"public/jobs/{S}/clip/%04d.jpg"
A = {n: np.asarray(Image.open(SRC % n).convert("RGB")).astype(float) for n in range(330, 368)}
prev = np.array([1133., 417.]); pos = {357: prev.tolist()}
def find(n, guess):
    a = A[n]; m = (a.min(2) > 120) & (a.max(2) - a.min(2) < 70); m = ni.binary_closing(ni.binary_opening(m, iterations=2), iterations=3)
    l, k = ni.label(m); best = None
    for i, sl in enumerate(ni.find_objects(l), 1):
        h, w = sl[0].stop - sl[0].start, sl[1].stop - sl[1].start; ar = (l[sl] == i).sum()
        if not (24 <= h <= 90 and 24 <= w <= 110 and ar > .45 * h * w): continue
        c = np.array([(sl[1].start + sl[1].stop) / 2, (sl[0].start + sl[0].stop) / 2]); d = np.hypot(*(c - guess))
        if d < 75 and (best is None or d < best[0]): best = (d, c, w, h)
    return best
for rng in (range(356, 329, -1), range(358, 368)):
    p = prev.copy(); v = np.zeros(2)
    for n in rng:
        b = find(n, p + v)
        if b: v = (b[1] - p) * .7 + v * .3 if n != rng[0] else b[1] - p; p = b[1]; pos[n] = p.tolist()
        else: p = p + v; print("thiếu", n)
def shift(a, b):  # vạch sân bên phải, đứng yên ngoài đời
    f = lambda x: (lambda g: (g - g.mean()) * np.outer(np.hanning(g.shape[0]), np.hanning(g.shape[1])))(x[180:900, 1330:1900].mean(2))
    q = np.fft.fft2(f(a)) * np.conj(np.fft.fft2(f(b))); c = np.fft.ifft2(q / (abs(q) + 1e3)).real; i = np.unravel_index(c.argmax(), c.shape)
    return [int(i[1] - (c.shape[1] if i[1] > c.shape[1] // 2 else 0)), int(i[0] - (c.shape[0] if i[0] > c.shape[0] // 2 else 0))]
pan = {330: [0, 0]}
for n in range(331, 368): s = shift(A[n], A[n - 1]); pan[n] = [pan[n - 1][0] + s[0], pan[n - 1][1] + s[1]]
json.dump({"ball": {str(k): [round(x, 1) for x in pos[k]] for k in sorted(pos)}, "pan": {str(k): v for k, v in pan.items()}}, open(f"jobs/{S}/remotion/ball.json", "w"))
print({k: [round(x) for x in pos[k]] for k in sorted(pos)}); print(pan)
from PIL import ImageDraw
o = Image.new("RGB", (1920, 1080))
for i, n in enumerate((330, 336, 341, 345, 349, 353, 357, 359, 364)):
    t = Image.open(SRC % n).convert("RGB"); d = ImageDraw.Draw(t)
    if n in pos: x, y = pos[n]; d.ellipse([x-34, y-34, x+34, y+34], outline="magenta", width=5)
    q = [pos[357][j] - pan[357][j] + pan[n][j] for j in (0, 1)]; d.ellipse([q[0]-26, q[1]-26, q[0]+26, q[1]+26], outline="yellow", width=5)
    o.paste(t.resize((640, 360)), (i % 3 * 640, i // 3 * 360))
o.save("/tmp/claude-1000/s/043456911732/scratchpad/foot/ball.png")
