"""Phép tính minh họa cho video. KHÔNG phải số đo của cú sút năm 2011.
Chạy: python3 jobs/wayne-rooney-hai-cai-lech-manchester-city-2011/research/model.py"""
from math import sin, sqrt
g, fps = 9.81, 25
for name, n in (("đổi hướng tới chạm bóng", 40), ("rời cỏ tới chạm bóng", 3), ("chạm bóng tới lưới", 12)):
    print(f"{name}: {n} khung = {n/fps:.2f} s (từ {(n-2)/fps:.2f} tới {(n+2)/fps:.2f})")
t = 40 / fps
print(f"Bay {t} s, hai đầu ngang nhau, không cản: lên thêm {g*t*t/8:.1f} m; bay gấp đôi thì cao gấp {2**2}")
print(f"Tờ tiền dài 15,2 cm rơi hết trong {sqrt(2*0.152/g):.3f} s")
print(f"Hart còn {12/fps-0.25:.2f} s nếu phản xạ 0,25 s")
print(f"Rơi tự do {t} s: {g*t*t/2:.1f} m")
for n in (4, 3, 2): print(f"Bàn chân 1,4 m trong {n} khung: {1.4/(n/fps)*3.6:.0f} km/h")
print(f"Bolt: {100/9.58*3.6:.1f} km/h; 4,3 m từ đứng yên: {sqrt(2*4.3/9.5):.2f} s")
print(f"Bóng 22 cm ở 7 m/s: {0.22/7:.3f} s; mỗi khung {7/fps*100:.0f} cm")
print(f"Cú sút 10,3 m trong 0,46 s: {10.3/0.46*3.6:.0f} km/h; tụt {g*0.46**2/2:.2f} m")
print(f"Lực: {0.43*27/0.01:.0f}-{0.43*27/0.009:.0f} N, bằng {0.43*27/0.01/g:.0f} kg đứng yên")
print(f"Hart: {2*1.54/0.23**2/g:.1f} g")
print(f"Rơi 0,8 m: {sqrt(2*0.8/g):.2f} s, {sqrt(2*g*0.8)*3.6:.0f} km/h")
th, w, s = 0.1745, 0.0, 0.0
while th < 1.5708: w += 1.5*g/1.8*sin(th)*0.0005; th += w*0.0005; s += 0.0005
print(f"Thanh 1,8 m đổ từ 10 độ: {s:.2f} s")
