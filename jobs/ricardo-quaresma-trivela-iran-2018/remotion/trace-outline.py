"""Đường bao toàn thân Quaresma (đầu, hai tay, thân, hai chân, giày), góc quay chậm phía khung thành, khung 527-541. Chân phải chạm bóng khoảng khung 529-530.
Khớp xương đặt tay ở 7 khung chính, nội suy ở giữa; mép thật tìm bằng graph cut; đường bao được nới ra ngoài thân PAD px.
Chạy: .venv/bin/python jobs/<slug>/remotion/trace-outline.py [thư mục xem thử] [khung ...]"""
import json, sys
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ni
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import breadth_first_order, maximum_flow
SLUG = "ricardo-quaresma-trivela-iran-2018"
SRC = f"public/jobs/{SLUG}/clip/%04d.jpg"
PAD = 9
# Tọa độ trên footage 1280x720 (xử lý ở 1920x1080). H đầu, N cổ, L tay phải của anh (bên trái hình), R tay trái, T áo, S quần,
# A chân phải (chân sút): hông, gối, ống, cổ chân, gót, mũi; B chân trái (chân trụ); O bóng
K = {
527: dict(H=[(721,210),(721,240)],N=[(718,250),(718,265)],L=[(662,330),(662,365),(671,400),(690,430)],R=[(800,252),(840,240),(868,225),(885,212)],T=[(653,330),(658,285),(697,255),(738,245),(770,243),(800,243),(800,258),(768,272),(764,345),(682,345),(674,312),(670,330)],S=[(682,345),(764,345),(778,380),(810,435),(775,447),(750,437),(735,428),(704,435),(687,395)],A=[(715,390),(728,440),(735,490),(740,535),(741,545),(742,550)],B=[(755,385),(790,440),(803,490),(812,540),(816,556),(822,572)],O=(765,551)),
529: dict(H=[(719,210),(718,240)],N=[(713,250),(712,262)],L=[(659,332),(660,357),(668,394),(684,427)],R=[(798,250),(836,244),(861,236),(877,223)],T=[(650,325),(655,283),(695,250),(735,240),(765,238),(799,238),(798,258),(768,268),(762,340),(680,345),(674,308),(672,328)],S=[(680,345),(762,340),(778,370),(810,428),(775,444),(752,435),(735,415),(706,425),(688,398)],A=[(718,385),(736,431),(738,490),(742,535),(742,545),(744,550)],B=[(760,385),(780,448),(796,490),(805,532),(809,556),(818,572)],O=(765,546)),
531: dict(H=[(717,211),(712,240)],N=[(708,250),(708,262)],L=[(658,319),(656,357),(660,390),(669,419)],R=[(796,255),(821,259),(837,250),(856,250)],T=[(648,319),(652,269),(688,242),(735,227),(771,236),(798,246),(792,265),(769,261),(762,336),(679,344),(671,307),(669,319)],S=[(679,344),(762,336),(781,377),(806,436),(787,436),(758,428),(748,402),(715,402),(686,378)],A=[(715,375),(740,417),(746,465),(752,490),(752,505),(754,520)],B=[(765,385),(785,448),(796,503),(804,540),(810,558),(820,574)],O=(781,500)),
533: dict(H=[(707,204),(709,233)],N=[(703,247),(700,256)],L=[(656,312),(648,346),(644,383),(642,408)],R=[(794,254),(815,267),(836,264),(848,264)],T=[(642,306),(648,275),(686,240),(730,221),(765,229),(794,248),(786,262),(763,259),(763,329),(680,333),(671,300),(665,310)],S=[(680,333),(763,329),(777,362),(786,383),(780,417),(771,419),(744,378),(723,410),(688,367)],A=[(712,360),(734,392),(750,417),(768,427),(776,425),(790,400)],B=[(760,395),(776,445),(794,490),(806,530),(811,550),(822,566)],O=(800,453)),
536: dict(H=[(700,200),(702,229)],N=[(698,243),(695,252)],L=[(646,304),(635,338),(627,375),(615,400)],R=[(796,254),(817,269),(835,275),(854,279)],T=[(638,306),(648,269),(683,240),(725,221),(767,233),(798,248),(792,262),(763,262),(767,329),(679,333),(671,296),(658,310)],S=[(679,333),(767,329),(777,358),(785,425),(750,420),(735,395),(715,390),(700,386),(685,362)],A=[(715,345),(735,358),(755,370),(768,382),(777,398),(799,352)],B=[(765,400),(781,437),(794,479),(806,521),(815,545),(827,566)],O=(812,412)),
538: dict(H=[(702,205),(702,232)],N=[(700,245),(698,254)],L=[(642,311),(630,340),(615,365),(600,386)],R=[(794,263),(823,275),(850,284),(869,288)],T=[(636,302),(644,273),(682,240),(732,221),(769,236),(796,252),(788,269),(761,269),(767,319),(682,332),(667,286),(652,307)],S=[(682,332),(767,319),(773,344),(798,400),(797,420),(762,416),(738,388),(712,374),(686,354)],A=[(712,335),(735,335),(755,345),(775,362),(789,380),(798,330)],B=[(770,400),(786,432),(796,469),(805,507),(813,527),(830,548)],O=(832,367)),
541: dict(H=[(704,205),(705,232)],N=[(703,245),(702,254)],L=[(642,302),(625,340),(610,361),(598,376)],R=[(800,263),(829,275),(862,286),(883,292)],T=[(633,302),(644,273),(683,238),(733,221),(775,236),(804,252),(796,271),(767,269),(773,319),(683,332),(669,286),(656,311)],S=[(683,332),(773,319),(787,352),(812,390),(812,407),(779,407),(746,377),(717,373),(692,361)],A=[(715,332),(740,328),(758,340),(781,361),(796,375),(800,323)],B=[(775,385),(804,423),(810,465),(810,494),(819,511),(833,532)],O=(848,323)),
}
CUT = {}   # mảnh nền dính vào người: khung -> [(x, y, bán kính)] ở 1920x1080, ép là nền
KEEP = {}  # mảnh người bị mất, ép là người
RAD = dict(H=[25,24], N=[18,22], L=[14,12,10,12], R=[13,12,10,12], A=[32,24,19,14,13,11], B=[32,23,19,13,13,11])
KEYS = sorted(K)
IMG = lambda n: Image.open(SRC % n).convert("RGB").resize((1920, 1080), Image.LANCZOS)
def pose(n):
    a = max(k for k in KEYS if k <= n); b = min(k for k in KEYS if k >= n); t = (n - a) / max(1, b - a)
    return {k: (np.array(K[a][k], float) * (1 - t) + np.array(K[b][k], float) * t) * 1.5 for k in K[a]}
