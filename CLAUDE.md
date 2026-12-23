# Bàn mổ bóng đá

Dự án độc lập làm loạt video YouTube 16:9 **"Giải phẫu bàn thắng"**: giải một bí ẩn trong một bàn thắng bằng toán học và vật lý, trên video thực có chú thích.

- Làm video mới hoặc sửa video: dùng skill `goal-anatomy` (`.claude/skills/goal-anatomy/`).
- Làm thumbnail: dùng skill `goal-thumbnail` (`.claude/skills/goal-thumbnail/`).
- Nguyên tắc sáng tạo gốc: `docs/dinh-huong.md`.
- Trả lời người dùng bằng tiếng Việt.
- "Bàn mổ bóng đá" là tên thư mục do người dùng đặt. Tên kênh là **Giải Phẫu Bàn Thắng**.

## Cấu trúc

| Đường dẫn | Nội dung |
|---|---|
| `jobs/ronaldo-xe-dap-chong-nguoc-juventus-2018/` | Video mẫu đã duyệt; `scaffold.mjs` chép khung từ đây |
| `jobs/cu-sut-phat-roberto-carlos-1997/` | Bản thử đầu tiên; giữ thành phần vẽ dùng chung (`field`, `ui`, `theme`) |
| `public/jobs/<slug>/` | Khung hình, giọng, nhạc, hiệu ứng để render |
| `src/Thumbnail.tsx`, `brand/avatar.png` | Khung thumbnail dùng chung và logo kênh |
| `src/fonts.ts`, `public/fonts/` | Font Noto Sans, Sriracha |

Không xóa hay đổi tên hai job trên: các video khác phụ thuộc vào chúng.

## Cài đặt trên máy mới

```bash
npm install
python3 -m venv .venv && .venv/bin/pip install -r requirements.txt
```

Cần thêm `ffmpeg`, và dịch vụ VieNeu đang chạy ở `http://127.0.0.1:8787` khi tạo giọng. VieNeu là ứng dụng riêng của người dùng: không cài, khởi động hay sửa.

## Quy tắc

- Không tự tải footage, không đưa footage vào git, không che logo đơn vị giữ bản quyền.
- Không bịa con số; ước tính và mô hình phải được nói rõ.
- Không commit, push hay làm thumbnail khi chưa được yêu cầu.
