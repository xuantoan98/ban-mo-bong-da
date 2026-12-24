"""Đường bao toàn thân Messi (đầu, hai tay, thân, hai chân), góc quay chậm phía khung thành.
Khớp xương đặt tay ở khung chính, nội suy ở giữa; mép thật tìm bằng graph cut. L là tay phải của anh (bên trái hình), R tay trái, A chân trái, B chân phải, O bóng.
Chạy: .venv/bin/python jobs/<slug>/remotion/trace-outline.py [thư mục xem thử] [khung ...]"""
import json, sys
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ni
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import breadth_first_order, maximum_flow
SLUG = "lionel-messi-do-bong-nigeria-2018"
SRC = f"public/jobs/{SLUG}/clip/%04d.jpg"
PAD = 9
# Tọa độ trên footage 1280x720 (xử lý ở 1920x1080). H đầu, N cổ, L tay phải của anh (bên trái hình), R tay trái, T áo, S quần,
# A chân phải (chân sút): hông, gối, ống, cổ chân, gót, mũi; B chân trái (chân trụ); O bóng
K = {
464: dict(H=[(733,168),(740,198),(758,190)],N=[(722,225),(730,240)],L=[(600,290),(592,335),(635,360),(672,372)],R=[(757,330),(775,380),(805,420),(825,450)],T=[(590,300),(625,235),(675,220),(700,225),(720,262),(745,235),(765,250),(772,300),(755,335),(750,370),(760,430),(730,480),(690,490),(645,478),(633,420),(632,360),(630,315),(610,315)],S=[(640,478),(690,488),(730,480),(765,435),(800,450),(830,480),(800,505),(800,550),(785,550),(735,525),(738,590),(700,600),(660,540)],A=[(770,480),(825,520),(822,560),(815,620),(805,660),(828,702)],B=[(700,500),(715,570),(725,610),(735,660),(750,700),(760,740)],O=(1149,145)),
468: dict(H=[(768,198),(772,232),(784,220)],N=[(755,262),(762,278)],L=[(614,293),(595,335),(639,357),(682,363)],R=[(789,372),(801,410),(832,466),(864,494)],T=[(604,298),(639,257),(682,240),(714,244),(739,282),(764,279),(792,291),(795,341),(779,379),(773,422),(776,466),(745,500),(701,509),(648,494),(640,447),(642,372),(636,326),(620,319)],S=[(645,491),(701,509),(745,500),(778,466),(820,479),(839,504),(806,522),(798,560),(745,547),(757,585),(756,616),(720,634),(682,585),(651,535)],A=[(770,497),(832,529),(837,572),(820,629),(801,672),(800,706)],B=[(695,516),(726,591),(745,641),(751,672),(764,697),(776,722)],O=(1040,273)),
472: dict(H=[(797,212),(802,250),(822,232)],N=[(762,268),(766,292)],L=[(625,316),(603,350),(625,385),(656,407)],R=[(797,404),(809,435),(850,485),(887,535)],T=[(612,304),(656,266),(706,257),(737,260),(756,307),(781,304),(806,316),(811,360),(797,397),(787,441),(791,479),(756,513),(712,524),(653,510),(651,447),(656,385),(656,341),(634,341)],S=[(653,510),(712,524),(762,510),(791,479),(825,497),(844,529),(803,547),(797,585),(762,576),(774,622),(762,651),(728,657),(687,604),(662,547)],A=[(781,516),(831,551),(825,597),(809,641),(797,691),(794,725)],B=[(700,541),(737,610),(762,660),(772,691),(778,725),(781,741)],O=(944,382)),
476: dict(H=[(810,222),(806,268),(838,234)],N=[(766,275),(775,302)],L=[(634,335),(609,379),(602,429),(598,475)],R=[(812,397),(834,435),(877,476),(924,510)],T=[(621,326),(659,291),(709,266),(746,263),(768,313),(806,305),(824,322),(824,379),(799,401),(806,447),(781,504),(727,530),(665,526),(661,460),(662,360),(643,360)],S=[(665,526),(727,530),(771,510),(815,535),(846,557),(834,579),(787,560),(781,610),(768,640),(768,672),(737,685),(702,629),(674,572)],A=[(790,541),(812,576),(809,629),(799,666),(784,704),(781,729)],B=[(709,547),(734,616),(756,685),(759,710),(762,729),(765,741)],O=(827,494)),
480: dict(H=[(804,222),(798,266),(843,236)],N=[(757,275),(766,297)],L=[(623,360),(601,410),(576,460),(557,516)],R=[(814,379),(855,400),(915,428),(968,440)],T=[(617,341),(651,297),(689,276),(745,257),(764,304),(807,291),(829,304),(831,354),(804,372),(801,422),(764,510),(707,529),(662,519),(659,460),(661,379),(642,382)],S=[(664,522),(707,529),(751,510),(795,529),(823,541),(826,585),(801,582),(770,604),(764,647),(720,688),(689,635),(670,572)],A=[(782,551),(798,614),(789,657),(782,689),(776,720),(773,745)],B=[(701,557),(720,639),(739,701),(745,726),(745,745),(745,751)],O=(801,485)),
486: dict(H=[(762,191),(750,247),(793,204)],N=[(712,250),(725,266)],L=[(594,360),(575,404),(550,460),(528,508)],R=[(819,297),(875,304),(925,313),(975,316)],T=[(587,347),(625,291),(656,257),(700,232),(731,276),(787,235),(825,272),(837,297),(794,316),(784,360),(781,410),(787,466),(700,494),(637,494),(637,422),(637,379),(625,379)],S=[(631,497),(700,494),(787,479),(809,572),(806,604),(775,616),(731,641),(712,610),(700,616),(634,622),(628,547)],A=[(756,547),(762,641),(756,685),(756,710),(756,735),(756,745)],B=[(669,547),(669,641),(687,685),(700,710),(706,735),(706,745)],O=(745,447)),
}
# Cú sút: đọc trên ảnh cắt phóng 1,8 lần, gốc (560, 95)
g = lambda **k: {a: (560 + b[0] / 1.8, 95 + b[1] / 1.8) if a == "O" else [(560 + x / 1.8, 95 + y / 1.8) for x, y in b] for a, b in k.items()}
K |= {
621: g(H=[(405,60),(405,140),(370,105)],N=[(430,165),(425,195)],L=[(290,220),(225,265),(140,300),(70,320)],R=[(600,220),(660,260),(715,320),(745,345)],T=[(262,235),(300,185),(350,135),(375,165),(410,185),(465,110),(560,160),(640,230),(570,250),(540,310),(490,420),(495,515),(315,520),(325,380),(345,250),(300,265)],S=[(320,520),(495,515),(500,580),(460,670),(340,685),(310,605),(325,560)],A=[(400,570),(270,680),(250,740),(130,850),(80,880),(70,920)],B=[(420,600),(410,700),(470,680),(640,660),(690,660),(745,720)],O=(-209,923)),
624: g(H=[(423,75),(420,155),(385,115)],N=[(455,170),(440,205)],L=[(315,230),(260,275),(190,320),(130,345)],R=[(610,250),(665,300),(715,350),(750,365)],T=[(290,245),(330,190),(370,160),(395,195),(435,205),(485,125),(580,180),(660,265),(590,285),(560,300),(515,440),(505,545),(395,550),(318,520),(345,400),(360,270),(325,280)],S=[(320,530),(420,555),(505,545),(500,600),(430,670),(420,700),(340,710),(290,650),(320,600)],A=[(390,600),(270,710),(245,770),(130,870),(85,900),(70,945)],B=[(430,640),(390,725),(440,680),(560,600),(610,590),(690,625)],O=(-130,910)),
627: g(H=[(435,85),(430,165),(395,130)],N=[(470,180),(450,215)],L=[(365,260),(350,320),(310,350),(275,360)],R=[(625,260),(665,320),(665,390),(650,440)],T=[(345,270),(385,200),(410,215),(450,220),(510,140),(590,190),(665,290),(590,300),(560,340),(530,450),(525,570),(430,575),(320,520),(355,400),(375,300)],S=[(325,530),(430,575),(525,570),(500,650),(420,750),(355,750),(315,690),(265,690),(275,640)],A=[(420,600),(310,730),(280,780),(160,900),(110,940),(70,965)],B=[(340,600),(290,690),(330,700),(480,650),(515,625),(570,675)],O=(-60,895)),
630: g(H=[(440,90),(440,185),(395,150)],N=[(490,190),(470,220)],L=[(430,260),(440,300),(450,330),(460,350)],R=[(625,290),(630,380),(570,440),(510,475)],T=[(410,215),(430,230),(470,230),(520,165),(590,200),(645,290),(590,330),(585,420),(570,570),(430,575),(345,520),(390,420),(410,330)],S=[(345,525),(430,575),(570,570),(520,660),(430,730),(400,680),(320,700),(245,660),(290,590)],A=[(470,620),(380,690),(355,750),(325,870),(300,900),(245,950)],B=[(330,600),(255,715),(285,760),(275,830),(290,890),(290,900)],O=(10,880)),
633: g(H=[(455,90),(455,185),(415,150)],N=[(510,180),(490,215)],L=[(470,260),(480,300),(490,330),(500,350)],R=[(605,330),(590,390),(500,440),(415,470)],T=[(450,215),(480,230),(530,150),(595,190),(635,260),(630,400),(640,500),(610,570),(480,525),(400,490),(440,430),(460,350)],S=[(400,495),(480,525),(610,570),(590,620),(490,700),(440,650),(365,705),(285,640),(340,570)],A=[(520,610),(440,690),(450,760),(455,850),(440,900),(440,945)],B=[(400,560),(310,680),(240,740),(160,820),(110,870),(40,895)],O=(83,878)),
636: g(H=[(480,90),(480,180),(440,145)],N=[(535,165),(510,210)],L=[(650,200),(675,260),(700,320),(715,370)],R=[(590,340),(560,410),(470,465),(400,500)],T=[(480,220),(510,230),(550,130),(610,170),(650,230),(655,330),(675,470),(640,535),(520,490),(480,460),(480,350)],S=[(440,500),(500,465),(640,535),(620,640),(570,710),(520,640),(430,680),(330,585),(370,530)],A=[(560,600),(480,690),(520,750),(590,830),(610,860),(610,930)],B=[(430,560),(320,650),(270,710),(180,820),(160,870),(60,830)],O=(131,785)),
639: g(H=[(505,85),(500,180),(460,140)],N=[(560,160),(530,205)],L=[(670,220),(700,270),(740,310),(765,335)],R=[(600,330),(570,410),(490,480),(435,520)],T=[(500,220),(530,210),(575,130),(620,160),(670,230),(680,330),(695,460),(670,510),(560,460),(510,440),(500,330)],S=[(450,545),(510,460),(560,460),(670,510),(640,600),(630,660),(570,645),(490,640),(440,655),(375,570)],A=[(570,600),(520,700),(560,740),(680,820),(710,850),(735,920)],B=[(470,580),(370,640),(340,690),(260,800),(230,840),(130,780)],O=(162,690)),
}
RUNS = [(464, 486), (621, 627), (630, 639)]  # các đoạn có viền
CUT = {}   # mảnh nền dính vào người: khung -> [(x, y, bán kính)] ở 1920x1080, ép là nền
KEEP = {}  # mảnh người bị mất, ép là người
RAD = dict(H=[54,50,40], N=[34,36], L=[26,22,18,17], R=[22,19,16,16], A=[50,42,34,28,24,20], B=[50,42,34,28,24,20])
BALL = 73  # bán kính bóng ở 1920x1080, góc thấp
KEYS = sorted(K)
IMG = lambda n: Image.open(SRC % n).convert("RGB").resize((1920, 1080), Image.LANCZOS)
def even(p, m=72):  # đa giác khác số đỉnh: chia đều theo chu vi để nội suy được
    p = np.array(p, float); q = np.vstack([p, p[:1]]); u = np.r_[0, np.cumsum(np.hypot(*np.diff(q, axis=0).T))]; v = np.linspace(0, u[-1], m, endpoint=False)
    return np.stack([np.interp(v, u, q[:, i]) for i in (0, 1)], 1)
