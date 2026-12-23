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

# 3. Các phép tính của bản 10 phút (số đo lấy từ geo.py)
print(f"Rơi tự do 10 m: {sqrt(2*10/g):.2f} s")
print(f"Buffon: 1,65 m trong 0,38 s từ đứng yên cần {2*1.65/0.38**2:.0f} m/s2 = {2*1.65/0.38**2/g:.1f} lần trọng lực")
v = sqrt(2 * g * 1.1); print(f"Rơi 1,1 m: {v*3.6:.0f} km/h; dừng 0,14 s thay vì 0,02 s thì lực trung bình nhỏ đi {0.14/0.02:.0f} lần")
print(f"Bóng rơi 4,8 m/s, chờ thêm 0,1 s tụt {4.8*0.1 + 0.5*7.7*0.1**2:.2f} m")
print(f"Cú sút nếu chỉ có trọng lực: cao hơn {0.5*(14.7-g)*0.64**2:.1f} m ở vạch vôi")