def field(P, xx, yy):
    """Khoảng cách có dấu (px) tới từng đoạn của bộ xương phồng; âm là nằm trong."""
    F = []
    for k, rad in RAD.items():
        B = P[k]
        for i in range(len(B) - 1):
            p, q = B[i], B[i + 1]; d = q - p; t = np.clip(((xx - p[0]) * d[0] + (yy - p[1]) * d[1]) / max(1, d @ d), 0, 1)
            F.append(np.hypot(xx - p[0] - t * d[0], yy - p[1] - t * d[1]) - (rad[i] + (rad[i + 1] - rad[i]) * t))
    s = xx[0, 1] - xx[0, 0]
    for k in "TS":
        im = Image.new("1", xx.shape[::-1]); ImageDraw.Draw(im).polygon([((x - xx[0, 0]) / s, (y - yy[0, 0]) / s) for x, y in P[k]], fill=1); m = np.asarray(im)
        F.append(s * np.where(m, -ni.distance_transform_edt(m), ni.distance_transform_edt(~m)))
    return np.stack(F)
def lab(a):  # sáng, đỏ-lục, vàng-lam: đủ tách áo vàng, da, cỏ, bảng xanh
    r, g, b = a[..., 0], a[..., 1], a[..., 2]; return np.stack([(r + g + b) / 3 * .6, r - g, ((r + g) / 2 - b) * .7], -1)
