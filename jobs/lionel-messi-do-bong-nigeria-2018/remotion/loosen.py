"""Nới đường bao Messi ra ngoài thân PAD px để viền sáng không cắt vào mặt, tay, giày (người dùng yêu cầu 24/12/2026).
Từ khung 474 tới 486 bóng nằm sát bụng, che thân, nên gộp bóng vào đường bao: không để vòng bóng khoét vào người.
Ghi thêm rim, rimHoles vào outline.json. Chạy sau trace-outline.py:
.venv/bin/python jobs/<slug>/remotion/loosen.py [thư mục xem thử]"""
import importlib.util, json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ni
D = Path(__file__).parent; sp = importlib.util.spec_from_file_location("tr", D / "trace-outline.py"); tr = importlib.util.module_from_spec(sp); sp.loader.exec_module(tr)
PAD, W, H = 4, 1920, 1080
BALL = {n: 80 if n < 600 else 62 for n in (*range(475, 487), *range(632, 638))}  # khung -> bán kính bóng gộp vào thân
out = lambda m, r: ni.distance_transform_edt(~m) <= r
def loosen(n, o):
    im = Image.new("1", (W, H)); d = ImageDraw.Draw(im); d.polygon([tuple(p) for p in o["body"]], fill=1)
    for h in o["holes"]: d.polygon([tuple(p) for p in h], fill=0)
    if n in BALL: x, y = o['ball']; d.ellipse([x - BALL[n], y - BALL[n], x + BALL[n], y + BALL[n]], fill=1)
    m = np.asarray(im).copy()
    m = ni.gaussian_filter(out(m, PAD).astype(float), 3) > .5
    hl, k = ni.label(~m); inner = [i for i in range(1, k + 1) if (hl == i).sum() > 2500 and not any(e.any() for e in ((hl == i)[0], (hl == i)[-1], (hl == i)[:, 0], (hl == i)[:, -1]))]
    return tr.contour(m, 0, 0, 1), [tr.contour(hl == i, 0, 0, 1) for i in inner]
if __name__ == "__main__":
    f = D / "outline.json"; o = json.loads(f.read_text())
    for n, v in o.items(): v["rim"], v["rimHoles"] = loosen(int(n), v)
    f.write_text(json.dumps(o, separators=(",", ":")))
    if len(sys.argv) > 1:
        ks = sorted(o, key=int); S = Image.new("RGB", (480 * 6, 480 * -(-len(ks) // 6)))
        for i, n in enumerate(ks):
            t = Image.open(tr.SRC % int(n)).convert("RGB").resize((W, H)); d = ImageDraw.Draw(t)
            for p in (o[n]["rim"], *o[n]["rimHoles"]): d.line([tuple(q) for q in p + p[:1]], fill="cyan", width=4)
            c = max(0, min(W - 760, int(o[n]["hip"][0] - 380))); t = t.crop((c, 200, c + 760, 960)).resize((480, 480)); ImageDraw.Draw(t).text((4, 4), n, fill="red", font_size=24, stroke_width=2, stroke_fill="white"); S.paste(t, (i % 6 * 480, i // 6 * 480))
        S.save(sys.argv[1] + "/rim.png")
