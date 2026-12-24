# Dựng hình, nhạc, giọng đọc

`<slug>` là job mới. `D` là một thư mục tạm, giữ nguyên suốt một video để dùng lại các phần đã render. Python: `PY=.venv/bin/python`.

## Thứ tự lệnh

```bash
mkdir -p public/jobs/<slug>/clip
ffmpeg -i <footage> -fps_mode passthrough -q:v 2 -start_number 0 public/jobs/<slug>/clip/%04d.jpg
python3 jobs/<slug>/script/build-script.py
node jobs/<slug>/audio/make-voice.mjs            # hoặc kèm mã phần: 1. 3a.
node jobs/<slug>/remotion/make-sfx.mjs
$PY jobs/<slug>/remotion/make-music.py
bash .claude/skills/goal-anatomy/scripts/assemble.sh <slug> $D <tên-file> all
```

Sau `make-voice.mjs` là xem được bản nháp trọn vẹn: phần nào chưa có cảnh thật thì hiện bảng chữ đúng thời lượng. Dùng bản này để nghe nhịp trước khi bỏ công dựng hình.

Lần sửa sau chỉ kê phần đổi hình: `... <tên-file> Hook`. Chỉ đổi nhạc thì dùng `none`. Đổi lời ở phần nào thì phải render lại phần đó, rồi chạy lại `make-music.py`.

## File nào làm gì

| File trong job | Vai trò | Phải chỉnh cho bàn thắng mới |
|---|---|---|
| `script/build-script.py` | Nguồn duy nhất của lời, nhịp, nghỉ | Toàn bộ nội dung |
| `audio/make-voice.mjs` | Giọng Trúc Ly, có bộ nhớ đệm theo câu | `SAY`: tên đọc sai |
| `remotion/timeline.ts` | Mốc hình theo giọng thật | `LEADS`: thêm, bớt, đổi tên lớp |
| `remotion/kit.tsx` | Footage, làm tối nền, viền sáng, ảnh bằng chứng | Vai của màu, ghi chú trong `Foot` |
| `remotion/trace-outline.py` | Đường bao cầu thủ | Khoảng khung hình, vùng cắt, các điểm xương đặt tay |
| `remotion/track-ball.py` | Bóng và độ trôi máy quay | Khoảng khung hình, vị trí bóng ban đầu |
| `remotion/make-music.py` | Toàn bộ nhạc | `KICK`, `GOAL`, `MIX`, `SILENT` |

- `outline.json` và `ball.json` do scaffold tạo chỉ là dữ liệu tạm một khung hình. Phải đo lại trước khi dùng `Glow`, `Figure`, `ballAt`.
- Cảnh mẫu để tham khảo cách làm: các file `.tsx` trong job Ronaldo 2018. `T`, `Arrow`, `Plate`, `Tag` lấy từ job `cu-sut-phat-roberto-carlos-1997`. Hai job này phải còn trong dự án.
- **Hiệu ứng riêng ở câu mở đầu:** khi khung hình dừng, cho một hiệu ứng cuốn quanh người (nửa sau khuất sau lưng, nửa trước vắt qua người), hợp với câu thốt lên, mỗi video một kiểu. Mẫu: `Orbit` (hành tinh, Ronaldo) và `Vortex` (lửa cuộn lên bóng, Rooney) trong `Hook.tsx`. Đặt chữ vào chỗ trống, không che người.
- Mã câu: hook là `HK01...`, phần sau là `SC001...`. Thêm bớt câu làm đổi mã các câu phía sau trong nhóm; cảnh nên lấy câu theo thứ tự trong `part('LayerA').cues`, không ghi cứng mã.

## Hình

- **Đoạn chiếu trọn bàn thắng** dài khoảng 8 giây: toàn cảnh tới lúc chạm bóng → góc khác thấy bóng vào lưới → cận khung thành → ăn mừng. Không cắt khi bóng vừa chạm lưới. Góc nào hết footage thì nối góc khác, không kéo giãn khung hình.
- Mỗi lần chứng minh: dừng hình → nền tối và nhạt màu → viền sáng chạy quanh **đường bao thật** → nhãn bật đúng từ đang đọc → trả lại hình.
- Để dành hiệu ứng mạnh nhất cho một khoảnh khắc duy nhất (ở video mẫu là "Đây rồi. Chân trái.").
- Dáng người trong mô phỏng lấy từ đường bao trong footage, cùng góc máy.
- Mỗi màu một vai suốt video. Video mẫu: vàng là chân trái, xanh nhạt là chân phải, đỏ cam là lực và cảnh báo.
- **Không in dòng nguồn footage** ("Tư liệu trận đấu: FIFA" và tương tự) lên video (yêu cầu 24/12/2026); nguồn ghi trong `01-brief.md` và tin nhắn giao. Số ước tính trên footage vẫn ghi chú "đo từ hình, có thể lệch". Trên mô phỏng ghi "minh họa" hoặc "ước tính".
- Lỗi đã gặp, cần soát: nhãn chồng nhau; nhãn che cầu thủ hoặc mũi tên; vật ra ngoài khung khi đẩy máy; bóng ma do trộn hai khung hình; chữ tràn khung.

