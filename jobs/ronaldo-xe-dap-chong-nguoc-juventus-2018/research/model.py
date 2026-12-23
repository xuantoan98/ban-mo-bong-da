"""Phép tính minh họa cho video. KHÔNG phải số đo của cú sút năm 2018.
Chạy: python3 jobs/ronaldo-xe-dap-chong-nguoc-juventus-2018/research/model.py
Tỉ lệ cơ thể: bảng nhân trắc Winter / Dempster (trung bình người trưởng thành)."""
from math import cos, radians, sqrt
g = 9.81

# 1. Quanh đỉnh cú bật: trọng tâm rơi bao nhiêu sau t giây kể từ đỉnh
for t in (0.05, 0.10):
    print(f"Trong {2*t:.2f} s quanh đỉnh, trọng tâm chỉ lệch tối đa {50*g*t*t:.1f} cm")

# 2. Co gối làm chân dễ xoay quanh hông hơn bao nhiêu
def leg_inertia(flex_deg, H=1.87, M=84.0):  # chiều cao, khối lượng: giả định
    th, sh = 0.245 * H, 0.246 * H
    mt, ms = 0.100 * M, 0.061 * M           # đùi; cẳng chân + bàn chân
    ct, cs = 0.433 * th, 0.606 * sh
    It = mt * (ct**2 + (0.323 * th)**2)
    d2 = th**2 + cs**2 + 2 * th * cs * cos(radians(flex_deg))
    return It + ms * (d2 + (0.416 * sh)**2)
I0 = leg_inertia(0)
for a in (60, 90, 110):
    print(f"Gối co {a} độ: quán tính quay {leg_inertia(a):.2f} so với {I0:.2f} kg.m2, dễ xoay hơn {I0/leg_inertia(a):.2f} lần")

# 3. Sai một phần trăm giây thì bàn chân đi lệch bao nhiêu (tốc độ bàn chân là giả định)
for v in (12, 15, 18):
    print(f"Bàn chân {v} m/s: 0,01 s đi được {v} cm; bán kính bóng khoảng 11 cm")
