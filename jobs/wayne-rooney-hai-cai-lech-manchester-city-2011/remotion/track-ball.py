"""Dò quả bóng vàng và độ trôi máy quay: đoạn trực tiếp (33-90) và đoạn phát lại (446-480).
Mốc đặt tay ở vài khung, máy tìm màu vàng quanh đường nội suy. Chạy: .venv/bin/python jobs/<slug>/remotion/track-ball.py [thư mục xem thử]"""
import json, sys, numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ni
S = "wayne-rooney-hai-cai-lech-manchester-city-2011"; SRC = f"public/jobs/{S}/clip/%04d.jpg"
SEED = [{33: (1372, 660), 34: (1364, 612), 35: (1355, 567), 36: (1346, 524), 38: (1303, 455), 41: (1243, 368), 44: (1184, 307), 48: (1116, 239), 68: (878, 207), 71: (844, 232), 73: (827, 252), 75: (807, 278), 76: (847, 272), 80: (1045, 232), 87: (1271, 230), 90: (1265, 250)},
        {450: (1846, 97), 454: (1650, 118), 456: (1545, 180), 458: (1400, 285), 459: (1310, 368), 460: (1178, 452), 461: (1032, 560), 462: (1038, 508), 463: (1085, 415), 464: (1138, 315), 466: (1260, 140), 468: (1406, 25)}]
pos, pan, miss = {}, {}, []
load = lambda n: np.asarray(Image.open(SRC % n).convert("RGB")).astype(float)
def shift(a, b):
    f = lambda x: (lambda g: (g - g.mean()) * np.outer(np.hanning(g.shape[0]), np.hanning(g.shape[1])))(x[::2, ::2].mean(2))
    q = np.fft.fft2(f(a)) * np.conj(np.fft.fft2(f(b))); c = np.fft.ifft2(q / (abs(q) + 1e3)).real; i = np.unravel_index(c.argmax(), c.shape)
    return [2 * int(i[1] - (c.shape[1] if i[1] > c.shape[1] // 2 else 0)), 2 * int(i[0] - (c.shape[0] if i[0] > c.shape[0] // 2 else 0))]
for K in SEED:
    ks = sorted(K); prev = None
    for n in range(ks[0], ks[-1] + 1):
        a = load(n); g = np.array([np.interp(n, ks, [K[k][j] for k in ks]) for j in (0, 1)])
        w = 16 if n in K else 34; big = K is SEED[1]; w = w * (2 if big else 1)
        x0, y0 = int(max(0, g[0] - w)), int(max(0, g[1] - w)); c = a[y0:int(g[1] + w), x0:int(g[0] + w)]
        yel = np.clip(np.minimum(c[..., 0], c[..., 1]) - c[..., 2] - (95 if big else 62), 0, None) * (c[..., 0] > (150 if big else 140)) * (c[..., 0] > c[..., 1] * .86)
        l, k = ni.label(yel > 0); p = g
        if k:
            m = ni.sum(yel, l, range(1, k + 1)); i = int(np.argmax(m)) + 1
            if (l == i).sum() >= (60 if big else 5): cy, cx = ni.center_of_mass(yel, l, i); p = np.array([cx + x0, cy + y0])
            else: miss.append(n)
        else: miss.append(n)
        pos[n] = [round(float(v), 1) for v in p]
        s = [0, 0] if prev is None else shift(a, prev); q = pan.get(n - 1, [0, 0]) if prev is not None else [0, 0]
        pan[n] = [q[0] + s[0], q[1] + s[1]]; prev = a
# khung 49-66 bóng lẫn vào khán đài: khớp đường cong trơn trên tọa độ đã khử trôi máy quay
good = [n for n in range(36, 76) if n not in range(49, 67) and (n not in miss or n in SEED[0])]
fix = [np.polyfit(good, [pos[n][j] - pan[n][j] for n in good], 4) for j in (0, 1)]
off = {n: [pos[n][j] - pan[n][j] - np.polyval(fix[j], n) for j in (0, 1)] for n in (48, 67)}   # nối liền hai đầu, không để gãy khúc
for n in range(49, 67): pos[n] = [round(float(np.polyval(fix[j], n) + pan[n][j] + np.interp(n, (48, 67), (off[48][j], off[67][j]))), 1) for j in (0, 1)]
json.dump({"ball": {str(k): v for k, v in pos.items()}, "pan": {str(k): v for k, v in pan.items()}}, open(f"jobs/{S}/remotion/ball.json", "w"))
print("nội suy, không thấy màu:", miss); print({n: pos[n] for n in (35, 45, 55, 65, 75, 80, 87, 456, 461, 464)}); print({n: pan[n] for n in (35, 55, 75, 87, 456, 461, 466)})
if len(sys.argv) > 1:
    o = Image.new("RGB", (1920, 1440))
    for i, n in enumerate((34, 40, 48, 55, 62, 69, 75, 80, 87, 456, 461, 464)):
        t = Image.open(SRC % n).convert("RGB"); d = ImageDraw.Draw(t); r = 40 if n > 400 else 16
        d.ellipse([pos[n][0]-r, pos[n][1]-r, pos[n][0]+r, pos[n][1]+r], outline="magenta", width=3)
        x, y = pos[n]; t = t.crop((int(x-320), int(y-240), int(x+320), int(y+240))).resize((480, 360)); ImageDraw.Draw(t).text((8, 8), str(n), fill="yellow", font_size=36); o.paste(t, (i % 4 * 480, i // 4 * 360))
    o.save(sys.argv[1] + "/ball.png")