def pose(n):
    a = max(k for k in KEYS if k <= n); b = min(k for k in KEYS if k >= n); t = (n - a) / max(1, b - a)
    g = lambda r, k: even(K[r][k]) if k in 'TS' and a != b else np.array(K[r][k], float)
    return {k: (g(a, k) * (1 - t) + g(b, k) * t) * 1.5 for k in K[a]}
def field(P, xx, yy, big=1.):
    """Khoảng cách có dấu (px) tới từng đoạn của bộ xương phồng; âm là nằm trong."""
    F = []
    for k, rad in RAD.items():
        B = P[k]
        for i in range(len(B) - 1):
            p, q = B[i], B[i + 1]; d = q - p; t = np.clip(((xx - p[0]) * d[0] + (yy - p[1]) * d[1]) / max(1, d @ d), 0, 1)
            F.append(np.hypot(xx - p[0] - t * d[0], yy - p[1] - t * d[1]) - big * (rad[i] + (rad[i + 1] - rad[i]) * t))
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
    F = field(P, xx, yy, .68 if n > 600 else 1.); D = F.min(0); near = F.argmin(0); ball = np.hypot(xx - P["O"][0], yy - P["O"][1]) < BALL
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
    pick = [int(x) for x in sys.argv[2:]] or [n for n in range(KEYS[0], KEYS[-1] + 1) if any(a <= n <= b for a, b in RUNS)]
    with ProcessPoolExecutor(4) as ex: res = dict(ex.map(one, pick))
    if len(sys.argv) < 3: json.dump(res, open(f"jobs/{SLUG}/remotion/outline.json", "w"), separators=(",", ":"))
    if len(sys.argv) > 1:
        tiles = []
        for n in pick:
            t = IMG(n); d = ImageDraw.Draw(t); o = res[n]
            for p, c in ((o["tight"], "yellow"), (o["body"], "cyan"), *((h, "cyan") for h in o["holes"])): d.line([tuple(q) for q in p + p[:1]], fill=c, width=2)
            t = t.crop((800, 150, 1540, 1080)).resize((520, 640)); ImageDraw.Draw(t).text((10, 10), str(n), fill="red", font_size=50, stroke_width=3, stroke_fill="white"); tiles.append(t)
        cols = min(4, len(tiles)); o = Image.new("RGB", (520 * cols, 640 * ((len(tiles) + cols - 1) // cols)))
        for i, t in enumerate(tiles): o.paste(t, (i % cols * 520, i // cols * 640))
        o.save(sys.argv[1] + "/trace.png")
    print(len(res), "khung; ít điểm nhất", min(len(v["body"]) for v in res.values()))
