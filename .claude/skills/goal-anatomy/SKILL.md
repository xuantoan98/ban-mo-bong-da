---
name: goal-anatomy
description: Dựng video YouTube 16:9 thuộc loạt "Giải phẫu bàn thắng", tức giải một bí ẩn trong một bàn thắng bằng toán học và vật lý, dùng video thực có chú thích. Dùng khi người dùng muốn phân tích, giải mã, giải phẫu một bàn thắng, cú sút, pha bóng, hoặc sửa video thuộc loạt này.
argument-hint: "<bàn thắng> [đường dẫn footage]"
---

# Giải phẫu bàn thắng

Một video giải **một bí ẩn** trong **một bàn thắng**. Người xem đến vì cảm xúc, ở lại vì tò mò, và ra về với đôi mắt khác: tua lại bàn thắng, họ thấy điều lần đầu đã bỏ lỡ.

Mỗi video là một job trong `jobs/<slug>/`, dựng bằng composition Remotion riêng. Mọi lệnh chạy từ gốc dự án.

## Đọc trước

1. `docs/dinh-huong.md`: nguyên tắc gốc về format, nhịp, chú thích, trung thực.
2. `references/writing.md`: giọng văn và hook đã được duyệt. Đọc **trước khi viết câu đầu tiên**.
3. `references/production.md`: hình, nhạc, giọng đọc, lệnh dựng. Đọc trước khi dựng.
4. Mẫu chuẩn: `jobs/ronaldo-xe-dap-chong-nguoc-juventus-2018/script/voiceover.md`. Học giọng, không chép nội dung hay bố cục.

## Điều đã chốt với người dùng

- **Mỗi video dài ít nhất 10 phút (600 giây)**, tính theo video hoàn chỉnh, nhưng mọi lớp phân tích phải bám sát pha bóng, không lan man. Thiếu thời lượng thì đo thêm từ footage, xem mục "Đo sân từ footage" trong `references/writing.md`. Kiểm tra khi viết, sau khi có giọng thật và trước khi giao bản cuối. Bản mẫu ngắn hơn chỉ dùng để tham khảo giọng kể và kỹ thuật.

- **Video thực là nhân vật chính.** Mô phỏng chỉ cho thứ camera không thấy. Người dùng đã bỏ hướng dựng lại cả bàn thắng bằng 2D.
- **Năm phần:** hook → lời dẫn → giải phẫu → kết → liên hệ đời thường.
- **Bàn đi bóng, solo (yêu cầu 24/12/2026):** toán và vật lý phải có mặt xuyên suốt như ở video sút phạt, không chỉ ở cú sút. Mỗi chạm bóng, mỗi bước chạy, mỗi lần đổi hướng và khoảng cách với người kèm là một phép đo hoặc một mô hình: bóng rơi và nảy, xung lực khi đỡ bóng, vận tốc tương đối, thời gian phản ứng, góc sút, tầm với thủ môn. Lớp giải phẫu nào không có số đo hoặc cơ chế vật lý thì viết lại.
- **Hook phải twist mạnh**, mở bằng cảm xúc chứ không mở bằng câu tả cảnh chậm rãi.
- **Bàn thắng được chiếu trọn**, gồm cả bóng nằm trong lưới và ăn mừng, rồi mới tua lại phân tích.
- **Có nhạc nền suốt lời kể**, và nhạc bùng nổ ở đoạn chiếu trọn bàn thắng.
- **Phong cách chú thích (yêu cầu 24/12/2026):** viền nhân vật chính phải nổi bật và ôm trọn toàn thân, đủ mặt và tứ chi, trên từng khung hình; cách người một khe nhỏ là tốt, tuyệt đối không cắt vào mặt; chú thích có hiệu ứng focus kiểu công nghệ, kèm đẩy máy nhẹ. Cách làm: `references/production.md`, mục "Viền và chú thích".
- **Ba mẫu hook để chọn:** với mỗi video, dựng ba mẫu hiệu ứng câu mở đầu (khoảng 6 giây, có giọng và nhạc) vào `render/mau/`, đợi người dùng chọn rồi mới dựng hook thật (yêu cầu 24/12/2026). Mẫu: `remotion/Samples.tsx` của job James và Kroos.
- **Nhạc hùng tráng kiểu "Victory"** (yêu cầu 24/12/2026). Bài gốc có bản quyền: chỉ dùng khi người dùng đưa file có giấy phép, còn lại dùng nhạc tự soạn cùng tinh thần, không chép giai điệu.
- **Giọng Trúc Ly, tốc độ 1.25.** Từ nước ngoài bọc `<en>...</en>`.
- **Tên kênh: Giải Phẫu Bàn Thắng** (chốt 23/12/2026). Đọc tên ở câu mời cuối hook; các chỗ khác người kể xưng "chúng tôi" hoặc "tôi".

