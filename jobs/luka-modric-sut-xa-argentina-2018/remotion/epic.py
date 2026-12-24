"""Nhạc nền hùng tráng tự soạn, tự tổng hợp: dây dồn móc kép, trống taiko, kèn đồng, hợp xướng. Giai điệu gốc, không lấy từ bài nào.
Chạy: .venv/bin/python jobs/<slug>/remotion/epic.py   -> nhạc cho các mẫu hook và bản nghe thử 44 giây"""
import math, os
import numpy as np, soundfile as sf
from scipy.signal import butter, oaconvolve, sosfilt
SLUG = "luka-modric-sut-xa-argentina-2018"; OUT = f"public/jobs/{SLUG}/audio/sample"; SR = 48000; FPS = 30
B = 30 / FPS / 2; BAR = 4 * B     # 120 nhịp/phút: từ lúc chạm bóng tới lúc bóng qua vạch gần đúng một giây, bằng hai phách
rng = np.random.default_rng(5); hz = lambda m: 440 * 2 ** ((m - 69) / 12); tt = lambda s: np.arange(int(s * SR)) / SR
flt = lambda x, k, f: sosfilt(butter(2, f, k, fs=SR, output="sos"), x)
CH = [(38, (50, 57, 62, 65)), (34, (50, 58, 62, 65)), (41, (53, 57, 60, 65)), (36, (52, 55, 60, 67)), (38, (50, 57, 62, 65)), (34, (50, 58, 62, 70)), (31, (50, 55, 62, 70)), (33, (52, 57, 61, 69))]
# Giai điệu: (phách bắt đầu trong 8 ô, độ dài, nốt)
MEL = [(0, 3, 69), (3, 1, 72), (4, 2.5, 74), (6.5, .5, 72), (7, 1, 70), (8, 3, 69), (11, 1, 65), (12, 3, 67), (15, 1, 64), (16, 2, 69), (18, 2, 74), (20, 3, 77), (23, 1, 76), (24, 2, 74), (26, 1, 70), (27, 1, 74), (28, 4, 73)]
cache = {}
def memo(f):
    def g(*a):
        k = (f.__name__, *[round(x, 4) if isinstance(x, float) else x for x in a])
        if k not in cache: cache[k] = f(*a)
        return cache[k]
    return g
def voices(m, dur, amps, n, det, vib):
    x = tt(dur); y = np.zeros(len(x)); r = np.random.default_rng(int(m * 10) + n)
    for v in range(n):
        f = hz(m) * 2 ** (r.normal(0, det) / 1200); ph = 2 * np.pi * f * x + vib * np.sin(2 * np.pi * r.uniform(4.8, 5.9) * x + r.uniform(0, 6)) * np.minimum(1, x / .5)
        for k, a in enumerate(amps(f), 1):
            if a > 1e-3 and k * f < 15000: y += a * np.sin(k * ph + r.uniform(0, 6))
    return y / n
@memo
def spic(m, acc): x = tt(.32); return voices(m, .32, lambda f: [1 / k ** (1.0 if acc else 1.25) for k in range(1, 15)], 4, 7, 0) * np.minimum(1, x / .006) * np.exp(-x / .085)
@memo
def strings(m, dur): x = tt(dur); return voices(m, dur, lambda f: [1 / k ** 1.25 for k in range(1, 13)], 5, 9, .5) * np.minimum(1, x / .25) * np.minimum(1, (dur - x) / .3)
@memo
def choir(m, dur):
    x = tt(dur); form = lambda f: [(1 / k ** .6) * sum(g * np.exp(-((k * f - c) / w) ** 2) for c, w, g in ((640, 220, 1), (1080, 260, .6), (2650, 500, .25))) + .1 / k for k in range(1, 18)]
    return voices(m, dur, form, 7, 14, .9) * np.minimum(1, x / .18) * np.minimum(1, (dur - x) / .35)
