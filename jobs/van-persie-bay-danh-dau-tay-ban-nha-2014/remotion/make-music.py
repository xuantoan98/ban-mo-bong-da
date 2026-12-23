"""Nhạc nền tự tổng hợp cho cả video, không dùng mẫu của bên thứ ba.
- Nền kể chuyện: mỗi phần một mức dày mỏng riêng, tự hạ khi có lời, tắt ở các khoảng lặng.
- Bùng nổ: dồn từ câu HK02, nổ đúng lúc chân chạm bóng, đánh lần hai khi bóng vào lưới, hãm lại ở "Khoan".
Chạy: .venv/bin/python jobs/<slug>/remotion/make-music.py"""
import functools, json, math, re
import numpy as np, soundfile as sf
from scipy.signal import butter, oaconvolve, sosfilt
S = "van-persie-bay-danh-dau-tay-ban-nha-2014"; SR = 44100; FPS = 30
KICK, GOAL = 90, 118  # khung hình tính từ đầu câu HK03: chân chạm bóng, bóng vào lưới. ĐO LẠI theo footage
SILENT = []         # thêm mã câu cần tắt nhạc sau khi đọc; câu có nhãn "Lặng" tự tắt
DUCK_DB, OPEN_DB = -16.0, -8.5   # mức nhạc so với giọng: khi có lời, và khi nghỉ
L = json.load(open(f"jobs/{S}/script/lines.json")); V = json.load(open(f"jobs/{S}/remotion/voice-timing.json"))
# Mốc phải khớp timeline.ts: cùng khoảng đệm đầu phần, cùng cách làm tròn.
LEADS = [(k, b, float(c)) for k, b, c in re.findall(r"\['(\w+)', '([\w.]+)', ([\d.]+)\]", open(f"jobs/{S}/remotion/timeline.ts").read())]
C, P, base = {}, {}, 0
for key, part, lead in LEADS:
    f = round(lead * FPS)
    for l in L:
        if l["part"].startswith(part):
            a = f; b = a + math.ceil(V.get(l["id"], 0) * FPS); f = b + math.floor(l["pauseAfter"] * FPS + .5); C[l["id"]] = ((base + a) / FPS, (base + b) / FPS, (base + f) / FPS)
    f += 60 if part == "5." else 0
    P[key] = (base / FPS, (base + f) / FPS); base += f
total = base / FPS; n = int(total * SR); T = np.arange(n) / SR; rng = np.random.default_rng(3)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
tt = lambda s: np.arange(int(s * SR)) / SR
flt = lambda x, kind, f: sosfilt(butter(2, f, kind, fs=SR, output="sos"), x)
def put(buf, t0, sig, g=1., pan=0.):
    i = int(t0 * SR); k = max(0, -i); i = max(0, i); s = sig[k:k + max(0, len(buf) - i)] * g
    buf[i:i+len(s), 0] += s * math.cos((pan + 1) * math.pi / 4); buf[i:i+len(s), 1] += s * math.sin((pan + 1) * math.pi / 4)
@functools.lru_cache(maxsize=None)  # cùng một nốt chỉ tính một lần, tiếng không đổi
def tone(m, dur, harm, roll, a=.01, d=None, det=0.):
    x = tt(dur); y = sum(np.sin(2 * np.pi * hz(m) * k * (1 + e) * x + k) / k ** roll for k in range(1, harm + 1) for e in ((-det, det) if det else (0,)))
    return y * np.minimum(1, x / a) * (np.exp(-x / d) if d else np.minimum(1, (dur - x) / min(.8, dur / 2)))
def drum(f0, f1, dur, d): x = tt(dur); return np.sin(2 * np.pi * (f1 * x + (f0 - f1) * .04 * (1 - np.exp(-x / .04)))) * np.exp(-x / d)
def noise(dur, d, lo=None, hi=None):
    x = rng.standard_normal(int(dur * SR)) * np.exp(-tt(dur) / d)
    if lo: x = flt(x, "high", lo)
    return flt(x, "low", hi) if hi else x
def room(buf, sec, wet):
    x = tt(sec); ir = np.stack([flt(rng.standard_normal(len(x)) * np.exp(-x / (sec / 5)), "low", 4200) for _ in range(2)], 1); ir /= np.sqrt((ir ** 2).sum(0))
    ir = ir.astype(np.float32)
    for c in (0, 1): buf[:, c] += wet * oaconvolve(buf[:, c], ir[:, c])[:len(buf)].astype(np.float32)
    return buf

