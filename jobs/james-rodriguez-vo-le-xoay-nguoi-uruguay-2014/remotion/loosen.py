"""Nới đường bao James ra ngoài thân PAD px để viền sáng không cắt vào mặt, tay, giày (người dùng yêu cầu 24/12/2026).
Khi bóng ở trước mặt hoặc sát đầu (tới khung 1214) thì gộp bóng vào đường bao, nếu không vòng bóng khoét mất khuôn mặt.
Ghi thêm rim, rimHoles vào outline.json. Chạy sau trace-outline.py và trace-stills.py:
.venv/bin/python jobs/<slug>/remotion/loosen.py [thư mục xem thử]"""
import importlib.util, json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ni
D = Path(__file__).parent; sp = importlib.util.spec_from_file_location("tr", D / "trace-outline.py"); tr = importlib.util.module_from_spec(sp); sp.loader.exec_module(tr)
PAD, W, H = 11, 1756, 1080
out = lambda m, r: ni.distance_transform_edt(~m) <= r
def loosen(n, o):
    im = Image.new("1", (W, H)); d = ImageDraw.Draw(im); d.polygon([tuple(p) for p in o["body"]], fill=1)
    for h in o["holes"]: d.polygon([tuple(p) for p in h], fill=0)
    m = np.asarray(im).copy(); bx, by = o["ball"]
    if bx > 0 and n <= 1214:
        yy, xx = np.mgrid[:H, :W]; r = np.hypot(xx - bx, yy - by); ball = r < 50
        if (out(m, 6) & ball).any():
            u = m | ball; c = ~out(~out(u, 34), 34); m = u | (c & (r < 105))       # lấp khe giữa bóng, mặt và cổ
    m = ni.gaussian_filter(out(m, PAD).astype(float), 3) > .5
    hl, k = ni.label(~m); inner = [i for i in range(1, k + 1) if (hl == i).sum() > 2500 and not any(e.any() for e in ((hl == i)[0], (hl == i)[-1], (hl == i)[:, 0], (hl == i)[:, -1]))]
    return tr.contour(m, 0, 0, 1), [tr.contour(hl == i, 0, 0, 1) for i in inner]
if __name__ == "__main__":
    f = D / "outline.json"; o = json.loads(f.read_text())
    for n, v in o.items(): v["rim"], v["rimHoles"] = loosen(int(n), v)
    f.write_text(json.dumps(o, separators=(",", ":")))
    if len(sys.argv) > 1:
        ks = sorted(o, key=int); S = Image.new("RGB", (300 * 10, 360 * -(-len(ks) // 10)))
        for i, n in enumerate(ks):
            t = Image.open(tr.SRC % int(n)).convert("RGB"); d = ImageDraw.Draw(t)
            for p in (o[n]["rim"], *o[n]["rimHoles"]): d.line([tuple(q) for q in p + p[:1]], fill="cyan", width=5)
            c = max(0, min(W - 800, int(o[n]["hip"][0] - 400))); t = t.crop((c, 100, c + 800, 1060)).resize((300, 360)); ImageDraw.Draw(t).text((4, 4), n, fill="red", font_size=24, stroke_width=2, stroke_fill="white"); S.paste(t, (i % 10 * 300, i // 10 * 360))
        S.save(sys.argv[1] + "/rim.png")