@memo
def brass(m, dur):
    x = tt(dur); e = np.minimum(1, x / .05) * (.75 + .25 * np.exp(-x / .25)) * np.minimum(1, (dur - x) / .12); lo = voices(m, dur, lambda f: [1, .7, .45, .25, .1], 3, 5, .35); hi = voices(m, dur, lambda f: [0, .2, .4, .5, .5, .42, .35, .28, .2, .15, .1], 3, 5, .35)
    return np.tanh(1.5 * (lo * e + hi * e ** 2.5))
@memo
def taiko(g): x = tt(1.4); return np.sin(2 * np.pi * ((52 + 8 * g) * x + 3.4 * (1 - np.exp(-x * 24)))) * np.exp(-x / .3) + .5 * flt(rng.standard_normal(len(x)), "low", 1500) * np.exp(-x / .03)
@memo
def boom(): x = tt(3.); return np.sin(2 * np.pi * (33 * x + 5 * (1 - np.exp(-x * 13)))) * np.exp(-x / .75) + .7 * flt(rng.standard_normal(len(x)), "low", 900) * np.exp(-x / .12)
@memo
def crash(d): x = tt(3.2); return flt(rng.standard_normal(len(x)), "high", 4200) * np.exp(-x / d)
@memo
def snare(): x = tt(.25); return flt(rng.standard_normal(len(x)), "high", 1200) * np.exp(-x / .05) + .5 * np.sin(2 * np.pi * 190 * x) * np.exp(-x / .04)
def room(b, sec, wet):
    x = tt(sec); out = b.copy()
    for c in (0, 1): ir = flt(rng.standard_normal(len(x)) * np.exp(-x / (sec / 6)), "low", 5200); ir /= np.sqrt((ir ** 2).sum()); out[:, c] += wet * oaconvolve(b[:, c], ir)[:len(b)]
    return out
