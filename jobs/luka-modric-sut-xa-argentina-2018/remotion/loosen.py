"""Nới đường bao Modrić ra ngoài thân PAD px để viền sáng không cắt vào mặt, tay, giày (người dùng yêu cầu 24/12/2026).
Ghi thêm rim, rimHoles vào outline.json. Chạy sau trace-outline.py:
.venv/bin/python jobs/<slug>/remotion/loosen.py [thư mục xem thử]"""
import importlib.util, json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ni
D = Path(__file__).parent; sp = importlib.util.spec_from_file_location("tr", D / "trace-outline.py"); tr = importlib.util.module_from_spec(sp); sp.loader.exec_module(tr)
PAD, W, H = 11, 1920, 1080
out = lambda m, r: ni.distance_transform_edt(~m) <= r
def loosen(n, o):
    im = Image.new("1", (W, H)); d = ImageDraw.Draw(im); d.polygon([tuple(p) for p in o["body"]], fill=1)
    for h in o["holes"]: d.polygon([tuple(p) for p in h], fill=0)
    m = np.asarray(im).copy()
    m = ni.gaussian_filter(out(m, PAD).astype(float), 3) > .5
    hl, k = ni.label(~m); inner = [i for i in range(1, k + 1) if (hl == i).sum() > 2500 and not any(e.any() for e in ((hl == i)[0], (hl == i)[-1], (hl == i)[:, 0], (hl == i)[:, -1]))]
    return tr.contour(m, 0, 0, 1), [tr.contour(hl == i, 0, 0, 1) for i in inner]
if __name__ == "__main__":
    f = D / "outline.json"; o = json.loads(f.read_text())
    for n, v in o.items(): v["rim"], v["rimHoles"] = loosen(int(n), v); v["rimMore"] = [loosen(int(n), dict(body=b, holes=[]))[0] for b in v.get("more", [])]
    f.write_text(json.dumps(o, separators=(",", ":")))
    if len(sys.argv) > 1:
        ks = sorted(o, key=int); S = Image.new("RGB", (960 * 2, 960 * -(-len(ks) // 2)))
        for i, n in enumerate(ks):
            t = Image.open(tr.SRC % int(n)).convert("RGB").resize((W, H)); d = ImageDraw.Draw(t)
            for p in (o[n]["rim"], *o[n]["rimHoles"], *o[n]["rimMore"]): d.line([tuple(q) for q in p + p[:1]], fill="cyan", width=2)
            c = max(0, min(W - 600, int(o[n]["hip"][0] - 300))); t = t.crop((c, 290, c + 700, 990)).resize((960, 960)); ImageDraw.Draw(t).text((4, 4), n, fill="red", font_size=24, stroke_width=2, stroke_fill="white"); S.paste(t, (i % 2 * 960, i // 2 * 960))
        S.save(sys.argv[1] + "/rim.png")
