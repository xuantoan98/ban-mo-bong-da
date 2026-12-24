# Kiểm chứng

| Câu trong lời | Kết luận | Căn cứ |
|---|---|---|
| Đường chuyền 35 m | Đo được 35,0 m, trùng số của FIFA | M1, T1 |
| Bóng rời chân chừng 80 km/h (83), cao gần 4 m (3,7), bay 2,08 s, tới nơi 53 km/h | Mô hình khớp vị trí bóng trên hình | `flight.py` |
| Messi chạy hơn 14 m; muộn 0,5 s thì thiếu hơn 3 m | Đo; phép thử giữ nguyên vệt chạy (3,4 m) | `runners.py`, `model.py` |
| Lúc chuyền: Messi 5,3 m/s, Omeruo 2,6 m/s; Messi ở sau hơn 1 m | Ước tính, hướng phù hợp với việc trọng tài không thổi | `runners.py` |
| Đạt 7 m/s sau 0,64 s và 1,28 s | Đường tốc độ đã làm mượt | `runners.py` |
| Tốc độ tương đối 39 km/h, năng lượng còn chừng một nửa (53%) | Trừ vectơ; tính trong hệ gắn với Messi | `model.py` |
| Chạy ngược: 73 km/h, năng lượng gấp 1,9 lần | Phép thử | `model.py` |
| Xung lượng chừng 4,5 N.s | Bóng 0,43 kg, đổi vận tốc chừng 10,5 m/s | `model.py` |
| 3 cm thì 800 N, 10 cm thì 240 N | **Giả định để so sánh**, đã nói "giả sử" và ghi trên hình; độ lùi thật không đo được | `model.py` |
| Sau cú đùi: bóng 26, Messi 24 km/h, lệch 0,7 m/s | Đo | `runners.py`, `flight.py` |
| Đùi tới chân 0,45 s, trôi hơn 3 m | Đếm khung và đo | V1, M1 |
| Đẩy bóng 13,4 m/s, rẽ 17 độ, 11 m trong 1,34 s, xa nhất chừng 2 m | Đo và mô hình lăn chậm dần | `extra.py` |
| Mạnh hoặc nhẹ hơn 20% | Phép thử, mọi người chạy như cũ | `extra.py` |
| Messi nhanh nhất 30 km/h | Ước tính (8,4 m/s) | `runners.py` |
| Góc khung thành 27 độ, nếu chạy thẳng 38; cột gần 11,5, cột xa 15,5 | Tính từ vị trí đo | `geo.py`, `model.py` |
| Giày Omeruo tới muộn chưa đầy 0,1 s (0,09) | Đếm khung ở góc quay chậm | V1 |
| Sút 95 km/h, qua thủ môn sau 0,29 s, cách hơn 1 m, qua vạch ở độ cao 1,5 m | Mô hình khớp | `shot.py` |

**Không có nguồn, không nói trong video:** đùi lùi bao nhiêu, bóng nảy lại cao bao nhiêu nếu chạm cỏ, Messi hay thủ môn nghĩ gì.
