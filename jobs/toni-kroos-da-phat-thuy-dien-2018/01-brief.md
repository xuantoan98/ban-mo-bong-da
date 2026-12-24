# Video Brief

- **Bàn thắng:** Toni Kroos đá phạt, Đức - Thụy Điển 2-1, World Cup 2018, sân Fisht (Sochi), 23/06/2018, phút 90+5
- **Thời lượng bắt buộc:** ít nhất 10 phút cho toàn tập, bám sát pha bóng, kiểm tra lại sau khi tạo giọng.
- **Câu hỏi trọng tâm (đề xuất):** Vì sao được đá phạt, bóng đang nằm yên, mà Kroos lại chạm nhẹ cho Reus rồi mới sút?
- **Câu mở hook (người dùng chọn 24/12/2026):** "SIÊU PHẨM CỦA SỐ 8", hiệu ứng mẫu 1, chùm sáng góc sút (`Mau1` trong `remotion/Samples.tsx`).
- **Trả lời ngắn:** Hàng rào canh một quả bóng ở một chỗ; Kroos đổi chỗ quả bóng 1,9 m để góc rộng ra và hàng rào lệch chỗ, rồi sút cong quanh người lao ra.
- **Điều lần đầu xem hay bỏ lỡ:** Cú chạm ngang trước cú sút, đúng thứ khiến anh bị gọi là "Querpass-Toni".
- **Vai của màu:** xanh neon = Kroos, vàng = bóng, đường bay, góc sút; đỏ cam = lực, mục tiêu
- **Footage và quyền sử dụng:** `assets/toni-kroos.mp4`, người dùng thêm 24/12/2026: video FIFA tổng hợp 10 bàn, 1280x720, 30 hình/giây, chỉ khung 0-539 (18 giây) là Kroos. Giấy phép: chưa rõ, giữ dòng "BẢN NHÁP NỘI BỘ". Có dải đen phía trên (xem `safe` trong `remotion/tech.tsx`).
- **Bản đồ khung hình** (`public/jobs/toni-kroos-da-phat-thuy-dien-2018/clip/`, 0000-0544; mốc ước chừng, soát lại khi dựng)

| Khung | Cảnh |
|---|---|
| 0-44 | Cận mặt Kroos trước cú đá |
| 45-178 | Góc rộng, tốc độ thật: Kroos chạm bóng cho Reus, Reus giữ lại, Kroos sút (khoảng 88-89), bóng vào lưới (khoảng 112-117) |
| 179-239 | Kroos chạy ăn mừng tới cột cờ góc |
| 246-309 | **Góc chính để phân tích**, sau lưng Kroos, trọn người. Chân phải chạm bóng giữa 262 và 263; bóng qua vạch khoảng 286-287. Viền đã tách khung 246-263 |
| 315-419 | Quay chậm khoảng 2 lần từ phía khung thành: chạm bóng khoảng 341, Olsen bay người 384-396, bóng trong lưới từ 396 |
| 420-539 | Cận cảnh Kroos ăn mừng, Reus ôm |

## Dữ kiện đã tra (24/12/2026)

- Kroos chạm bóng cho Reus, Reus giữ bóng lại, Kroos sút: FIFA, Irish Times, Sky Sport Đức.
- Kroos nói ban đầu định tạt, rồi hai người đổi ý ngay lúc đó: https://sport.sky.de/fussball/artikel/kroos-verraet-im-video-so-lief-es-mit-reus-vor-dem-freistoss/11415029/34130
- Góc sút hẹp, cú chạm mở góc ra một chút: https://www.irishtimes.com/sport/soccer/international/ice-cool-toni-kroos-saves-the-day-for-germany-1.3542227
- Mốc giờ mâu thuẫn: 94:39 (FIFA, Sky) và 94:42 (FourFourTwo, Opta).
- Chính Kroos chuyền hỏng dẫn tới bàn thua; Đức còn 10 người sau thẻ đỏ của Boateng.
- Không có nguồn cho tốc độ bóng và khoảng cách: đã tự đo từ footage (`research/geo.py`, `shot.py`).
- Reus ban đầu muốn sút thẳng, Kroos không chắc: https://www.sport1.de/fussball/fifa-wm-2018/2018/06/wm-2018-was-toni-kroos-von-marco-reus-vor-dem-freistoss-zugefluestert-bekam (mới đọc tóm tắt, chưa đọc bài).
- Biệt danh "Querpass-Toni" có nguồn: Der Standard, Sport1 (xem `research/source-ledger.csv`), là cú xoay ở phần kết.
