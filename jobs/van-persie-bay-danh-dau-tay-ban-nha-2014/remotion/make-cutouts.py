"""Cắt Van Persie khỏi các khung thật cho hiệu ứng "Vệt bay" (Trail trong Hook.tsx).
Chạy từ gốc dự án: python jobs/<slug>/remotion/make-cutouts.py [ảnh soát.jpg]
Ra: public/jobs/<slug>/cut/<khung>.png (không vào git) và cutouts.json: độ dời [x, y] (px của clip) để đặt người ở khung đó
vào đúng chỗ trên sân của khung 700. Đầu nằm trước biển quảng cáo nên vẽ tay; phần trên cỏ tách theo màu."""
import json, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as ni, signal

SLUG = "van-persie-bay-danh-dau-tay-ban-nha-2014"
CLIP, OUT = f"public/jobs/{SLUG}/clip/", f"public/jobs/{SLUG}/cut/"
# khung: (hàng mà từ đó trở xuống nền là cỏ, đa giác đầu và vai)
UP = {
    684: (142, [(650, 95), (647, 63), (646, 40), (655, 23), (673, 13), (700, 12), (720, 22), (727, 37), (730, 57), (737, 67), (732, 72), (730, 82), (728, 97), (710, 108), (702, 110), (697, 120), (702, 146), (606, 146), (610, 138), (620, 122), (632, 103)]),
    688: (143, [(692, 90), (680, 80), (675, 60), (677, 37), (685, 23), (705, 17), (730, 20), (748, 28), (758, 47), (772, 65), (767, 72), (767, 83), (767, 100), (750, 110), (738, 115), (742, 147), (651, 147), (657, 138), (665, 120), (683, 107)]),
    692: (148, [(710, 113), (700, 100), (697, 73), (700, 50), (712, 37), (733, 32), (757, 37), (772, 48), (782, 60), (785, 72), (793, 87), (790, 95), (788, 107), (790, 118), (777, 128), (767, 133), (762, 140), (762, 152), (679, 152), (693, 135), (707, 122), (717, 117)]),
    696: (151, [(718, 143), (710, 130), (707, 107), (710, 83), (722, 70), (743, 63), (763, 65), (777, 82), (785, 98), (788, 110), (799, 120), (793, 127), (793, 140), (795, 152), (790, 155), (706, 155), (712, 152), (722, 148)]),
    700: (158, [(680, 175), (675, 173), (672, 153), (675, 133), (688, 122), (710, 117), (730, 120), (745, 132), (752, 148), (757, 162), (680, 162)]),
}
BAND = {684: (596, 703), 688: (645, 746), 692: (670, 764), 696: (700, 788), 700: (674, 762)}  # khoảng cột có người ở dải sát mép biển quảng cáo
SHOE = {684: (251, 480, 325, 600), 688: (236, 390, 335, 500), 692: (216, 325, 330, 442), 696: (188, 283, 310, 393), 700: (117, 288, 248, 366)}  # ô chứa giày
IN = {684: (251, 0, 770, 600), 688: (230, 0, 800, 520), 692: (215, 0, 800, 520), 696: (185, 0, 820, 520), 700: (117, 0, 840, 460)}  # ô chứa cả người
NO = {684: [(322, 545), (520, 539), (800, 530), (800, 640), (322, 640)], 688: [(180, 330), (284, 330), (285, 408), (286, 420), (278, 432), (262, 436), (248, 446), (180, 452)], 692: [(180, 250), (212, 290), (246, 366), (243, 373), (233, 390), (214, 412), (180, 412)], 696: [(100, 200), (165, 262), (193, 356), (189, 376), (188, 391), (208, 389), (222, 384), (262, 396), (262, 450), (100, 450)], 700: [(0, 0), (1, 0), (1, 1)]}  # vùng loại bỏ: vạch vôi, chân cầu thủ Tây Ban Nha

def poly(p, sz):
    m = Image.new("L", (sz[0] * 4, sz[1] * 4))
    ImageDraw.Draw(m).polygon([(x * 4, y * 4) for x, y in p], fill=255)
    return np.asarray(m.resize(sz, Image.BOX), float) / 255

os.makedirs(OUT, exist_ok=True)
ims = {n: Image.open(CLIP + f"{n:04d}.jpg").convert("RGB") for n in UP}
# độ trôi máy quay: so khớp biển quảng cáo bên phải khung 700 với từng khung
T = np.asarray(ims[700].convert("L"), float)[45:150, 930:1240]
T = T - T.mean()
shift = {}
for n, im in ims.items():
    g, one = np.asarray(im.convert("L"), float)[:200], np.ones(T.shape)
    m = signal.fftconvolve(g, one, "valid") / T.size
    v = signal.fftconvolve(g * g, one, "valid") / T.size - m * m
    c = signal.fftconvolve(g, T[::-1, ::-1], "valid") / (T.size * np.sqrt(np.maximum(v, 1)) * T.std())
    y, x = np.unravel_index(c.argmax(), c.shape)
    shift[str(n)] = [930 - int(x), 45 - int(y)]
    print(n, "dời", shift[str(n)], "khớp", round(float(c.max()), 3))
sheet = Image.new("RGB", (1800, 1000), (200, 40, 160))
for i, (n, im) in enumerate(ims.items()):
    a = np.asarray(im.filter(ImageFilter.GaussianBlur(0.8)), float)
    r, g, b = a[..., 0], a[..., 1] + 1, a[..., 2]
    al = np.clip((np.maximum(r / g, b / g * 0.98) - 0.76) / 0.1, 0, 1)
    x0, y0, x1, y1 = SHOE[n]
    m = np.zeros(al.shape); m[y0:y1, x0:x1] = 1
    al = np.maximum(al, np.clip((0.44 - b / g) / 0.08, 0, 1) * m)  # đế giày xanh ô liu gần giống cỏ
    cut, up = UP[n]
    lo, hi = BAND[n]
    al[:cut + 13, :lo] = 0; al[:cut + 13, hi:] = 0
    H, W = al.shape
    x0, y0, x1, y1 = IN[n]
    box = np.zeros((H, W)); box[y0:y1, x0:x1] = 1
    al = al * box * (1 - poly(NO[n], (W, H)))
    w = np.clip((np.arange(H)[:, None] - (cut - 3)) / 6, 0, 1)
    al = poly(up, (W, H)) * (1 - w) + al * w
    lab, k = ni.label(al > 0.5)
    big = lab == 1 + np.argmax(ni.sum(np.ones_like(al), lab, range(1, k + 1)))
    solid = ni.binary_opening(ni.binary_fill_holes(ni.binary_closing(big, iterations=2)), iterations=3)
    near, core = ni.binary_dilation(solid, iterations=2), ni.binary_erosion(solid, iterations=2)
    al = np.where(core, 1, np.where(near, np.maximum(al, ni.gaussian_filter(solid.astype(float), 0.9)), 0))
    al = np.clip((np.clip(ni.gaussian_filter(al, 0.7), 0, 1) - 0.25) / 0.6, 0, 1)
    I = Image.fromarray(np.dstack([np.asarray(im), (al * 255).astype(np.uint8)]), "RGBA")
    I.save(OUT + f"{n}.png")
    c = I.crop((100, 0, 860, 640)).resize((594, 500)); sheet.paste(c, ((i % 3) * 600, (i // 3) * 500), c)
json.dump(shift, open(f"jobs/{SLUG}/remotion/cutouts.json", "w"))
if len(sys.argv) > 1: sheet.save(sys.argv[1], quality=90)