def dens(train, X, k=9):  # mật độ màu: k tâm k-means, phương sai riêng
    rng = np.random.default_rng(0); T = train[rng.choice(len(train), min(3000, len(train)), False)]; c = T[rng.choice(len(T), min(k, len(T)), False)]
    for _ in range(12):
        l = ((T[:, None] - c) ** 2).sum(-1).argmin(1); c = np.stack([T[l == j].mean(0) if (l == j).any() else c[j] for j in range(len(c))])
    l = ((T[:, None] - c) ** 2).sum(-1).argmin(1); out = np.full(X.shape[:-1], 1e-7)
    for j in range(len(c)):
        g = T[l == j]
        if len(g) < 4: continue
        v = g.var(0) + 40; out += len(g) / len(T) * np.exp(-.5 * ((X - c[j]) ** 2 / v).sum(-1)) / np.sqrt(v.prod())
    return out
DIRS = [(0,1),(1,1),(1,0),(1,-1),(0,-1),(-1,-1),(-1,0),(-1,1)]
def contour(m, x0, y0, s):
    l, k = ni.label(m)
    if k > 1: m = l == 1 + np.argmax(ni.sum(m, l, range(1, k + 1)))
    m = np.pad(m, 1); ys, xs = np.nonzero(m)
    if len(ys) < 30: return []
    b = c = (int(ys[0]), int(xs[0])); d = 0; out = []
    for _ in range(20000):
        out.append(c)
        for i in range(8):
            k = (d + 5 + i) % 8; q = (c[0] + DIRS[k][0], c[1] + DIRS[k][1])
            if m[q]: c, d = q, k; break
        if c == b and len(out) > 20: break
    p = ni.gaussian_filter1d(np.array(out, float), 1.6, axis=0, mode="wrap")[::3]
    return [[round(float((x - 1) * s + x0 + s / 2), 1), round(float((y - 1) * s + y0 + s / 2), 1)] for y, x in p]
