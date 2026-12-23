# Bàn mổ bóng đá

Bộ công cụ và kịch bản để làm loạt video YouTube 16:9 **"Giải phẫu bàn thắng"**: mỗi video giải một bí ẩn trong một bàn thắng bằng toán học và vật lý, trên video thực có chú thích.

Hình được dựng bằng [Remotion](https://www.remotion.dev/) (React), giọng đọc từ VieNeu, nhạc và hiệu ứng tự tổng hợp bằng mã, ghép bằng `ffmpeg`.

> Tên kênh là **Giải Phẫu Bàn Thắng**. "Bàn mổ bóng đá" là tên thư mục dự án.

## Các video

| Job | Câu hỏi | Trạng thái |
|---|---|---|
| [`ronaldo-xe-dap-chong-nguoc-juventus-2018`](jobs/ronaldo-xe-dap-chong-nguoc-juventus-2018/01-brief.md) | Không có điểm tựa, sao vẫn tung được cú sút mạnh? | Video mẫu, bản 10 phút 4 giây (thêm số đo từ footage). Footage chưa có giấy phép |
| [`wayne-rooney-hai-cai-lech-manchester-city-2011`](jobs/wayne-rooney-hai-cai-lech-manchester-city-2011/01-brief.md) | Hai cái lệch, sao cộng lại thành bàn thắng đẹp nhất? | Đã dựng xong, 10 phút 7 giây. Footage chưa có giấy phép |
| [`van-persie-bay-danh-dau-tay-ban-nha-2014`](jobs/van-persie-bay-danh-dau-tay-ban-nha-2014/01-brief.md) | Bóng đã đi rồi, cú bay ấy để làm gì? | Bản nháp 10 phút 14 giây, chờ duyệt. Footage chưa có giấy phép |
| [`cu-sut-phat-roberto-carlos-1997`](jobs/cu-sut-phat-roberto-carlos-1997/README.md) | Thứ gì đã kéo quả bóng quay lại? | Bản thử đầu tiên, dựng hoàn toàn bằng 2D/3D. Hướng này không còn dùng |

Không xóa hay đổi tên job Ronaldo và job Roberto Carlos: job mới chép khung từ job Ronaldo và dùng thành phần vẽ của job Roberto Carlos.

## Cài đặt

Cần Node.js (20.19+, 22.13+ hoặc 24+), Python 3 và `ffmpeg`.

```bash
npm install
python3 -m venv .venv && .venv/bin/pip install -r requirements.txt
```

Khi tạo giọng, dịch vụ VieNeu phải đang chạy ở `http://127.0.0.1:8787`. Đây là ứng dụng riêng, không nằm trong repo này.

### Những thứ không có trong git

Footage (`jobs/*/assets/`), khung hình và âm thanh (`public/jobs/`), file `.wav` của từng câu và video đã render đều bị `.gitignore` loại. Clone về máy mới thì chưa render được ngay: chép các thư mục đó từ máy cũ, hoặc đặt lại footage rồi chạy lại các bước bên dưới.

## Xem trước

```bash
npx remotion studio jobs/ronaldo-xe-dap-chong-nguoc-juventus-2018/remotion/index.ts
```

Chọn `Full` để xem cả video, hoặc từng phần như `Hook`, `Leg`, `End`.

## Làm video mới

Trong Claude Code, gọi skill `/goal-anatomy <bàn thắng> [đường dẫn footage]`. Nếu làm tay, chạy từ gốc dự án:

1. Tạo job. Slug được sinh từ tên bàn thắng.

   ```bash
   node .claude/skills/goal-anatomy/scripts/scaffold.mjs "<cầu thủ, bàn thắng, đối thủ, năm>"
   ```

2. Đặt footage vào `jobs/<slug>/assets/`, điền `01-brief.md`, kiểm chứng dữ kiện trong `research/`.
3. Viết lời trong `script/build-script.py`. Đây là nguồn duy nhất của lời dẫn; `lines.json`, `voiceover.md` và `voiceover.txt` được sinh ra từ nó.
4. Tách khung hình, tạo giọng, hiệu ứng và nhạc:

   ```bash
   mkdir -p public/jobs/<slug>/clip
   ffmpeg -i <footage> -fps_mode passthrough -q:v 2 -start_number 0 public/jobs/<slug>/clip/%04d.jpg
   python3 jobs/<slug>/script/build-script.py
   node jobs/<slug>/audio/make-voice.mjs
   node jobs/<slug>/remotion/make-sfx.mjs
   .venv/bin/python jobs/<slug>/remotion/make-music.py
   ```

5. Dựng cảnh trong `remotion/`. Phần chưa có cảnh thật sẽ hiện bảng chữ đúng thời lượng, nên nghe được nhịp cả video từ sớm. Mốc hình lấy từ độ dài giọng thật, vì vậy tạo giọng trước khi dựng.
6. Render, ghép và kiểm tra:

   ```bash
   bash .claude/skills/goal-anatomy/scripts/assemble.sh <slug> <thư mục tạm> <tên file> all
   ```

   Kết quả nằm ở `jobs/<slug>/render/<tên file>.mp4`. Lần sau thay `all` bằng tên phần vừa sửa, hoặc `none` nếu chỉ đổi tiếng.

Chi tiết từng bước và những chỗ phải chỉnh theo footage: [`production.md`](.claude/skills/goal-anatomy/references/production.md).

## Cấu trúc

| Đường dẫn | Nội dung |
|---|---|
| [`docs/dinh-huong.md`](docs/dinh-huong.md) | Nguyên tắc sáng tạo gốc: format, giọng văn, nhịp, chú thích, trung thực |
| [`.claude/skills/goal-anatomy/`](.claude/skills/goal-anatomy/SKILL.md) | Quy trình, gu viết đã duyệt, script tạo job và ghép video |
| [`.claude/skills/goal-thumbnail/`](.claude/skills/goal-thumbnail/SKILL.md) | Làm thumbnail theo bố cục đã duyệt |
| `jobs/<slug>/research/` | Nguồn, bảng kiểm chứng, mô hình tính |
| `jobs/<slug>/script/` | Lời dẫn |
| `jobs/<slug>/audio/` | Script tạo giọng |
| `jobs/<slug>/remotion/` | Cảnh, dữ liệu đo từ footage, nhạc, hiệu ứng |
| `public/jobs/<slug>/` | Khung hình và âm thanh để render (không có trong git) |
| `brand/` | Avatar, banner kênh và mã vẽ ra chúng |
| `src/fonts.ts`, `public/fonts/` | Font Noto Sans và Sriracha |
| [`CLAUDE.md`](CLAUDE.md) | Quy tắc cho Claude Code |

## Nguyên tắc

- **Sự thật trước hết.** Không bịa con số. Ước tính, giả định và mô hình phải được nói rõ trong lời hoặc trên hình.
- **Video thực là bằng chứng.** Mô phỏng chỉ dùng cho thứ camera không quay được.
- **Bản quyền.** Chỉ dùng footage có quyền sử dụng, không đưa footage vào git, không che logo đơn vị giữ bản quyền. Chưa có quyền thì giữ dòng "BẢN NHÁP NỘI BỘ" và không đăng.

## Giấy phép

Mã nguồn và kịch bản: không cấp phép sử dụng lại (`UNLICENSED`). Font Noto Sans và Sriracha theo SIL Open Font License 1.1, xem `public/fonts/`.
