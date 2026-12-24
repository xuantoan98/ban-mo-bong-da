"""Đường bao toàn thân Ronaldo ở các khung dừng hình: đặt điểm tay quanh người (1920x1080), rồi graph cut kéo mép về đúng ranh giới màu trong dải 6 px.
292: sau lưng, ngay trước khi chạm bóng. 466: trước mặt, bóng vừa bay lên ngang đỉnh đầu. 543: De Gea, bóng đã qua vạch.
Chạy: .venv/bin/python jobs/<slug>/remotion/trace-outline.py, rồi loosen.py [thư mục xem thử]"""
import json
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ni
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import breadth_first_order, maximum_flow
SLUG = "cristiano-ronaldo-da-phat-tay-ban-nha-2018"
SRC = f"public/jobs/{SLUG}/clip/%04d.jpg"
IMG = lambda n: Image.open(SRC % n).convert("RGB").resize((1920, 1080), Image.LANCZOS)
HAND = {
292: [(845,314),(868,314),(878,321),(884,334),(884,350),(880,366),(876,384),(871,402),(871,420),(873,440),(862,462),(857,475),(847,497),(846,510),(858,533),(863,553),(865,577),(877,590),(890,607),(910,623),(913,638),(927,645),(943,670),(960,697),(973,720),(977,737),(982,767),(990,793),(993,820),(1000,842),(1002,862),(1020,880),(1043,897),(1072,908),(1043,913),(1003,917),(980,913),(963,900),(953,880),(950,863),(937,850),(917,833),(900,810),(890,775),(892,752),(880,743),(860,737),(840,730),(820,730),(800,717),(777,697),(760,677),(740,653),(727,623),(723,593),(720,580),(703,563),(693,550),(680,533),(675,520),(680,503),(692,492),(697,473),(707,450),(717,430),(732,413),(743,398),(763,388),(793,382),(808,374),(822,364),(817,350),(818,332),(828,320)],
466: [(597,446),(602,438),(606,430),(620,425),(640,425),(650,430),(656,440),(657,457),(656,470),(658,484),(667,496),(680,494),(700,502),(715,520),(725,545),(732,575),(742,600),(746,620),(742,640),(730,660),(715,680),(700,700),(695,712),(684,722),(667,747),(658,752),(645,770),(632,792),(627,820),(620,840),(605,865),(595,877),(592,886),(575,900),(570,910),(555,930),(540,952),(520,950),(510,940),(525,925),(540,910),(552,890),(556,870),(560,845),(567,835),(563,820),(564,780),(572,745),(580,715),(579,695),(582,675),(590,660),(601,650),(605,625),(612,600),(612,572),(605,560),(595,570),(570,615),(550,645),(521,670),(520,687),(500,696),(487,687),(484,675),(498,664),(515,645),(525,615),(545,580),(560,550),(580,522),(604,505),(617,503),(613,493),(602,480),(599,460)],
543: [(1030,625),(1050,623),(1070,628),(1077,645),(1077,665),(1074,680),(1085,692),(1100,700),(1125,715),(1143,735),(1155,755),(1160,775),(1155,795),(1160,803),(1176,818),(1188,835),(1193,860),(1191,890),(1188,915),(1184,940),(1186,956),(1196,970),(1204,990),(1208,1010),(1200,1030),(1180,1034),(1160,1024),(1148,1010),(1138,996),(1141,975),(1138,965),(1130,985),(1118,995),(1108,1003),(1125,1013),(1145,1027),(1165,1038),(1183,1046),(1200,1056),(1212,1068),(1206,1078),(1175,1078),(1150,1068),(1125,1058),(1100,1052),(1095,1042),(1093,1078),(1050,1078),(1046,1040),(1041,1010),(1030,995),(1026,975),(1029,960),(1025,950),(1032,930),(1042,915),(1060,905),(1075,890),(1078,870),(1070,855),(1062,845),(1050,855),(1045,870),(1038,890),(1030,905),(1025,925),(1005,933),(988,920),(985,906),(997,889),(1012,884),(1017,865),(1017,840),(1019,815),(1024,795),(1019,770),(1009,750),(1007,730),(1011,712),(1022,700),(1026,685),(1018,668),(1015,650),(1020,635)],
}
RAW = {543}  # De Gea sau lưới: mắt lưới làm nhiễu mép, giữ nguyên đường đặt tay
META = {543: dict(hip=[1110, 850], head=[1048, 655], ball=[1240, 348], r=42), 292: dict(hip=[830, 660], head=[860, 370], ball=[1085, 873], r=42), 466: dict(hip=[640, 690], head=[628, 465], ball=[640, 389], r=42)}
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
def raw(n): im = Image.new("1", (1920, 1080)); ImageDraw.Draw(im).polygon(HAND[n], fill=1); return contour(ni.gaussian_filter(np.asarray(im).astype(float), 3) > .5, 0, 0, 1)
def hand(n, B=6):
    if n in RAW: return raw(n)
    p = np.array(HAND[n], float); X0, Y0 = (p.min(0) - 40).astype(int); X1, Y1 = (p.max(0) + 40).astype(int); a = np.asarray(IMG(n).crop((X0, Y0, X1, Y1))).astype(float); h, w = a.shape[:2]
    m = Image.new("1", (w, h)); ImageDraw.Draw(m).polygon([(x - X0, y - Y0) for x, y in p], fill=1); m = np.asarray(m); D = np.where(m, -ni.distance_transform_edt(m), ni.distance_transform_edt(~m))
    u = -D * .3; u[D < -B] = 60; u[D > B] = -60; g = np.stack([ni.gaussian_filter(a[..., c], .8) for c in range(3)], -1); idx = np.arange(h * w).reshape(h, w); I, J, W = [], [], []
    beta = 1 / (2 * np.mean((g[:, 1:] - g[:, :-1]) ** 2 * 3) + 1e-6)
    for dy, dx, q in ((0, 1, 1), (1, 0, 1), (1, 1, .7), (1, -1, .7)):
        A = (slice(0, h - dy), slice(max(0, -dx), w - max(0, dx))); C = (slice(dy, h), slice(max(0, dx), w - max(0, -dx))); I.append(idx[A].ravel()); J.append(idx[C].ravel()); W.append((q * (.25 + 5 * np.exp(-beta * ((g[A] - g[C]) ** 2).sum(-1)))).ravel())
    I, J, W = map(np.concatenate, (I, J, W)); s, t = h * w, h * w + 1; u = u.ravel(); po, ne = np.nonzero(u > 0)[0], np.nonzero(u < 0)[0]
    r = np.concatenate([I, J, np.full(len(po), s), ne]); c = np.concatenate([J, I, po, np.full(len(ne), t)]); v = np.concatenate([W, W, u[po], -u[ne]])
    G = coo_matrix(((v * 100).astype(np.int32), (r, c)), shape=(t + 1, t + 1)).tocsr(); R = G - maximum_flow(G, s, t).flow; R.data[R.data < 0] = 0; R.eliminate_zeros()
    z = np.zeros(h * w + 2, bool); z[breadth_first_order(R, s, return_predecessors=False)] = True; z = ni.gaussian_filter(z[:-2].reshape(h, w).astype(float), 1.2) > .5
    return contour(z, X0, Y0, 1)
if __name__ == "__main__":
    res = {n: dict(body=hand(n), holes=[], left=[], right=[], L=[], R=[], **META[n]) for n in HAND}
    json.dump(res, open(f"jobs/{SLUG}/remotion/outline.json", "w"), separators=(",", ":")); print({n: len(v["body"]) for n, v in res.items()})
