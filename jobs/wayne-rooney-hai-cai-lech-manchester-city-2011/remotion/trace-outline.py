"""Đường bao Rooney, chân trái, chân phải trong đoạn phát lại (453-467).
Xương đặt tay từng khung; trên nền cỏ thì lấy biên theo màu, trên nền lưới và biển quảng cáo thì theo bề dày quanh xương.
Chạy: .venv/bin/python jobs/<slug>/remotion/trace-outline.py [thư mục xem thử]"""
import json, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ni
SLUG = "wayne-rooney-hai-cai-lech-manchester-city-2011"; SRC = f"public/jobs/{SLUG}/clip/%04d.jpg"
X0, Y0, Z = 560, 320, 760 / 620   # tọa độ dưới đây đo trên ảnh cắt 760x760 thu còn 620
X1, Y1 = 1320, 1080
# khung: đầu, cổ, hông phải, hông trái, (gối, cổ chân, mũi) trái, (gối, cổ chân, mũi) phải, các tay (vai, bàn tay)
K = {
 453: [(224,285),(215,315),(202,425),(250,425),[(278,465),(262,502),(258,542)],[(198,475),(192,522),(187,560)],[((245,322),(325,344))]],
 454: [(238,252),(232,290),(210,420),(262,415),[(293,440),(268,508),(270,548)],[(210,475),(205,530),(203,573)],[((205,300),(258,250)),((255,318),(302,350))]],
 455: [(242,238),(240,280),(220,400),(275,398),[(318,420),(295,490),(290,526)],[(227,475),(226,545),(227,584)],[((225,285),(303,212))]],
 456: [(262,230),(255,270),(240,385),(290,382),[(343,405),(335,470),(362,500)],[(245,460),(243,545),(252,594)],[((245,275),(343,198))]],
 457: [(295,227),(285,258),(255,370),(305,368),[(363,385),(375,450),(425,462)],[(262,455),(250,525),(264,573)],[((275,262),(373,207))]],
 458: [(295,230),(285,268),(270,360),(318,365),[(388,385),(405,440),(460,448)],[(285,420),(258,490),(248,537)],[((275,278),(368,228))]],
 459: [(318,245),(295,275),(282,365),(332,383),[(395,400),(412,452),(465,476)],[(306,352),(278,420),(250,492)],[((300,400),(325,460))]],
 460: [(286,268),(285,300),(300,370),(345,392),[(413,425),(398,480),(435,520)],[(316,285),(318,310),(320,322)],[((285,292),(242,300)),((315,440),(345,502))]],
 461: [(292,287),(275,325),(300,370),(335,400),[(415,440),(372,498),(362,535)],[(322,305),(343,225),(360,196)],[((275,328),(182,340)),((318,452),(335,508))]],
 462: [(288,310),(262,350),(300,372),(340,402),[(405,437),(335,498),(318,515)],[(326,322),(360,232),(385,182)],[((262,350),(120,358))]],
 463: [(275,342),(258,380),(305,375),(345,405),[(402,427),(312,493),(268,520)],[(335,322),(370,226),(408,182)],[((258,385),(82,350)),((310,490),(324,605))]],
 464: [(272,378),(258,420),(310,378),(350,415),[(400,427),(305,490),(242,490)],[(342,322),(376,222),(415,183)],[((255,420),(95,332)),((305,500),(310,619))]],
 465: [(285,422),(275,470),(312,415),(365,480),[(405,427),(300,475),(240,480)],[(347,340),(376,232),(405,192)],[((262,445),(147,328)),((290,520),(305,619))]],
 466: [(285,560),(280,530),(335,425),(385,500),[(415,440),(338,465),(285,470)],[(357,350),(376,265),(398,206)],[((262,500),(230,352))]],
 467: [(290,600),(300,560),(368,440),(410,520),[(438,482),(360,478),(322,478)],[(372,370),(386,295),(395,248)],[((298,500),(316,400))]],
}
yy, xx = np.mgrid[Y0:Y1, X0:X1]
def cap(p, q, a, b):
    """Khoảng cách chuẩn hóa tới đoạn p-q, bề dày đổi từ a tới b (px khung gốc)."""
    p, q = (np.array(v, float) * Z + (X0, Y0) for v in (p, q)); d = q - p
    t = np.clip(((xx - p[0]) * d[0] + (yy - p[1]) * d[1]) / max(1, d @ d), 0, 1)
    return np.hypot(xx - p[0] - t * d[0], yy - p[1] - t * d[1]) / (a + (b - a) * t)
