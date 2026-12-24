"""Nhạc cả video, tự soạn và tự tổng hợp bằng epic.py (dây dồn, taiko, kèn đồng, hợp xướng), không dùng mẫu của bên thứ ba.
- Nền kể chuyện: mỗi phần một bản riêng, nửa đầu nhẹ, nửa sau dày hơn; tự hạ khi có lời, tắt ở câu "Lặng".
- Mở đầu "Dấu lặng" (mẫu 3 người dùng chọn): nhạc chạy, tắt lịm trước "nhạc trưởng", bùng nổ ở "ra tay rồi".
- Bùng nổ hai lần: trọn bàn thắng ở hook và đoạn xem lại ở phần kết, nổ đúng lúc chân chạm bóng, đánh lần hai khi bóng vào lưới.
Chạy: .venv/bin/python jobs/<slug>/remotion/make-music.py"""
import json, math, re, sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
import numpy as np, soundfile as sf
sys.path.insert(0, str(Path(__file__).parent)); import epic as ep
S = ep.SLUG; SR = ep.SR; FPS = 30
KICK, GOAL = 38, 68                       # khung tính từ đầu câu HK03, khớp KICKS, GOALS trong Hook.tsx
FRZ = 24                                  # khung dừng hình ở câu mở đầu
VO = json.load(open(f"jobs/{S}/remotion/sample-timing.json")); V1 = 27; V2 = V1 + math.ceil(VO["ten"] * 30) + 17; V3 = V2 + math.ceil(VO["truong"] * 30) + 15; HUSH = V2 - 7   # như Hook.tsx
RP = {k: int(v) for k, v in re.findall(r"(\w+): (\d+)", re.search(r"REPLAY = \{(.*?)\}", open(f"jobs/{S}/remotion/cues.ts").read())[1])}
DUCK, OPEN = -16.5, -9.0                  # dB so với giọng: khi có lời, khi nghỉ
L = json.load(open(f"jobs/{S}/script/lines.json")); V = json.load(open(f"jobs/{S}/remotion/voice-timing.json"))
LEADS = [(k, b, float(c)) for k, b, c in re.findall(r"\['(\w+)', '([\w.]+)', ([\d.]+)\]", open(f"jobs/{S}/remotion/timeline.ts").read())]
C, P, base = {}, {}, 0
for key, part, lead in LEADS:
    f = math.floor(lead * FPS + .5)
    for l in L:
        if l["part"].startswith(part): a = f; b = a + math.ceil(V.get(l["id"], 0) * FPS); f = b + math.floor(l["pauseAfter"] * FPS + .5); C[l["id"]] = ((base + a) / FPS, (base + b) / FPS, (base + f) / FPS)
    f += 60 if part == "5." else 0; P[key] = (base / FPS, (base + f) / FPS); base += f
