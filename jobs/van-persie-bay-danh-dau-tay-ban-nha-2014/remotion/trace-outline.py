"""Tách đường bao Ronaldo, chân trái, chân phải khỏi mặt cỏ trong đoạn quay chậm của F2 (khung 330-370).
Chạy: .venv/bin/python jobs/<slug>/remotion/trace-outline.py [thư mục xem thử]
Xương chân đặt tay ở vài khung chính, nội suy ở giữa; đường bao lấy từ ảnh thật."""
import json, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ni
SLUG = "van-persie-bay-danh-dau-tay-ban-nha-2014"
SRC = f"public/jobs/{SLUG}/clip/%04d.jpg"
X0, Y0, X1, Y1 = 740, 300, 1500, 900
# khung: (hông, gối, cổ chân, mũi giày)
LEFT = {330: None, 334: [(977,632),(949,638),(887,677),(857,674)], 337: [(1035,627),(998,613),(931,649),(906,638)], 340: [(1087,604),(1061,582),(991,621),(963,606)],
 343: [(1146,591),(1118,566),(1041,587),(1013,576)], 346: [(1195,587),(1167,565),(1071,568),(1051,553)], 349: [(1239,583),(1194,576),(1098,570),(1073,562)],
 352: [(1236,594),(1197,588),(1107,597),(1075,595)], 355: [(1224,617),(1178,617),(1086,636),(1058,641)], 358: [(1205,628),(1154,626),(1068,676),(1034,690)],
 361: [(1174,631),(1118,648),(1050,716),(1017,741)], 364: [(1133,642),(1071,662),(1015,750),(985,778)], 367: [(1081,654),(1014,680),(946,766),(910,789)]}
RIGHT = {330: None, 334: [(983,660),(964,700),(964,768),(960,790)], 337: [(1038,649),(1026,694),(1029,762),(1024,790)], 340: [(1092,638),(1073,672),(1092,745),(1098,779)],
 343: [(1140,624),(1107,653),(1150,715),(1161,737)], 346: [(1178,608),(1125,624),(1167,675),(1182,698)], 349: [(1228,579),(1171,574),(1160,636),(1158,664)],
 352: [(1231,549),(1186,538),(1115,588),(1090,606)], 355: [(1241,566),(1195,521),(1100,512),(1072,519)], 358: [(1211,571),(1171,521),(1121,442),(1109,408)],
 361: [(1177,586),(1163,524),(1127,428),(1138,383)], 364: [(1145,597),(1141,524),(1131,423),(1162,383)], 367: [(1121,597),(1124,524),(1121,423),(1160,391)]}
LEFT[330] = [(905,652),(885,668),(842,722),(815,725)]; RIGHT[330] = [(910,672),(893,708),(880,772),(870,792)]
W = [36, 27, 27]  # bán kính quanh đùi, cẳng chân, bàn chân

def bones(K, n):
    ks = sorted(K); a = max([k for k in ks if k <= n]); b = min([k for k in ks if k >= n], default=a)
    t = 0 if a == b else (n - a) / (b - a)
    return np.array(K[a], float) * (1 - t) + np.array(K[b], float) * t
yy, xx = np.mgrid[Y0:Y1, X0:X1]
def reach(B):  # khoảng cách chuẩn hóa tới xương (dưới 1 là thuộc chân)
    best = np.full(xx.shape, 9.0)
    for (p, q), w in zip(zip(B, B[1:]), W):
        d = q - p; t = np.clip(((xx - p[0]) * d[0] + (yy - p[1]) * d[1]) / max(1, d @ d), 0, 1)
        best = np.minimum(best, np.hypot(xx - p[0] - t * d[0], yy - p[1] - t * d[1]) / w)
    return best
def biggest(m):
    l, k = ni.label(m)
    return m if k < 2 else l == 1 + np.argmax(ni.sum(m, l, range(1, k + 1)))
DIRS = [(0,1),(1,1),(1,0),(1,-1),(0,-1),(-1,-1),(-1,0),(-1,1)]
def contour(m):  # dò biên Moore, làm mượt, trả về tọa độ khung hình gốc
    m = np.pad(biggest(ni.binary_fill_holes(m)), 1); ys, xs = np.nonzero(m)
    if len(ys) < 60: return []
    s = c = (int(ys[0]), int(xs[0])); d = 0; out = []
    for _ in range(9000):
        out.append(c)
        for i in range(8):
            k = (d + 5 + i) % 8; q = (c[0] + DIRS[k][0], c[1] + DIRS[k][1])
            if m[q]: c, d = q, k; break
        if c == s and len(out) > 20: break
    p = ni.gaussian_filter1d(np.array(out, float), 2.4, axis=0, mode="wrap")[::4]
    return [[round(float(x) - 1 + X0, 1), round(float(y) - 1 + Y0, 1)] for y, x in p]
res, tiles = {}, []
for n in range(330, 368):
    im = Image.open(SRC % n).convert("RGB"); a = np.asarray(im).astype(float)[Y0:Y1, X0:X1]
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    m = ~((g > r * 1.12) & (g > b * 1.35) & (g > 45)) | (g < 84)
    m = ni.binary_closing(ni.binary_opening(m), iterations=2)
    L, R = bones(LEFT, n), bones(RIGHT, n); dl, dr = reach(L), reach(R)
    hip = (L[0] + R[0]) / 2
    near = np.minimum(dl, dr) < 1.35                         # không lấy hậu vệ đứng cạnh
    torso = xx > hip[0] - 45
    body = biggest(m & (near | torso) & (xx > min(L[3][0], R[3][0]) - 12))  # bỏ bàn tay hậu vệ
    left = body & (dl < 1) & ((dl <= dr) | (349 <= n <= 353)); right = body & (dr < 1) & (dr < dl)
    res[n] = dict(body=contour(body), left=contour(ni.binary_opening(left, iterations=2)), right=contour(ni.binary_opening(right, iterations=2)),
                  L=L.round(1).tolist(), R=R.round(1).tolist(), hip=hip.round(1).tolist())
    if len(sys.argv) > 1 and n % 3 != 2:
        t = im.crop((X0, Y0, X1, Y1)); dr_ = ImageDraw.Draw(t)
        for k, c in (("body", "white"), ("right", "cyan"), ("left", "yellow")):
            if res[n][k]: dr_.line([(x - X0, y - Y0) for x, y in res[n][k] + res[n][k][:1]], fill=c, width=3)
        dr_.text((10, 10), str(n), fill="red", font_size=40); tiles.append(t.resize((570, 450)))
json.dump(res, open(f"jobs/{SLUG}/remotion/outline.json", "w"), separators=(",", ":"))
if tiles:
    o = Image.new("RGB", (570 * 5, 450 * ((len(tiles) + 4) // 5)))
    for i, t in enumerate(tiles): o.paste(t, ((i % 5) * 570, i // 5 * 450))
    o.save(sys.argv[1] + "/trace.png")
print(len(res), "khung;", {k: min(len(v[k]) for v in res.values()) for k in ("body", "left", "right")})