def biggest(m):
    l, k = ni.label(m); return m if k < 2 else l == 1 + np.argmax(ni.sum(m, l, range(1, k + 1)))
DIRS = [(0,1),(1,1),(1,0),(1,-1),(0,-1),(-1,-1),(-1,0),(-1,1)]
def contour(m):
    m = np.pad(biggest(ni.binary_fill_holes(m)), 1); ys, xs = np.nonzero(m)
    if len(ys) < 60: return []
    s = c = (int(ys[0]), int(xs[0])); d = 0; out = []
    for _ in range(9000):
        out.append(c)
        for i in range(8):
            k = (d + 5 + i) % 8; q = (c[0] + DIRS[k][0], c[1] + DIRS[k][1])
            if m[q]: c, d = q, k; break
        if c == s and len(out) > 20: break
    p = ni.gaussian_filter1d(np.array(out, float), 3, axis=0, mode="wrap")[::4]
    return [[round(float(x) - 1 + X0, 1), round(float(y) - 1 + Y0, 1)] for y, x in p]
res, tiles = {}, []
for n, (head, neck, hr, hl, L, R, arms) in K.items():
    im = Image.open(SRC % n).convert("RGB"); a = np.asarray(im).astype(float)[Y0:Y1, X0:X1]; r, g, b = a[..., 0], a[..., 1], a[..., 2]
    grass = (g > r * 1.04) & (g > b * 1.3) & (g > 98); white = (a.min(2) > 150)
    leg = lambda h, q: np.minimum.reduce([cap(h, q[0], 36, 27), cap(q[0], q[1], 25, 17), cap(q[1], q[2], 18, 17)])
    dl, dr = leg(hl, L), leg(hr, R)
    core = np.minimum.reduce([cap(head, head, 22, 22), cap(neck, tuple((np.array(hr) + hl) / 2), 40, 46), cap(hr, hl, 38, 38), *[cap(p, q, 20, 13) for p, q in arms]])
    al = np.minimum.reduce([dl, dr, core]); soft = ni.uniform_filter(grass.astype(float), 9) > .5   # gần đó là cỏ: tin màu
    m = np.where(soft | grass, (al < 1.3) & ~grass, al < 1)
    m |= np.minimum(cap(L[1], L[2], 14, 13), cap(R[1], R[2], 14, 13)) < 1   # giày tối, nhòe vào cỏ: tin xương
    m = ni.binary_opening(ni.binary_closing(m, iterations=3), iterations=2); body = biggest(m)
    left, right = body & (dl < 1.25) & (dl <= dr), body & (dr < 1.25) & (dr < dl)
    P = lambda *q: [[round(v[0] * Z + X0, 1), round(v[1] * Z + Y0, 1)] for v in q]; hip = P(tuple((np.array(hr) + hl) / 2))[0]
    res[n] = dict(body=contour(body), left=contour(left), right=contour(right), L=P(hl, *L), R=P(hr, *R), hip=hip, head=P(head)[0])
    if len(sys.argv) > 1:
        t = im.crop((X0, Y0, X1, Y1)); q = ImageDraw.Draw(t)
        for k, c in (("body", "white"), ("right", "cyan"), ("left", "yellow")):
            if res[n][k]: q.line([(x - X0, y - Y0) for x, y in res[n][k] + res[n][k][:1]], fill=c, width=3)
        q.text((10, 10), str(n), fill="red", font_size=50); tiles.append(t.resize((500, 500)))
json.dump(res, open(f"jobs/{SLUG}/remotion/outline.json", "w"), separators=(",", ":"))
if tiles:
    o = Image.new("RGB", (2500, 1500))
    for i, t in enumerate(tiles): o.paste(t, (i % 5 * 500, i // 5 * 500))
    o.save(sys.argv[1] + "/trace.png")
print(len(res), "khung", {k: min(len(v[k]) for v in res.values()) for k in ("body", "left", "right")})