# ── Nền kể chuyện: các lớp chơi suốt, độ dày đổi theo phần ──
MIX = {  #        đệm  trầm  rải  trống  tích tắc
    "Hook": (1.0, .9, .35, .0, .5), "Intro": (.9, .9, .9, .45, .4), "LayerA": (.8, .8, 1.0, .3, .7), "LayerB": (.8, 1.0, .8, .6, .5), "LayerC": (1.0, .7, .9, .0, .7),
    "LayerD": (.8, .8, 1.0, .3, 1.1), "LayerE": (1.1, .7, .5, .0, .5), "LayerF": (.8, .9, 1.1, .35, .8), "LayerG": (.9, 1.0, .8, .6, .6), "LayerH": (1.2, .8, .7, .0, .3), "End": (1.2, 1.0, .9, .6, .3), "Life": (1.2, .8, 1.0, .25, .2)}
beat = 60 / 84; bar = 4 * beat
DARK, WARM = [(38, (62, 65, 69)), (34, (62, 65, 70)), (31, (62, 67, 70)), (33, (61, 64, 69))], [(34, (62, 65, 70)), (41, (60, 65, 69)), (36, (60, 64, 67)), (38, (62, 65, 69))]
# Mỗi lần chỉ giữ một lớp trong bộ nhớ: video 10 phút mà giữ cả năm lớp thì hết RAM.
layer = [None] * 5
def add(i, *a):
    if i == now: put(layer[i], *a)