def one(n):
    P = pose(n); S = 2; pts = np.concatenate([P[k] for k in "HNLRTSAB"])
    X0, Y0 = np.maximum(0, pts.min(0) - 90).astype(int); X1, Y1 = np.minimum((1920, 1080), pts.max(0) + 90).astype(int)
    im = IMG(n).crop((X0, Y0, X1, Y1)); w, h = im.width // S, im.height // S
    a = np.asarray(im.resize((w, h), Image.BOX)).astype(float); C = lab(a); yy, xx = np.mgrid[:h, :w]; xx = xx * S + X0 + 1.; yy = yy * S + Y0 + 1.
    F = field(P, xx, yy); D = F.min(0); near = F.argmin(0); ball = np.hypot(xx - P["O"][0], yy - P["O"][1]) < 45
    fg, bg = np.zeros((h, w)), np.zeros((h, w))
    for i in range(len(F)):                                                # màu của từng bộ phận so với nền ngay cạnh nó
        sel = near == i
        if not sel.any(): continue
        ti = C[(F[i] < -6) & ~ball]; to = C[(F[i] < 95) & (D > 16)]
        if len(ti) < 40 or len(to) < 40: continue
        fg[sel], bg[sel] = dens(ti, C[sel]), dens(to, C[sel])
    llr = np.clip(np.log((fg + 1e-9) / (bg + 1e-9)), -5, 5) - np.clip(D / 4, -5, 12) * .8
    llr[D < -9] = 60; llr[D > 15] = -60; llr[(near == 0) & (D > 7)] = -60; llr[ball] = np.where(D[ball] < 1, 60, -60)
    for x, y, q in CUT.get(n, []): llr[np.hypot(xx - x, yy - y) < q] = -60
    for x, y, q in KEEP.get(n, []): llr[np.hypot(xx - x, yy - y) < q] = 60
    # graph cut 8 hướng; cạnh rẻ ở chỗ màu đổi mạnh
    idx = np.arange(h * w).reshape(h, w); g = np.stack([ni.gaussian_filter(a[..., c], .6) for c in range(3)], -1); I, Jn, W = [], [], []
    beta = 1 / (2 * np.mean((g[:, 1:] - g[:, :-1]) ** 2 * 3) + 1e-6)
    for dy, dx, k in ((0, 1, 1), (1, 0, 1), (1, 1, .7), (1, -1, .7)):
        A = (slice(0, h - dy), slice(max(0, -dx), w - max(0, dx))); B = (slice(dy, h), slice(max(0, dx), w - max(0, -dx)))
        we = k * (.2 + 3.2 * np.exp(-beta * ((g[A] - g[B]) ** 2).sum(-1))); I.append(idx[A].ravel()); Jn.append(idx[B].ravel()); W.append(we.ravel())
    I, Jn, W = map(np.concatenate, (I, Jn, W)); s, t = h * w, h * w + 1; u = llr.ravel(); pos, neg = np.nonzero(u > 0)[0], np.nonzero(u < 0)[0]
    r = np.concatenate([I, Jn, np.full(len(pos), s), neg]); c = np.concatenate([Jn, I, pos, np.full(len(neg), t)]); v = np.concatenate([W, W, u[pos], -u[neg]])
    G = coo_matrix(((v * 100).astype(np.int32), (r, c)), shape=(t + 1, t + 1)).tocsr(); fl = maximum_flow(G, s, t).flow; R = G - fl; R.data[R.data < 0] = 0; R.eliminate_zeros()
    m = np.zeros(h * w + 2, bool); m[breadth_first_order(R, s, return_predecessors=False)] = True; m = m[:-2].reshape(h, w)
    m = ni.binary_opening(m, iterations=1); hole, k = ni.label(~m)
    for i in range(1, k + 1):
        if (hole == i).sum() < 40: m[hole == i] = True
    # phóng về cỡ gốc rồi làm mịn mép
    l, k = ni.label(m); m = l == 1 + np.argmax(ni.sum(m, l, range(1, k + 1))); up = ni.zoom(ni.gaussian_filter(m.astype(float), .8), S, order=1) > .5
    tight = contour(up, X0, Y0, 1); up = ni.gaussian_filter((ni.distance_transform_edt(~up) <= PAD).astype(float), 2) > .5; body = contour(up, X0, Y0, 1)
    hl, k = ni.label(~up); holes = [contour(hl == i, X0, Y0, 1) for i in range(1, k + 1) if 900 < (hl == i).sum() and not (hl == i)[0].any() and not (hl == i)[-1].any() and not (hl == i)[:, 0].any() and not (hl == i)[:, -1].any()]
    fr = [k for k, r in RAD.items() for _ in r[1:]] + ["T", "S"]; part = np.array(fr)[near]; legs = {}
    for name, q in (("left", "A"), ("right", "B")):
        z = m & (part == q) & (yy > P[q][1][1] - 200); legs[name] = contour(ni.zoom(ni.binary_opening(z, iterations=2).astype(float), S, order=1) > .5, X0, Y0, 1)
    f = lambda v: np.round(v, 1).tolist()
    return n, dict(body=body, tight=tight, holes=holes, **legs, L=f(P["A"]), R=f(P["B"]), hip=f((P["A"][0] + P["B"][0]) / 2), head=f(P["H"][0]), ball=f(P["O"]))
if __name__ == "__main__":
    pick = [int(x) for x in sys.argv[2:]] or list(range(KEYS[0], KEYS[-1] + 1))
    with ProcessPoolExecutor(4) as ex: res = dict(ex.map(one, pick))
    if len(sys.argv) < 3: json.dump(res, open(f"jobs/{SLUG}/remotion/outline.json", "w"), separators=(",", ":"))
    if len(sys.argv) > 1:
        tiles = []
        for n in pick:
            t = IMG(n); d = ImageDraw.Draw(t); o = res[n]
            for p, c in ((o["tight"], "yellow"), (o["body"], "cyan"), *((h, "cyan") for h in o["holes"])): d.line([tuple(q) for q in p + p[:1]], fill=c, width=2)
            t = t.crop((850, 260, 1370, 890)); ImageDraw.Draw(t).text((10, 10), str(n), fill="red", font_size=50, stroke_width=3, stroke_fill="white"); tiles.append(t)
        cols = min(3, len(tiles)); o = Image.new("RGB", (520 * cols, 630 * ((len(tiles) + cols - 1) // cols)))
        for i, t in enumerate(tiles): o.paste(t, (i % cols * 520, i // cols * 630))
        o.save(sys.argv[1] + "/trace.png")
    print(len(res), "khung; ít điểm nhất", min(len(v["body"]) for v in res.values()))
