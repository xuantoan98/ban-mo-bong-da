# Bảng kiểm chứng

Ngày kiểm tra: 23/12/2026. Mã nguồn nằm trong `source-ledger.csv`.

## 1. Dữ kiện có nguồn

| Kịch bản nói | Nguồn |
|---|---|
| 3/4/2018, Turin, tứ kết Champions League, phút 64 | J2, J4 |
| Ronaldo tới sát biên ngang, trả ngược cho Vázquez, Buffon cản phá | J1, J2 |
| Carvajal tạt bổng từ cánh phải, Ronaldo đang chạy ra xa khung thành | J2, J3 |
| Sút bằng chân phải, ngay trên đầu De Sciglio (1,82 m) đang bật nhảy | J2 |
| Buffon chôn chân, khán giả Juventus vỗ tay | J1, J2, J4 |
| Đã thử nhiều lần và hỏng; ảnh tập hôm trước gần như y hệt | J5, J6, J7 |
| Cơ chế hai chân, gối gập, cú quất, góc hai đùi | B1 (5 cầu thủ khác, không phải Ronaldo) |

## 2. Ước tính, nguồn không thống nhất

- **Độ cao chạm bóng:** 2,23 / 2,38 / 2,40 m (J5), 2,77 m (J8), khoảng 1,8 m (J7). Không nguồn nào nêu cách đo. Kịch bản nói "không ai chắc", dùng dải của ESPN.

## 3. Mô hình và giả định của chúng tôi (`model.py`)

- Gối gập 90 độ giúp chân dễ xoay hơn 1,6 lần: tính từ tỉ lệ cơ thể trung bình, coi hông là trục. Góc gối thật chưa biết.
- Bàn chân 15 m/s: **giả định**, không có nguồn. 0,01 s tương ứng 15 cm.
- Trọng tâm lệch dưới 5 cm trong 0,2 s quanh đỉnh: rơi tự do, đúng với mọi cú nhảy.
- "Nhường lượng xoay" là cách nói phổ thông của việc phân bố lại mô-men động lượng. Chân trái là phần đóng góp chính được B1 mô tả, thân và tay cũng tham gia.

## 4. Đối chiếu với footage F1 (23/12/2026)

F1 = file `YTSave...S9QrZDEE9vE...mp4` trong `assets/`, 5,8 giây, 174 khung hình. Số khung tính từ 0.

| Kiểm tra | Kết quả |
|---|---|
| Chân trái lên trước, chân phải còn trụ | Đúng, khung 45-54. Chân trái lên khoảng ngang hông, không "hướng lên trời"; đã sửa lời |
| Cả hai chân rời cỏ | Đúng, thấy rõ ở khung 60-66. Khung dừng cho hook: khoảng 63 |
| Chân trái đi xuống khi chân phải đi lên | Đúng, khung 66-78 |
| Gối phải gập rồi bung | Đúng, gập ở khung 60-69, duỗi dần ở khung 72-76 |
| Chạm bóng | Khoảng khung 76-77 |
| De Sciglio bật nhảy lúc chạm bóng | Đang bật: F2 góc thấp (7,60-7,76 s) cho thấy anh vươn lên rồi rời cỏ ngay sau cú chạm. Lời đọc đổi thành "đang bật lên" |

F1 đã bị tua chậm và có dấu hiệu nội suy khung hình, nên **không dùng để đo thời gian hay tốc độ**.

### Bản đồ footage F2

F2 = file `YTSave...T8vcb08cHnI...mp4`, 17,8 giây, 1920x1080, 25 hình/giây, có tiếng.

| Đoạn | Nội dung | Dùng cho |
|---|---|---|
| 0:00-3,6 s | Góc rộng, Ronaldo lùi ra, sút, tiếp đất | Lời dẫn, trọn cú sút ở hook |
| 3,6-6,6 s | Ăn mừng ở cột cờ góc, khán đài phía sau | Phần kết |
| 6,6-10,0 s | Góc thấp gần khung thành, có logo UEFA; bóng vào lưới | Độ cao, De Sciglio, xem lại |
| 10,0-13,1 s | Góc bên hông, từ xa | Thời điểm bật nhảy |
| 13,2-17,8 s | Quay chậm, cùng góc với F1 nhưng hình tự nhiên hơn | Chân trái, cú quất; dùng thay F1 |

Thiếu: Ronaldo trả ngược, Vázquez sút, Buffon cản phá; cảnh khán giả vỗ tay nhìn rõ. Dùng sơ đồ sân cho đoạn đầu.
F2 cũng tải từ YouTube và có logo UEFA: chưa có giấy phép để đăng.

## 4b. Tự đo từ góc rộng F2, khung 0-58 (`camera.py`, `flight.py`, `geo.py`)

Một máy quay, 11 mốc trên ba khung hình, sai số trung bình khoảng 3 pixel. Kiểm tra chéo: bỏ chấm phạt đền khỏi mốc rồi đoán lại, ra 10,96-11,00 m (luật: 11 m). Bóng trên không cần giả định đường bay nằm trong một mặt phẳng đứng, nên độ cao và tốc độ là **ước tính**.

| Kịch bản nói | Đo được | Độ tin |
|---|---|---|
| Từ nhấc bóng tới qua vạch 2,1 s | khung 0 tới 53,6 ở 25 hình/giây = 2,14 s | Cao, sai một khung |
| Quả tạt dài chừng 18 m, cao khoảng 3,5 m, bay 1,5 s | 15,7-19,5 m; 3,4-3,7 m; 1,50 s | Trung bình; thời gian: cao |
| Ronaldo cách khung thành chưa tới 6 m, lùi gần 4 m trong khoảng 1 s | 5,6 m rồi 9,5 m, khung 0-24 | Khá |
| Rời cỏ khoảng 1,3 s, trên không khoảng 0,6 s tới lúc tay chạm cỏ | khung 31-33 và 47 | Cao |
| Bóng bị chạm ở 2,0-2,3 m, lệch chấm phạt đền chừng 1 m, cách khung thành 11 m | 1,98-2,30 m; (0,9; 11,0) | Trung bình, dưới dải ESPN một chút |
| Barzagli cách khoảng 4 m; De Sciglio vừa rời cỏ lúc chạm bóng | khung 37-38 | Khá; phần bật nhảy thấy rõ trên hình |
| Cú sút chừng 12 m trong 0,63 s, trung bình khoảng 65 km/h | 58-72 km/h theo giả định | Trung bình |
| Quả tạt rơi chậm (7,7 m/s2), cú sút rơi nhanh (14,7 m/s2) | đủ để nói chiều, không đủ để tin chữ số | Thấp: xoáy là **suy luận**, lời đọc nói "nhiều khả năng", "theo phép đo" |
| Bóng vào sát cột xa, cao chừng 1,2 m; Buffon lùi khoảng 3 m | 1,14-1,22 m; từ -3,1 tới 0,3 m | Khá |

Mô hình thêm: Buffon cần khoảng 23 m/s2 (1,65 m trong 0,38 s từ đứng yên); rơi 1,1 m cho 17 km/h; dừng 0,02 s là giả định, 0,14 s đếm từ khung 47 tới 50,5. Phản xạ 0,25 s đo trên thủ môn đại học và nghiệp dư, không phải Buffon.

## 5. Cố ý không dùng

- Thời gian treo 0,92 s và các số tương tự trên trang bán hàng: không nguồn.
- "300 vòng/phút" (Inverse): thử nghiệm truyền hình trên một cầu thủ khác.
