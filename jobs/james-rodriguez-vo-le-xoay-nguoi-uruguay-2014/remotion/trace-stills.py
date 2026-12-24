"""Đường bao James ở ba khung đứng của góc máy khác: 716 (cái liếc), 746 (tấm ngực), 1482 (trước lúc vô lê).
Vẽ tay từng điểm rồi kéo mép về đúng ranh giới màu trong dải 9 px. Ghi thêm vào outline.json; chạy sau trace-outline.py.
Chạy: .venv/bin/python jobs/<slug>/remotion/trace-stills.py [thư mục xem thử]"""
import importlib.util, json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ni
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import breadth_first_order, maximum_flow
D = Path(__file__).parent; sp = importlib.util.spec_from_file_location("tr", D / "trace-outline.py"); tr = importlib.util.module_from_spec(sp); sp.loader.exec_module(tr)
# khung: (lệch x, lệch y, tỉ lệ đọc, các điểm, bóng, đầu, hông)
Q = {
716: (1360, 420, 1.5, [(318,22),(360,30),(383,60),(385,100),(375,135),(395,152),(440,165),(480,195),(520,235),(570,280),(588,312),(570,335),(525,385),(505,440),(500,515),(475,590),(470,640),(487,650),(515,655),(530,590),(540,550),(553,620),(556,690),(560,740),(550,770),(515,772),(480,735),(465,690),(435,688),(425,665),(365,668),(320,672),(280,720),(275,750),(262,850),(270,900),(285,935),(230,985),(178,990),(205,940),(220,900),(205,850),(190,760),(195,740),(205,660),(215,625),(245,575),(280,530),(310,490),(325,470),(312,420),(300,380),(295,350),(285,340),(245,345),(245,385),(230,395),(240,420),(205,410),(175,385),(170,360),(195,345),(215,330),(225,270),(250,215),(285,180),(310,170),(300,165),(280,165),(268,145),(262,125),(272,90),(268,70),(280,45),(300,25)], (-900,-900), (1567,488), (1640,800)),
746: (390, 380, 1.5, [(1095,50),(1130,60),(1155,90),(1158,140),(1150,180),(1148,225),(1185,245),(1220,265),(1248,310),(1245,370),(1220,410),(1195,465),(1195,520),(1200,600),(1222,680),(1255,790),(1264,850),(1268,945),(1240,955),(1262,1045),(1225,1045),(1212,957),(1130,955),(1085,870),(1050,945),(1057,968),(1018,970),(1000,1045),(905,1045),(890,1000),(890,935),(905,870),(940,780),(962,715),(955,690),(960,580),(968,460),(935,500),(905,590),(880,645),(850,655),(820,635),(815,615),(840,600),(870,570),(900,500),(930,440),(945,350),(950,300),(960,250),(955,215),(975,190),(1005,180),(1010,160),(1000,130),(1003,90),(1030,65),(1060,50)], (-900,-900), (1110,460), (1110,900)),
1482: (-490, 120, 1., [(1560,38),(1600,55),(1620,90),(1625,115),(1650,135),(1720,165),(1790,195),(1840,240),(1890,290),(1915,340),(1938,380),(1915,378),(1870,335),(1830,300),(1795,275),(1745,268),(1742,330),(1738,410),(1760,455),(1765,520),(1768,580),(1765,608),(1830,612),(1900,640),(1985,675),(2012,690),(2015,720),(2000,770),(1985,760),(1960,728),(1900,705),(1840,685),(1770,678),(1720,672),(1700,650),(1660,605),(1665,640),(1620,645),(1560,700),(1545,740),(1500,790),(1440,840),(1410,880),(1385,905),(1345,915),(1305,895),(1300,878),(1350,858),(1395,830),(1430,780),(1455,740),(1490,690),(1500,660),(1530,620),(1560,590),(1590,545),(1612,490),(1610,440),(1600,400),(1580,330),(1575,270),(1565,245),(1555,250),(1510,290),(1480,310),(1470,345),(1445,365),(1415,360),(1410,330),(1445,295),(1490,250),(1525,215),(1545,165),(1540,155),(1520,155),(1515,130),(1490,100),(1495,70),(1515,45)], (922,482), (1070,215), (1200,650)),
}
def still(n, B=9):
    x0, y0, k, p, ball, head, hip = Q[n]; p = np.array(p, float) / k + (x0, y0); p[:, 0] = np.minimum(p[:, 0], 1750); p[:, 1] = np.minimum(p[:, 1], 1078)
    X0, Y0 = np.maximum(0, p.min(0) - 40).astype(int); X1, Y1 = np.minimum((1756, 1080), p.max(0) + 40).astype(int); im = Image.open(tr.SRC % n).convert("RGB").crop((X0, Y0, X1, Y1)); a = np.asarray(im).astype(float); h, w = a.shape[:2]
    m = Image.new("1", (w, h)); ImageDraw.Draw(m).polygon([(x - X0, y - Y0) for x, y in p], fill=1); m = np.asarray(m); D = np.where(m, -ni.distance_transform_edt(m), ni.distance_transform_edt(~m))
    u = -D * .12; u[D < -B] = 60; u[D > B] = -60; g = np.stack([ni.gaussian_filter(a[..., c], .8) for c in range(3)], -1); idx = np.arange(h * w).reshape(h, w); I, J, W = [], [], []
    beta = 1 / (2 * np.mean((g[:, 1:] - g[:, :-1]) ** 2 * 3) + 1e-6)
    for dy, dx, q in ((0, 1, 1), (1, 0, 1), (1, 1, .7), (1, -1, .7)):
        A = (slice(0, h - dy), slice(max(0, -dx), w - max(0, dx))); C = (slice(dy, h), slice(max(0, dx), w - max(0, -dx))); I.append(idx[A].ravel()); J.append(idx[C].ravel()); W.append((q * (.25 + 5 * np.exp(-beta * ((g[A] - g[C]) ** 2).sum(-1)))).ravel())
    I, J, W = map(np.concatenate, (I, J, W)); s, t = h * w, h * w + 1; u = u.ravel(); po, ne = np.nonzero(u > 0)[0], np.nonzero(u < 0)[0]
    r = np.concatenate([I, J, np.full(len(po), s), ne]); c = np.concatenate([J, I, po, np.full(len(ne), t)]); v = np.concatenate([W, W, u[po], -u[ne]])
    G = coo_matrix(((v * 100).astype(np.int32), (r, c)), shape=(t + 1, t + 1)).tocsr(); R = G - maximum_flow(G, s, t).flow; R.data[R.data < 0] = 0; R.eliminate_zeros()
    z = np.zeros(h * w + 2, bool); z[breadth_first_order(R, s, return_predecessors=False)] = True; z = ni.gaussian_filter(z[:-2].reshape(h, w).astype(float), 1.5) > .5
    return dict(body=tr.contour(z, X0, Y0, 1), holes=[], left=[], right=[], L=[], R=[], hip=list(hip), head=list(head), ball=list(ball))
if __name__ == "__main__":
    f = D / "outline.json"; o = json.loads(f.read_text())
    for n in Q: o[str(n)] = still(n)
    f.write_text(json.dumps(o, separators=(",", ":")))
    if len(sys.argv) > 1:
        im = [Image.open(tr.SRC % n).convert("RGB") for n in Q]
        for i, n in zip(im, Q): ImageDraw.Draw(i).line([tuple(q) for q in o[str(n)]["body"]], fill="magenta", width=3)
        out = Image.new("RGB", (1900, 1000)); [out.paste(i.crop((int(max(0, min(1756 - 640, o[str(n)]["hip"][0] - 320))), 80, int(max(0, min(1756 - 640, o[str(n)]["hip"][0] - 320))) + 640, 1080)), (j * 633, 0)) for j, (i, n) in enumerate(zip(im, Q))]; out.save(sys.argv[1] + "/stills.png")
