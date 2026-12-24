---
name: goal-thumbnail
description: Làm ảnh thumbnail YouTube cho video "Giải Phẫu Bàn Thắng" theo bố cục đã duyệt, gồm chân dung cầu thủ thật, nền tình huống có vẽ chiến thuật, tiêu đề nghiêng, khung vàng và logo kênh. Dùng khi người dùng muốn tạo, làm mới hoặc sửa thumbnail, ảnh bìa, ảnh đại diện của một video trong dự án này.
argument-hint: "<slug của job> [ảnh chân dung]"
---

# Thumbnail Giải Phẫu Bàn Thắng

Một thumbnail nói một điều: **cầu thủ này, bàn thắng này, có một điều vô lý**. Người xem phải nhận ra cầu thủ và đọc được tiêu đề ở cỡ điện thoại.

Mẫu đã duyệt: `jobs/wayne-rooney-hai-cai-lech-manchester-city-2011/thumbnail/`. Xem `thumbnail.jpg` và đọc `thumbnail.tsx` trước khi làm. Mọi lệnh chạy từ gốc dự án.

## Bố cục đã chốt

Nằm sẵn trong `src/Thumbnail.tsx`, mỗi video chỉ thay nội dung:

| Thành phần | Mỗi video chọn |
|---|---|
| Khung vàng chạy tên kênh, logo góc trái | Không đổi. Logo là `brand/avatar.png` (nửa bóng thật, nửa bản vẽ); không dùng `avatar-v2`, `avatar-v3` |
| Tiêu đề nghiêng hai dòng | Dòng trắng nêu điều vô lý, dòng vàng to là cú chốt có `???` |
| Nền bên trái | Khung toàn cảnh thật của chính bàn thắng, có đường bóng và 1–2 nhãn |
| Chân dung bên phải | Ảnh thật, rõ mặt, từ ngực trở lên |
| Người mờ ở mép phải | Đối thủ có vai trong câu chuyện: thủ môn, hậu vệ |
| Ảnh tròn | Khoảnh khắc quyết định, thấy trọn dáng ghi bàn và bóng |

Người dùng đã loại kiểu chỉ cắt từ footage, bản vẽ trừu tượng, X-quang, truyện tranh và chibi. Không quay lại các kiểu đó khi chưa được yêu cầu.

## Quy trình

1. **Lấy ý từ video.** Đọc `01-brief.md` và hook trong `script/voiceover.md`. Tiêu đề phải là đúng câu hỏi của video, và video phải trả lời được. Khoảng 10–13 ký tự mỗi dòng. Nhãn trên nền chỉ ra bằng chứng của tiêu đề, ví dụ "2 CÚ LỆCH" thì có "LỆCH 1", "LỆCH 2".
2. **Có ảnh chân dung.** Theo thứ tự:
   - ảnh người dùng đưa;
   - khung hình cận mặt đủ nét trong footage của job;
   - ảnh giấy phép tự do trên Wikimedia Commons (CC BY, CC BY-SA, CC0, phạm vi công cộng). Xem ảnh trên trang trước, rồi **hỏi người dùng trước khi tải**, nêu tên file, nguồn, dung lượng, tác giả và giấy phép. Chưa được đồng ý thì không tải.

   **Áo trong ảnh phải là áo của đội mà bàn thắng được ghi cho** (yêu cầu của người dùng). Ưu tiên đúng mẫu áo của trận, rồi tới đúng mùa giải; lệch mẫu hay lệch mùa thì nói rõ khi giao. Không dùng AI tạo hay sửa khuôn mặt cầu thủ thật. Không có ảnh nào đủ rõ thì dừng và hỏi, đừng thay bằng ảnh mờ.
3. **Tạo file nháp:**
   ```bash
   node .claude/skills/goal-thumbnail/scripts/new.mjs <slug>
   ```
4. **Tách nền.** Đặt ảnh gốc vào `public/jobs/<slug>/thumb/`. Ảnh đã trong suốt thì bỏ qua bước này. Xuất lưới tọa độ, phóng riêng vùng đầu và vùng vai, đọc các điểm viền rồi ghi vào `jobs/<slug>/thumbnail/vien.json`:
   ```bash
   .venv/bin/python -I .claude/skills/goal-thumbnail/scripts/cutout.py grid <ảnh> <lưới.png> 300 50 800 650
   .venv/bin/python -I .claude/skills/goal-thumbnail/scripts/cutout.py cut <ảnh> jobs/<slug>/thumbnail/vien.json public/jobs/<slug>/thumb/hero.png
   ```
   Kẻ dày điểm quanh mặt (60–80 điểm cho cả người), kẻ lấn vào trong 1–2 pixel để không dính nền cũ.
5. **Điền `thumbnail.tsx`.** Chọn khung nền thấy cả bóng, người ghi bàn và khung thành. `path` và `marks` dùng pixel của khung hình nền. Đường bóng lấy từ dữ liệu đã đo; máy quay lia thì quy về cùng một khung, như job mẫu làm bằng `carry(ballAt(n), n, N)`. Không có dữ liệu thì không vẽ đường bóng tưởng tượng.
6. **Xuất và xem:**
   ```bash
   bash .claude/skills/goal-thumbnail/scripts/render.sh <slug>
   ```
   Mở cả `thumbnail.jpg` và `co-dien-thoai.png`, soát theo danh sách dưới, sửa rồi xuất lại.
7. **Ghi nguồn** vào `jobs/<slug>/thumbnail/nguon-anh.md`: tên file, tác giả, giấy phép, đường dẫn, đã sửa gì, và dòng ghi nguồn để dán vào mô tả video.
8. **Giao** `thumbnail.jpg`, kèm dòng ghi nguồn và mọi điểm lệch với trận đấu (áo, mùa giải).

## Soát trước khi giao

- Ở cỡ điện thoại vẫn đọc được cả hai dòng và nhận ra cầu thủ.
- Chữ không đè lên mặt; chữ dài thì giảm `size1`, `size2`.
- Viền chân dung sạch, không còn mảng nền cũ, không cụt tai hay cằm.
- Ảnh tròn thấy trọn động tác và bóng, không che mặt cầu thủ.
- Nhãn chỉ đúng người, đúng chỗ, và không che cầu thủ đang nói tới.
- Góc dưới bên phải không có thông tin quan trọng: YouTube đặt thời lượng ở đó.
- Tiêu đề không hứa điều video không có, số liệu khớp `research/fact-check.md`.

## Giới hạn

- Giấy phép của ảnh chân dung không bao gồm khung hình trận đấu. Nói rõ khi giao, không hứa tránh được khiếu nại.
- Ảnh trong `jobs/<slug>/thumbnail/` được đưa lên git cùng thông tin job (người dùng yêu cầu 24/12/2026). Ảnh gốc trong `public/jobs/` thì không.
- Học bố cục từ kênh khác thì được, không lấy logo, tên hay ảnh của họ.
- Người dùng đổi ý về bố cục thì sửa `src/Thumbnail.tsx` và skill này.
