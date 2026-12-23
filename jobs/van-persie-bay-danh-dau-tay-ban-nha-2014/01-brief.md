# Video Brief

- **Bàn thắng:** Robin van Persie bay đánh đầu, Tây Ban Nha 1-5 Hà Lan, Salvador, 13/06/2014, phút 44, gỡ 1-1
- **Thời lượng bắt buộc:** ít nhất 10 phút cho toàn tập, bám sát pha bóng, kiểm tra lại sau khi tạo giọng.
- **Câu hỏi trọng tâm:** Cú bay nổi tiếng nhất World Cup 2014 để làm gì, khi quả bóng đã đi rồi?
- **Trả lời ngắn (đã kiểm bằng khung 676: mũi giày còn trên cỏ khi bóng chạm trán):** Lúc trán chạm bóng, mũi chân vẫn còn trên cỏ. Cú bay là cái giá của việc dồn cả người về phía trước để kịp điểm hẹn, không phải thứ tạo ra cú đánh đầu.
- **Điều lần đầu xem hay bỏ lỡ:** Trong bức ảnh "Người Hà Lan bay", bóng đã rời đầu.
- **Biệt danh:** Người Hà Lan bay (báo chí gọi sau bàn này).
- **Vai của màu:** cam = Van Persie, vàng = bóng, xanh nhạt = Casillas (đề xuất)
- **Footage và quyền sử dụng:** bản trước dùng file FIFA TV (video đề cử Puskás 2014) và bị khiếu nại bản quyền. Từ 23/12/2026 dùng `video footage customize.mp4` do người dùng tự chỉnh và cung cấp, vẫn chưa có giấy phép. Dùng nguyên như file được giao, không tự cắt hay che thêm; mép trên còn vệt nhỏ của dòng chữ cũ.
- **Bản mới khớp bản cũ thế nào (đo bằng so khớp hình):** cùng số khung, phóng 1,002 lần, dịch lên 65,9 px, mất 153 px phía trên và 21 px phía dưới, hết ở khung 767. Mọi phép đo cũ giữ nguyên; `PIC` và `fit` trong `remotion/kit.tsx` đặt hình về đúng tọa độ cũ và phóng cho kín khung.
- **Tách khung:** `ffmpeg -i "video footage customize.mp4" -map 0:v -fps_mode passthrough -vf crop=1920:908:0:86 -q:v 2 -start_number 0 public/jobs/<slug>/clip/%04d.jpg` (chỉ bỏ dải đen)
- **Hiệu ứng câu mở đầu:** vệt bay (`Trail` trong `Hook.tsx`): bốn hình thật của anh ở khung 684-696, cắt bằng `make-cutouts.py`, đặt đúng chỗ trên sân. Người dùng chọn từ 6 mẫu ngày 23/12/2026, sau khi bỏ đôi cánh và luồng gió.
- **Bản đồ khung hình:** `public/jobs/<slug>/clip/`, 0000-0767; mốc thời gian vẫn tính theo 29,97 hình/giây của bản gốc

| Khung | Cảnh |
|---|---|
| 0-89 | Cận mặt Van Persie, **trận Brazil - Hà Lan** (cờ Brazil trên áo), không phải trận Tây Ban Nha |
| 90-316 | Góc rộng, tốc độ thật. 164-165 Blind chạm bóng; 240 đầu chạm bóng; 241-243 rời cỏ; khoảng 272-278 bóng qua vạch và chạm lưới |
| 320-485 | Ăn mừng, đập tay với Van Gaal |
| 495-645 | Góc rộng thứ hai, cao hơn, thấy trọn vòng cấm |
| 650-767 | Quay chậm từ góc thấp. 676-677 đầu chạm bóng, mũi chân còn chạm cỏ; 679-681 chân rời cỏ; 694-706 thân nằm ngang; 724-770 Casillas lùi (bản mới không còn lúc bóng chạm lưới ở góc này) |

Tạm tính, sai một khung: đường chuyền bay (240 - 164,5) / 29,97 = 2,5 giây.

## Các lớp dự kiến ban đầu (bản cuối: `script/voiceover.md`)

1. **Đường chuyền** của Blind: xa bao nhiêu, bay bao lâu, rơi nhanh cỡ nào.
2. **Khe hở:** Van Persie chạy giữa Ramos và Alba; Piqué lùi sâu nên không việt vị.
3. **Ba lựa chọn:** chờ bóng rơi, khống chế, hay đánh đầu. Mỗi cách mất bao lâu.
4. **Điểm hẹn:** người và bóng đi hai đường khác nhau, gặp nhau ở đâu.
5. **Bay:** rời cỏ rồi thì đường bay của người đã định sẵn, còn chỉnh được gì?
6. **Cú chạm:** bóng vào và ra nhanh cỡ nào, đổi hướng bao nhiêu độ.
7. **Vòm cung:** phải cao bao nhiêu để qua Casillas mà vẫn rơi dưới xà.
8. **Casillas:** đứng cách vạch bao xa, lùi kịp không.
9. **Cái giá:** rơi xuống bằng gì.

## Đã đo từ footage (kết quả: `research/fact-check.md`)

- Khung hình: Blind chạm bóng, Van Persie rời cỏ, đầu chạm bóng, bóng qua Casillas, bóng qua vạch, người chạm cỏ.
- Vị trí trên sân: Blind, Van Persie, Ramos, Alba, Piqué, Casillas (cần góc rộng thấy vòng cấm).
- Độ cao đầu chạm bóng và đỉnh vòm cung.
