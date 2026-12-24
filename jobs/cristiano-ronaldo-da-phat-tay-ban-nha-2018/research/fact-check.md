# Kiểm chứng

Tra ngày 24/12/2026. S1-S15 là mã trong `source-ledger.csv`.

| Dữ kiện | Kết luận | Nguồn |
|---|---|---|
| 3-3, Sochi, 15/06/2018, cú đá phạt phút 88, đủ hat-trick | Dùng được | S3, S5 |
| Pique phạm lỗi với Ronaldo | Dùng được, nên xem lại hình nếu có | S2, kết quả tìm kiếm báo chí |
| Khoảng cách | Mâu thuẫn nhẹ: 22 m (mô phỏng), khoảng 20 m (báo). Tự đo: khoảng 23 m tới giữa khung thành | S1, S6, footage |
| Tốc độ 26,8 m/s (khoảng 96 km/h) | Là đầu vào của mô phỏng, không phải số đo chính thức. Phải nói "ước tính". Tự đo ra 97-105 km/h, gần khớp | S1, S2, footage |
| Bay 0,82 giây | Mâu thuẫn. Của mô phỏng. Tự đo bằng hai góc quay ra khoảng 1,0 giây (chạm bóng khung 98,8, qua vạch khung 128,7). Dùng số tự đo, nói là ước tính | S1, footage |
| Xoáy khoảng 5 vòng/giây | Tác giả ước lượng bằng mắt. Phải nói rõ | S2 |
| Lệch ngang | Mô phỏng 3,95 m; tác giả ước từ hình khoảng 3,5 m. Cả hai so với đường thẳng. Tự đo khoảng 4 m so với đường không xoáy ngang | S1, footage |
| Không xoáy thì lệch 0,59 m | Chỉ là mô phỏng | S1 |
| De Gea cách cột trái khoảng 2,75 m, bóng cách cột đó 5,9 m, tầm với 2,2 m | Ước tính của tác giả, tự đo lại | S1, S2 |
| Mô phỏng không tính đường cong lên xuống qua hàng rào | Hạn chế, phải tự làm mô hình | S1 |
| "Lần thử thứ 45", 44 lần trước không vào | Dùng được với phạm vi "các giải đấu lớn", ghi nguồn trên hình | S4, S14 |
| Bàn đá phạt trực tiếp đầu tiên của anh cho Bồ Đào Nha ở giải lớn | Dùng được (Opta, qua Sky) | S4 |
| Lời Ronaldo hoặc De Gea về cú đá | CHƯA TÌM THẤY. Không bịa lời | |
| De Gea "chôn chân tại chỗ" | Báo chí viết vậy, nhưng hình không khớp: có bước hai bước về phía cột gần từ khoảng 0,2 giây. Lời dẫn đính chính ở lớp 3g | S6, S9, footage khung 98-134 |
| Hàng rào che bóng khoảng 0,28 giây | Mô hình đường ngắm của chúng tôi, không phải điều De Gea thực sự thấy. Nói rõ trong lời | `research/model.py` |
| Hàng rào làm thủ môn khởi động chậm thêm 0,07 giây; tỉ lệ chạm bóng 81,5% xuống 68,7% (bóng bay 1 giây) | Dùng được: 10 thủ môn có nghề, thực tế ảo, quãng phải với tối đa 1,5 m | S12 |
| Bay người mất 1,05 giây | Dùng được: tính từ lúc bắt đầu chuyển động tới lúc chạm bóng treo cao 1,9 m, tư thế nhanh nhất. Bài báo không nêu quãng ngang | S13 |
| Thời gian chân chạm bóng khoảng 0,009 giây | Đo ở phòng thí nghiệm với cầu thủ khác, ghi trên hình | S10 |
| Lực trung bình hơn 1 300 N | Ước tính: 0,437 kg x 28 m/s / 0,009 s | P1, S10 |
| De Gea 18 trận sạch lưới, Găng tay vàng 2017-18 | Dùng được | S8 |
| Biệt danh "El Bicho" do bình luận viên Manolo Lama đặt | Dùng được. Lý do chọn "con bọ" chưa từng được giải thích rõ, lời dẫn nói đúng như vậy | S7 |
| Phản xạ 0,2 giây (thủ môn), 1 giây (lái xe) | Giả định thường dùng, ghi trên hình | |
| Các phép thử "làm lại" (dịch chỗ, bỏ hàng rào, sút 87 km/h, xoáy 3/4, bổng hơn 5%) | Mô hình của chúng tôi | `research/model.py` |