kick, hat, tick, rim = drum(110, 46, .5, .13), noise(.12, .022, 7000), noise(.05, .008, 3000, 9000), noise(.3, .05, 900, 5000)
def play():
    for k in range(int(total / bar) + 1):
        t0 = k * bar; part = next((p for p, (a, b) in P.items() if a <= t0 + bar / 2 < b), "Life"); r, tri = (WARM if part in ("End", "Life") else DARK)[k // 2 % 4]
        if k % 2 == 0:
            for j, m in enumerate((r + 12, *tri)): add(0, t0, tone(m, 2 * bar + 1.2, 7, 1.5, a=.9, det=.0022), .05, (j - 1.5) * .5)
        for b, g in ((0, 1), (1.5, .6), (2, .8), (3.5, .55)): add(1, t0 + b * beat, tone(r, .9, 4, 1.3, d=.35), .3 * g)
        for e, i in enumerate((0, 1, 2, 1, 3, 2, 1, 2)):
            m = (*tri, tri[0] + 12)[i] + (12 if k % 4 == 3 and e > 3 else 0); add(2, t0 + e * beat / 2, tone(m, 1.4, 5, 1.7, a=.004, d=.28), .14 * (1 if e % 4 == 0 else .7), .5 * math.sin(e * 1.9))
        for b in (0, 2): add(3, t0 + b * beat, kick, .6)
        for b in (1, 3): add(3, t0 + b * beat, rim, .22, .15)
        for e in range(8): add(3, t0 + e * beat / 2, hat, .07 if e % 2 else .04, -.3)
        for e in range(8): add(4, t0 + e * beat / 2, tick, .16 if e % 2 == 0 else .08, .35)
c = np.arange(int(total * 100) + 2) / 100; bed = np.zeros((n, 2), np.float32)
for i in range(5):
    now = i; layer[i] = lay = np.zeros((n, 2), np.float32); play()
    g = np.zeros(len(c))
    for p, (a, b) in P.items(): g[(c >= a) & (c <= b)] = MIX.get(p, MIX["LayerA"])[i]
    g = np.convolve(np.pad(g, 60, mode="edge"), np.ones(121) / 121, "valid"); lay = room(lay, 2.2, .35) if i in (0, 2) else lay; lay *= np.interp(T, c, g).astype(np.float32)[:, None]; bed += lay; layer[i] = lay = None
bed /= np.sqrt((bed ** 2).mean())

# ── Mức theo lời: đo giọng thật, đặt nhạc thấp hơn đúng số dB ──
voice = np.concatenate([sf.read(f"public/jobs/{S}/audio/voice/{i}.wav")[0] for i in C if i in V]); ref = np.sqrt((voice ** 2).mean())
db = lambda x: 10 ** (x / 20)
g = np.full(len(c), db(OPEN_DB))
for i, (a, b, _) in C.items():
    if i in V: g[(c > a - .12) & (c < b + .12)] = db(DUCK_DB)
boom0, tk, tg, cut = C["HK02"][0], C["HK03"][0] + KICK / FPS, C["HK03"][0] + GOAL / FPS, C["HK04"][0]
for a, b in [(boom0 - .1, C["HK05"][0]), *[(C[l["id"]][1], C[l["id"]][2]) for l in L if l["id"] in SILENT or (l["beat"] == "Lặng" and l["narration"] and l["id"][:2] != "HK")]]: g[(c > a) & (c < b)] = 0
y, sm = g[0], []
for v in g: y += (v - y) * (.14 if v < y else .035); sm.append(y)
bed *= (np.interp(T, c, sm) * ref * np.minimum(1, T / .3) * np.minimum(1, (total - T) / 1.8)).astype(np.float32)[:, None]

# ── Bùng nổ ──
big = np.zeros((min(n, int((cut + 3) * SR)), 2), np.float32); step = (tg - tk) / 4   # lưới nhịp để cú chạm bóng và lúc vào lưới đều rơi đúng phách
x = tt(tk - boom0); u = x / x[-1]
put(big, boom0, flt(rng.standard_normal(len(x)), "high", 500) * u ** 3, .16); put(big, boom0, np.sin(2 * np.pi * np.cumsum(110 * 2 ** (2 * u ** 2)) / SR) * u ** 2, .16)
q = [tk - step * k for k in range(1, 13)] + [tk - step * (k + .5) for k in range(4)]
for t0 in q: put(big, t0, drum(170, 70, .4, .1) + .5 * noise(.4, .05, 200, 5000), .5 * max(.1, 1 - (tk - t0) / 3) ** 2, .2 * math.sin(t0 * 9))
def smash(t0, notes, dur, g):
    put(big, t0, drum(150, 34, 1.6, .5), 1.1 * g); put(big, t0, noise(1.8, .5, 3500), .3 * g, .3); put(big, t0, noise(.5, .07, 120, 6000), .6 * g)
    for j, m in enumerate(notes): put(big, t0, np.tanh(1.6 * tone(m, dur, 12, 1.0, a=.008, det=.004)), .17 * g, (j - 2) * .35)
smash(tk, (26, 38, 45, 50, 57, 62, 65), tg - tk, 1.); hold = 4 * step; run = [(22, 34, 46, 53, 58, 62, 70), (29, 41, 48, 53, 60, 65, 69), (24, 36, 48, 55, 60, 64, 72), (26, 38, 45, 50, 57, 65, 74)]
for k in range(math.ceil((cut - tg) / hold)): smash(tg + k * hold, run[k % 4], min(hold, cut - tg - k * hold) + .6, 1.15 if k == 0 else .95)
for k in range(int((cut - tk) / step) + 3):
    t0 = tk + k * step; put(big, t0, drum(130, 52, .5, .13), .75 if k % 2 == 0 else .4); put(big, t0 + step / 2, hat, .35, .4)
    if k % 4 == 2: put(big, t0, noise(.35, .09, 500, 8000), .7)
for k, m in enumerate((74, 77, 81, 86) + (86, 89, 94, 89, 93, 89, 84, 89, 91, 88, 84, 88, 89, 93, 98, 93) * 3):
    if tk + k * step < cut: put(big, tk + k * step, tone(m, .7, 6, 1.1, a=.004, d=.25, det=.003), .2, .25 * (-1) ** k)
big = room(big, 1.6, .2)
# hãm đĩa: từ "Khoan", nhạc chậm dần và tụt cao độ trong 0,55 giây rồi im
i0, m = int(cut * SR), int(.55 * SR); v = np.linspace(1, 0, m); pos = i0 + np.cumsum(v)
stop = np.stack([np.interp(pos, np.arange(len(big)), big[:, ch]) for ch in (0, 1)], 1) * (v ** .7)[:, None]; big[i0:] = 0; big[i0:i0+m] = stop
sec = slice(int(tk * SR), i0); big *= ref * db(1.0) / np.sqrt((big[sec] ** 2).mean()); big = np.tanh(big / .55) * .55
bed[:len(big)] += big; out = bed; print("đỉnh", round(abs(out).max(), 2)); sf.write(f"public/jobs/{S}/audio/music.wav", np.clip(out, -.98, .98), SR)
print(round(total, 1), "giây; bùng nổ từ", round(boom0, 2), "chạm bóng", round(tk, 2), "vào lưới", round(tg, 2), "hãm", round(cut, 2))