Người dùng đổi ý về mục nào thì sửa ngay ở skill này, để lần sau không lặp lại điều cũ.

## Quy trình

Làm một mạch. Chỉ dừng để hỏi khi thiếu bàn thắng hoặc thiếu footage.

1. **Tạo job ngay khi biết bàn thắng**, kèm thư mục `assets/` (script tự tạo):
   ```bash
   node .claude/skills/goal-anatomy/scripts/scaffold.mjs "<cầu thủ, bàn thắng, đối thủ, năm>"
   ```
   Báo đường dẫn `jobs/<slug>/assets/` và các góc quay cần có, rồi **đợi người dùng đặt footage vào đó** (yêu cầu 24/12/2026). Không tự lấy video ở Downloads hay nơi khác.
2. **Xét footage.** Footage do người dùng đặt vào `assets/` của job. Cần ít nhất: một góc toàn cảnh trọn pha bóng, một góc quay chậm thấy rõ chi tiết quyết định, và cảnh ăn mừng. Xem từng khung hình rồi ghi bản đồ khung hình (cảnh nào, từ khung nào tới khung nào, khung chạm bóng). Thiếu góc nào thì nói rõ câu chuyện mất gì.
3. **Tìm bí ẩn.** Điền được câu "Vì sao ... mà lại ...?" và câu "Lần đầu xem, ai cũng bỏ lỡ ...". Chưa điền được cả hai thì chưa viết.
4. **Kiểm chứng.** Ghi nguồn vào `research/source-ledger.csv`, bảng kiểm chứng vào `research/fact-check.md`, mô hình tính vào `research/model.py`. Đối chiếu cơ chế với chính footage: hình không khớp thì đổi lời, không ép hình.
5. **Viết lời** trong `script/build-script.py`, nguồn duy nhất của lời dẫn. Gắn nhịp, khoảng nghỉ, hình và bằng chứng cho từng câu. Chạy bài kiểm tra cuối `references/writing.md`.
6. **Tạo giọng, rồi mới dựng hình.** Mọi mốc hình lấy từ độ dài giọng thật.
7. **Mở lại `SKILL.md` và `references/production.md` ngay trước khi dựng cảnh**, kể cả khi đã đọc đầu phiên: người dùng có thể vừa thêm quy tắc. Rồi **dựng cảnh** thay dần bảng nháp trong `remotion/Root.tsx`, rồi nhạc và hiệu ứng.
8. **Ghép và soát** bằng `scripts/assemble.sh`. Trước khi giao, đối chiếu từng mục trong "Điều đã chốt với người dùng" và "Viền và chú thích" với hình thật; cảnh "lên bàn mổ" phải xem dày 5 khung mỗi giây. Xem bảng hình của cả video và soát dày hơn ở cảnh vừa sửa.
9. **Cổng trước khi giao, không được bỏ:** (a) mở lại `SKILL.md` và `references/production.md` ngay lúc đó, vì quy tắc có thể vừa đổi; (b) chạy `.venv/bin/python .claude/skills/goal-anatomy/scripts/soat.py <slug> $D <video.mp4>`, còn dòng `LỖI` thì chưa giao, dòng `XEM` thì mở hình ra xem; (c) lỗi đã biết thì sửa xong mới giao, không giao kèm lời xin lỗi.
10. **Giao video.** Nói rõ thời lượng, điều gì là giả định, điều gì chưa kiểm được. Không nghe được âm thanh thì nói là chưa nghe, và nhờ người dùng nghe đúng những chỗ đáng ngờ.

Khi người dùng chỉ góp ý một đoạn, sửa đúng đoạn đó và render lại phần đó, giữ nguyên phần đã được duyệt.

## Giới hạn không vượt

- **Bản quyền:** không tự tải footage. Footage chưa có giấy phép thì nói rõ điều đó khi giao, **không in dòng "BẢN NHÁP NỘI BỘ" hay chữ nháp nào lên video, cũng không in dòng "Tư liệu trận đấu: ..."** (người dùng nhắc 24/12/2026; ghi chú "ước tính", "mô hình", "minh họa" vẫn giữ); không che hay cắt logo đơn vị giữ bản quyền, không đưa footage vào git, không hứa video sẽ thoát khiếu nại.
- **Sự thật:** không bịa con số. Ước tính, giả định và mô hình phải được nói ra trong lời hoặc ghi trên hình. Nguồn mâu thuẫn thì nói là mâu thuẫn.
- **Tham khảo, không sao chép:** kênh Bàn Mổ Anime là cảm hứng về cách đặt câu hỏi và bóc từng lớp. Không lấy câu chữ, hình ảnh hay nhận diện của họ.
- **VieNeu** là ứng dụng của người dùng: chỉ gọi khi nó đang chạy, không cài, khởi động hay sửa.
- **Không commit, không làm thumbnail** khi chưa được yêu cầu. Khi được yêu cầu làm thumbnail, dùng skill `goal-thumbnail`.
