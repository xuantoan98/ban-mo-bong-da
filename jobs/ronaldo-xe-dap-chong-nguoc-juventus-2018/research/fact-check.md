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

## 5. Cố ý không dùng

- Thời gian treo 0,92 s và các số tương tự trên trang bán hàng: không nguồn.
- "300 vòng/phút" (Inverse): thử nghiệm truyền hình trên một cầu thủ khác.