total = base / FPS; n = int(total * SR)
LV = {"Hook": (0, 1), "Intro": (0, 1), "LayerA": (0, 1), "LayerB": (0, 0), "LayerC": (0, 1), "LayerD": (1, 1), "LayerE": (0, 1), "LayerF": (1, 1), "LayerG": (0, 1), "LayerH": (1, 1), "End": (0, 1), "Life": (0, 0)}
db = lambda x: 10 ** (x / 20)
def bed(a):
    i, (k, (t0, t1)) = a; d = t1 - t0 + 1.2; m = math.ceil(d / ep.BAR) + 1; o = 4 * (i % 2); lo, hi = LV[k]; ep.RISE = []
    y = ep.compose(d, -o * ep.BAR, [(o, o + m // 2, lo), (o + m // 2, o + m, hi)]); return t0, (y / np.sqrt((y ** 2).mean())).astype(np.float32)
def boom(a):
    t0, tk, t1, stop, rise = a; ep.RISE = [(tk - t0, rise)]; d = t1 - t0
    m = math.ceil((t1 - tk) / ep.BAR) + 1; y = ep.compose(d, tk - t0, [(0, m, 3)], [(tk - t0, 1.), (tk - t0 + 2 * ep.B, 1.)], stop and stop - t0)
    r = y[int((tk - t0) * SR):int(((stop or t1 - 1) - t0) * SR)]; return t0, (y / np.sqrt((r ** 2).mean())).astype(np.float32)
def open_hit(d):
    t, v = FRZ / FPS, V3 / FPS; ep.RISE = [(t, .75)]; y = ep.compose(d, v, [(-2, 0, 2), (0, 3, 3)], [(t, .8), (v, 1.2)])
    a, b = int(HUSH / FPS * SR), int(v * SR) - 200; q = np.ones(len(y)); q[a:b] = np.exp(-np.arange(b - a) / (SR * .035)); r = y[int(v * SR):int((v + 1.2) * SR)]; return 0., (y * q[:, None] / np.sqrt((r ** 2).mean())).astype(np.float32)
if __name__ == "__main__":
    voice = np.concatenate([sf.read(f"public/jobs/{S}/audio/voice/{i}.wav")[0] for i in C if i in V]); ref = np.sqrt((voice ** 2).mean())
    goal0, cut = C["HK02"][0], C["HK04"][0]; tk = C["HK03"][0] + KICK / FPS; sid = next(l["id"] for l in L if l["part"].startswith("4.") and not l["narration"]); r0 = C[sid][0] - 5 / FPS; rk = r0 + RP["kick"] / FPS; r1 = C[sid][2] + 1.0
    with ProcessPoolExecutor(3) as ex:
        fb = ex.map(bed, enumerate(P.items())); f1 = ex.submit(boom, (goal0, tk, cut + 1.5, cut, min(2.4, tk - goal0 - .1))); f2 = ex.submit(boom, (r0, rk, r1, None, 3.6)); f3 = ex.submit(open_hit, goal0 + .4)
        beds, b1, b2, b0 = list(fb), f1.result(), f2.result(), f3.result()
    out = np.zeros((n, 2), np.float32); c = np.arange(int(total * 100) + 2) / 100; g = np.full(len(c), db(OPEN))
    def mix(t0, y, k=1.): i = int(t0 * SR); y = y[:n - i]; out[i:i + len(y)] += y * k
    for t0, y in beds: mix(t0, y)
    for i, (a, b, _) in C.items():
        if i in V: g[(c > a - .12) & (c < b + .12)] = db(DUCK)
    # nhường chỗ cho mở đầu, hai đoạn bùng nổ và các câu "Lặng"
    for a, b in [(0, C["HK05"][0]), (r0, r1 - .6), *[(C[l["id"]][1], C[l["id"]][2]) for l in L if l["beat"] == "Lặng" and l["narration"] and l["id"][:2] != "HK"]]: g[(c >= a) & (c < b)] = 0
    y, sm = g[0], []
    for v in g: y += (v - y) * (.14 if v < y else .035); sm.append(y)
    T = np.arange(n) / SR; out *= (np.interp(T, c, sm) * np.minimum(1, (total - T) / 1.8)).astype(np.float32)[:, None]
    t = np.arange(len(b0[1])) / SR; v = V3 / FPS; e = np.interp(t, [0, v - .01, v, C["HK01"][1], C["HK01"][1] + .3, goal0 + .1, goal0 + .4], [.62, .62, .8, .7, .55, .35, 0]); mix(0, b0[1] * e[:, None].astype(np.float32))
    t = np.arange(len(b1[1])) / SR + goal0; mix(goal0, b1[1] * np.interp(t, [goal0, C["HK02"][1], C["HK02"][1] + .25], [.45, .45, 1.1]).astype(np.float32)[:, None])
    t = np.arange(len(b2[1])) / SR + r0; mix(r0, b2[1] * np.interp(t, [r0, rk - .1, rk, C[sid][2] - .5, r1], [.8, .8, 1.1, 1.0, 0]).astype(np.float32)[:, None])
    out *= ref; m = abs(out).max(); print("đỉnh", round(float(m), 2)); out = np.where(abs(out) > .6, np.sign(out) * (.6 + .36 * np.tanh((abs(out) - .6) / .36)), out)
    sf.write(f"public/jobs/{S}/audio/music.wav", out, SR)
    print(round(total, 2), "giây; chạm bóng", round(tk, 2), "hãm", round(cut, 2), "xem lại chạm bóng", round(rk, 2))
