"""Các phép tính dùng trong lời và hình. Cùng mô hình với remotion/parts.tsx (loft).
Giả định: bóng 0,437 kg, bán kính 0,11 m, hệ số cản 0,22; lực nâng hiệu chỉnh để góc 18,3 độ chạm mép dưới xà.
Tầm với của găng Muslera (mép trên) là giả định, đặt sát dưới đường bóng thật."""
import math
V, RUN, Z0, BASE, GK = 27.2, 22.75, .5, 18.3, 20.4
K = .5 * 1.2 * math.pi * .11 ** 2 / .437
def sim(deg, lift, g=9.81, air=True):
    a = math.radians(deg); x, z, u, w, t, out = 0, Z0, V * math.cos(a), V * math.sin(a), 0, []
    while x < 30 and z > .11 and t < 2.5:
        h = .001; q = math.hypot(u, w)
        if air: u, w = u + K * q * (-.22 * u - lift * w) * h, w + (K * q * (-.22 * w + lift * u) - g) * h
        x += u * h; z += w * h; t += h; out.append((x, z, t))
    return out
at = lambda p, x: next(q for q in p if q[0] >= x)
a, b = -.4, .4
for _ in range(30):
    m = (a + b) / 2
    if at(sim(BASE, m), RUN)[1] > 2.36: b = m
    else: a = m
L = a; P = sim(BASE, L); top = max(P, key=lambda q: q[1])
print('đỉnh %.2f m; tới xà %.2f s; qua chỗ Muslera cao %.2f m' % (top[1], at(P, RUN)[2], at(P, GK)[1]))
print('không trọng lực, qua vạch cao %.1f m' % at(sim(BASE, 0, air=False), RUN)[1])
hi, lo = at(sim(BASE + 1, L), RUN)[1], at(sim(BASE - 1, L), RUN)[1]; print('mỗi độ ở khung thành %.0f cm' % ((hi - lo) * 50))
for d in (-1, -.5, 0, .5, 1): p = sim(BASE + d, L); print('%+.1f độ: chỗ Muslera %.2f m, vạch %.2f m' % (d, at(p, GK)[1], at(p, RUN)[1]))
print('năng lượng bóng %.0f J = nhấc %.1f kg lên 1 m' % (.5 * .437 * V * V, .5 * .437 * V * V / 9.81))
print('rơi tự do 0,4 s: %.0f cm; kim phút 5 s: %.1f độ; 7,32 m ở 23 m: %.0f độ' % (.5 * 981 * .16, 5 * 6 / 60, 2 * math.degrees(math.atan(3.66 / 23))))