## Viền và chú thích (từ video James Rodríguez 2014)

Mẫu ở `jobs/james-rodriguez-vo-le-xoay-nguoi-uruguay-2014/remotion/`:

- `trace-outline.py`: đặt khớp xương bằng tay ở các khung chính (khung nào chân tay vung nhanh thì đặt riêng), rồi graph cut tìm mép thật. Xem bảng `trace.png` từng khung; mảnh nền dính vào người thì thêm vào `CUT`.
- `tech.tsx`: `Neon` (viền, quầng sáng chỉ tỏa ra ngoài thân), `Shot` (nền tối, giữ nguyên màu nhân vật), `Lock` (khung ngắm khóa mục tiêu, dây dẫn, bảng tên), `pushIn` (đẩy máy), `safe` (không lộ dải đen của footage).
- `loosen.py`: chạy sau các script vẽ viền, nới đường bao ra ngoài thân 11 px và gộp quả bóng khi nó ở trước mặt. Không để vòng bóng khoét vào đường bao: sẽ mất mặt.
- Câu cuối hook ("lên bàn mổ") luôn thu cảnh thành tấm ảnh nghiêng, có bốn góc ngắm, vạch quét chạy từ trên xuống và tên kênh ở dưới. **Dùng sẵn `<LenBanMo>` trong `src/LenBanMo.tsx`, không vẽ lại**; mẫu cách gọi: cảnh cuối `Hook.tsx` của job Kroos, kèm tiếng `lock` và `scan`. `assemble.sh` dừng nếu thiếu.
- `epic.py`: nhạc hùng tráng tự tổng hợp.

## Giọng

- Trúc Ly, tốc độ chung 1.25, nhân với hệ số nhịp. Tốc độ áp một lần bằng `atempo`, không gửi tham số `speed` cho VieNeu.
- Bọc từ nước ngoài bằng `<en>`; script báo lỗi nếu máy chủ không nhận ra thẻ. Tên Ý, Tây Ban Nha, Bồ Đào Nha hay bị đọc sai theo kiểu Anh: viết lại trong `SAY`, chữ trên hình giữ đúng gốc. Nhờ người dùng nghe kiểm tra tên mới.
- Câu mở đầu phải có điểm nhấn: đọc rời từng mảnh, mỗi mảnh nhiều lượt, rồi ghép với tempo, độ lớn và khoảng nghỉ riêng ("Trời ơi" kéo dài, nghỉ, gọi tên, nghỉ, câu hỏi). Mẫu: `PIECES` trong `jobs/wayne-rooney-hai-cai-lech-manchester-city-2011/audio/make-voice.mjs`. Hình dừng đúng lúc gọi tên.
- VieNeu không chạy (`http://127.0.0.1:8787/api/health`) thì báo người dùng bật, không tự khởi động.

## Nhạc và âm thanh

Nhạc và hiệu ứng tự tổng hợp, không dùng mẫu của bên thứ ba.

- **Nền kể chuyện:** thấp hơn giọng khoảng 16 dB khi có lời, tự nổi lên khi nghỉ. Mỗi phần một sắc thái qua bảng `MIX`; phần kết và liên hệ ấm hơn.
- **Bùng nổ:** dồn từ câu 2 của hook, nổ đúng khung hình chạm bóng, đánh lần hai khi bóng vào lưới, giữ hết đoạn ăn mừng, rồi hãm như đĩa quay chậm ở "Khoan". Đo `KICK` và `GOAL` từ footage, tính từ đầu câu HK03.
- **Im lặng:** câu nhãn "Lặng" tự tắt nhạc sau khi đọc. Thêm mã vào `SILENT` cho câu trả lời lớn nhất.
- Không dùng `loudnorm` cho bản cuối, vì nó san phẳng cú bùng nổ. `assemble.sh` bù một mức cố định về -15 LUFS.

## Soát trước khi giao

- [ ] `scripts/soat.py` không còn dòng `LỖI`; các cảnh ở dòng `XEM` đã mở ra xem.
- [ ] Video và tiếng dài bằng nhau; mức khoảng -15 LUFS, đỉnh dưới -1 dBFS; không có đoạn đen lạ.
- [ ] Đã xem bảng hình cả video, và bảng dày hơn (khoảng 3 hình mỗi giây) ở cảnh vừa sửa.
- [ ] Nhạc nổ đúng khung hình chạm bóng.
- [ ] Trên hình không còn dòng "Tư liệu trận đấu: ...", "BẢN NHÁP NỘI BỘ" hay chữ nháp nào (`DRAFT = false` trong `kit.tsx`), và không có dòng nguồn footage. Footage chưa có quyền thì nói trong tin nhắn giao.
- [ ] `git status` không thấy footage.