def compose(total, t0, sections, hits=(), stop=None):
    """t0: lúc ô nhịp 0 bắt đầu; sections: [(ô đầu, ô cuối, độ dữ dội 0..3)]; stop: hãm đĩa rồi im."""
    n = int(total * SR); dry, wet = np.zeros((n, 2)), np.zeros((n, 2))
    def put(b, t, s, g, pan=0.):
        i = int(t * SR); k = max(0, -i); i = max(0, i); s = s[k:k + max(0, n - i)]; b[i:i + len(s), 0] += s * g * math.cos((pan + 1) * math.pi / 4) * 1.41; b[i:i + len(s), 1] += s * g * math.sin((pan + 1) * math.pi / 4) * 1.41
    for a, b, lv in sections:
        for k in range(a, b):
            t, (root, ch) = t0 + k * BAR, CH[k % 8]
            if t > total: continue
            for i in range(16):                                      # dây dồn: hình nốt nảy quanh hợp âm
                m = ch[(0, 2, 1, 2, 3, 2, 1, 2, 0, 2, 1, 2, 3, 2, 3, 2)[i]] + (12 if lv >= 2 else 0); acc = i % 4 == 0
                put(wet, t + i * B / 4, spic(m, acc), (.5 if acc else .3) * (.5, .8, 1, 1.1)[lv], -.45 + .02 * i)
                if lv >= 2: put(wet, t + i * B / 4, spic(m - 12, acc), (.45 if acc else .25), .4)
            put(wet, t, strings(root, BAR + .3), .3 + .12 * lv, .25)
            if lv >= 1:
                for j, m in enumerate(ch[1:]): put(wet, t, strings(m, BAR + .3), .13 + .05 * lv, (j - 1) * .5)
            for q, g in ((0, 1), (1.5, .55), (2, .8), (3, .5), (3.5, .65)) if lv else ((0, .6), (2, .35)): put(dry, t + q * B, taiko(round(g, 1)), g * (.45, .6, .95, 1.05)[lv], .15 * math.sin(q * 5))
            if lv >= 2:
                put(dry, t, boom(), .7); put(wet, t, crash(.7 if k % 4 == 0 else .35), .26 if k % 4 == 0 else .14, -.2)
                for q in (1, 3): put(wet, t + q * B, snare(), .4)
                for q in range(8, 16) if k % 4 == 3 else (): put(wet, t + q * B / 4, snare(), .12 + .03 * (q - 8))
                for j, m in enumerate((root + 12, root + 19, *ch[1:3])): put(wet, t, brass(m, BAR * .98), .17, (j - 1.5) * .3)
                for j, m in enumerate(ch): put(wet, t, choir(m + 12, BAR + .25), .5, (j - 1.5) * .5)
        if lv >= 2:
            for q, d, m in MEL * 3:
                pass
            for rep in range((b - a) // 8 + 1):
                for q, d, m in MEL:
                    t = t0 + (a + rep * 8) * BAR + q * B
                    if q / 4 + rep * 8 < b - a and t < total:
                        put(wet, t, brass(m, d * B * .97), .46, -.1); put(wet, t, strings(m + 12, d * B + .1), .4, .2)
                        if lv >= 3: put(wet, t, choir(m + 12, d * B + .15), .85, 0)
    for t, g in hits: put(dry, t, boom(), 1.5 * g); put(wet, t, crash(.9), .5 * g); put(dry, t, taiko(1.0), 1.2 * g)
    for t, sec in RISE:
        x = tt(sec); u = x / sec; put(wet, t - sec, flt(rng.standard_normal(len(x)), "high", 700) * u ** 3, .3); put(wet, t - sec, np.sin(2 * np.pi * np.cumsum(110 * 2 ** (1.6 * u ** 2)) / SR) * u ** 2, .16)
        for i in range(12): q = i / 12; put(dry, t - sec * (1 - q), taiko(1.0), .15 + .75 * q ** 2, .3 * (-1) ** i)
    y = dry + room(wet, 2.6, .5)
    if stop:
        i0, m = int(stop * SR), int(.55 * SR); v = np.linspace(1, 0, m); pos = np.minimum(n - 1, i0 + np.cumsum(v)); tail = np.stack([np.interp(pos, np.arange(n), y[:, c]) for c in (0, 1)], 1) * (v ** .7)[:, None]
        y[i0:] = 0; y[i0:i0 + m] = tail[:max(0, n - i0)]
    y = flt(y.T, "high", 28).T; y /= np.percentile(abs(y), 99.7); y = np.tanh(y * 1.15) * .72
    return y * np.minimum(1, tt(total) / .02)[:n, None] * np.minimum(1, (total - np.arange(n) / SR) / min(1.2, total / 5))[:, None]
RISE = []
if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    # Ba mẫu hook, mốc tính như Samples.tsx: dừng hình ở khung 24, "ra tay rồi" ở V3
    import json
    VO = json.load(open(f"jobs/{SLUG}/remotion/sample-timing.json")); V1 = 27; V2 = V1 + math.ceil(VO["ten"] * 30) + 17; V3 = V2 + math.ceil(VO["truong"] * 30) + 15; END = V3 + math.ceil(VO["ra"] * 30) + 60
    t, v, L = 24 / FPS, V3 / FPS, (END + 12) / FPS
    k = (V3 + 9) / FPS; RISE = [(t, .75), (k, 1.2)]; sf.write(f"{OUT}/m1.wav", compose(L, k, [(-2, 0, 1), (0, 3, 3)], [(t, .6), (k, 1.)]), SR)
    RISE = [(t, .75), (v, .8)]; sf.write(f"{OUT}/m2.wav", compose(L, v, [(-2, 0, 1), (0, 3, 3)], [(t, .6), (v, 1.)]), SR)
    RISE = [(t, .75)]; y = compose(L, v, [(-2, 0, 2), (0, 3, 3)], [(t, .8), (v, 1.2)])
    a, b = int((V2 - 7) / FPS * SR), int(v * SR) - 200; q = np.ones(len(y)); q[a:b] = np.exp(-np.arange(b - a) / (SR * .035)); sf.write(f"{OUT}/m3.wav", y * q[:, None], SR)   # im hẳn tới "ra tay rồi"
