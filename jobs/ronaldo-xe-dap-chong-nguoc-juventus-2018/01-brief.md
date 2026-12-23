# Video Brief

- **Job slug:** ronaldo-xe-dap-chong-nguoc-juventus-2018
- **Câu hỏi trọng tâm:** Không có điểm tựa, sao vẫn tung được cú sút mạnh?
- **Trả lời ngắn:** Mặt đất cho lượng xoay trước khi rời cỏ; trên không, chân trái quật xuống để nhường nó cho chân phải.
- **Thời lượng:** 10 phút 4 giây. Bản 4 phút 30 giây đã duyệt được giữ nguyên lời; phần thêm có mã riêng: NV (nhân vật), QT (quả tạt), TD (tự đo), KH (khe hở), DB (đường bóng), GD (gác đền), CG (cái giá), DH (đồng hồ).
- **Biệt danh dùng trong lời:** Ronaldo = Chú Ong Nhỏ (Abelhinha), Juventus = Bà Đầm Già.
- **Điều lần đầu xem hay bỏ lỡ:** Chân trái.
- **Định hướng:** `docs/dinh-huong.md`
- **Giọng:** Trúc Ly, tốc độ chung 1.25
- **Hình ảnh:** Video thực làm bằng chứng, mô phỏng cho phần camera không thấy. 1920x1080.
- **Đang chờ:** Quyền sử dụng footage. File F1, F2 tải từ YouTube, chưa có giấy phép, chỉ dùng để phân tích và dựng nháp nội bộ.
- **Trạng thái:** Giọng văn đã được người dùng duyệt ngày 23/12/2026; cơ chế chân trái đã khớp với footage F1. `storyboard/video.json` vẫn là bản mẫu trống, chưa dùng.

## Dựng hình

- Màu riêng cho video này: vàng = chân trái, xanh nhạt = chân phải, đỏ cam = lực từ mặt đất hoặc điều cần cảnh báo.
- Video hoàn chỉnh: `render/ronaldo-juventus-2018.mp4`. Mỗi phần là một composition trong `remotion/Root.tsx`; `Full` để xem cả video trong Studio.
- Mốc hình lấy từ độ dài giọng đọc (`remotion/timeline.ts`), `make-music.py` đọc cùng khoảng đệm.
- Dựng lại: `script/build-script.py` → `audio/make-voice.mjs` → `remotion/make-music.py` → `.claude/skills/goal-anatomy/scripts/assemble.sh`. Xem `references/production.md` của skill.
- Nhạc: `DUCK_DB`, `OPEN_DB` và bảng `MIX` trong `make-music.py` chỉnh độ to và độ dày từng phần.
- Từ nước ngoài được bọc `<en>...</en>` trong `script/build-script.py` (trường `speech` của `lines.json`, bản có thẻ ở `voiceover.txt`). Buffon, Carvajal, De Sciglio được viết lại theo âm gần đúng trong bảng `SAY` của `make-voice.mjs`; chữ trên hình giữ đúng gốc.
- Dữ liệu đo từ F2: `outline.json` (dáng người, `trace-outline.py`), `ball.json` (bóng và độ trôi máy quay, `track-ball.py`), `desciglio.json` (dáng De Sciglio ở khung 357). Thay footage khác thì phải đo lại cả ba.
- Số đo sân: `research/camera.py` (vị trí máy quay), `flight.py` (máy quay lia, bóng trên hình), `geo.py` (ghi `remotion/geo.json`). Vẽ bằng `remotion/geo.ts`, `measure.tsx`; cảnh ở `LayerNew.tsx`, `LayerNew2.tsx`.
- Khung hình F2 nằm ở `public/jobs/<slug>/f2/%04d.jpg`, bắt đầu từ 0000. Footage và khung hình bị loại khỏi git qua `.gitignore`.
- Footage chưa có giấy phép: dòng "BẢN NHÁP NỘI BỘ" bật tắt bằng `DRAFT` trong `remotion/kit.tsx`. Ngày 23/12/2026 người dùng yêu cầu tắt để đăng công khai, đã biết footage chưa có giấy phép.
