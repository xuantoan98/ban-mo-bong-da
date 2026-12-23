"""Nguồn duy nhất của lời dẫn. Sinh lines.json (cho giọng đọc và dựng hình), voiceover.md, voiceover.txt.
Từ và tên nước ngoài trong lời đọc bọc <en>...</en> để VieNeu đọc theo âm tiếng Anh; chữ sạch nằm ở narration, bản có thẻ ở speech.
Chạy: python3 jobs/van-persie-bay-danh-dau-tay-ban-nha-2014/script/build-script.py"""
import json, re
from pathlib import Path
D = Path(__file__).resolve().parent
TEMPO = {"Nhẹ": 1.0, "Dồn": 1.05, "Nhấn": 0.92, "Lặng": 0.92}
BASE = 1.25
V, M = "Video thực", "Mô phỏng"
# (tên phần, câu hỏi đang mở, [(lời, nhịp, nghỉ sau, hình, chú thích/bằng chứng, nguồn)])
S = [
("1. Hook", "Cú bay để làm gì, khi quả bóng đã đi rồi?", [
("<en>Van Persie</en>!!! Anh biết bay thật sao?", "Nhấn", .35, V+": quay chậm, thân người nằm ngang giữa trời", "Vệt bay: bốn hình thật của anh ở các khung trước", "V1"),
("Hãy nhìn pha bóng này, và cảm nhận.", "Nhẹ", .15, V+": trở về lúc Blind có bóng", "", "V1"),
("...", "Lặng", 8.9, V+": trọn bàn thắng tốc độ thật, ăn mừng", "Không chú thích", "V1"),
("Khoan. Tua lại. Dừng ở đây.", "Lặng", .6, V+": tua ngược, dừng ở khung 252", "", "V1"),
("Đây là dáng bay mà cả thế giới nhớ. Nhưng thử tìm quả bóng xem.", "Nhẹ", .8, V+": thân người nằm ngang", "", "V1 T4"),
("Nó đi rồi. Đã đi được, gần bảy mét.", "Nhấn", .6, V+": khoanh quả bóng", "gần 7 m", "V1 M1"),
("Vậy cú bay nổi tiếng nhất <en>World Cup</en> hai nghìn không trăm mười bốn, để làm gì, khi quả bóng đã đi rồi?", "Nhấn", .6, V, "BAY ĐỂ LÀM GÌ?", ""),
("Biết bay ư? Không ai biết bay cả. Chỉ có người biết chọn, đúng lúc để rời mặt đất.", "Nhấn", .4, V+": thả hình", "", ""),
("Hãy cùng Giải Phẫu Bàn Thắng, đưa siêu phẩm này lên bàn mổ nhé.", "Nhẹ", .5, "Khung hình thành tấm ảnh trên bàn giải phẫu", "Tên kênh", ""),
]),
("2. Lời dẫn", "Quả bóng nào sẽ tới chỗ anh?", [
("<en>Salvador</en>, <en>Brazil</en>, tháng sáu năm hai nghìn không trăm mười bốn. Hà Lan gặp Tây Ban Nha, nhà vô địch thế giới. Phút bốn mươi tư, Hà Lan đang thua một không.", "Nhẹ", .35, V+": toàn cảnh", "Ngày, tỉ số, phút", "T6"),
("Bốn năm trước, cũng hai đội này, gặp nhau ở trận chung kết. Hà Lan thua. Đêm nay, là một món nợ cũ.", "Nhẹ", .4, V, "Chung kết 2010: 0 - 1", "T6"),
("Ngay trước đó, <en>David Silva</en> vừa bỏ lỡ cơ hội nhân đôi cách biệt. Trận đấu, chỉ cách một kết cục khác, đúng một nhịp.", "Nhẹ", .4, V, "", "T5"),
("Sau đêm ấy, người ta gọi <en>Van Persie</en>, là Người Hà Lan bay. Theo tên một con tàu ma trong truyền thuyết: lênh đênh mãi, mà chẳng bao giờ được cập bến.", "Nhẹ", .5, V+": cận mặt Van Persie", "NGƯỜI HÀ LAN BAY", "T4 N1"),
("Nhớ con tàu này nhé. Lát nữa, nó sẽ cập bến.", "Nhấn", .6, V, "", ""),
]),
("3a. Bốn mươi bảy mét", "Đường chuyền cho anh bao nhiêu thời gian?", [
("Bắt đầu từ <en>Daley Blind</en>, sát đường biên. Trước mặt anh, cả hàng thủ Tây Ban Nha đang dâng cao.", "Nhẹ", .35, V+": khung 140-164", "Khoanh Blind, vạch hàng thủ", "V1 T1"),
("Người áo trắng gần anh nhất, cũng cách tới chín mét. Với một người chuyền bóng, thế là cả một căn phòng riêng.", "Nhẹ", .4, V+": khung 164", "chừng 9 m", "M1"),
("Nhưng chuyền vào đâu? Dưới mặt cỏ, áo trắng đứng khắp nơi. Con đường duy nhất còn trống, là con đường trên trời.", "Nhẹ", .5, V, "", "V1"),
("Một cú chạm. Bóng đi.", "Dồn", .5, V+": khung 160-175", "", "V1"),
("Đi xa bao nhiêu? Vạch sân nào, cũng có kích thước theo luật. Từ những vạch ấy, chúng tôi tính ngược ra chỗ đặt máy quay, rồi đo lại đường bóng.", "Nhẹ", .4, V+": vạch sân sáng lên", "16,5 m; 40,3 m", "M1"),
("Từ chân <en>Blind</en>, tới trán <en>Van Persie</en>: khoảng bốn mươi bảy mét.", "Nhấn", .8, M+": bản đồ sân", "khoảng 47 m", "M1"),
("Bóng rời chân ở chừng một trăm cây số một giờ. Lên cao hơn năm mét, gấp đôi xà ngang. Rồi rơi.", "Nhẹ", .5, M+": nhìn ngang", "100 km/h; 5,5 m; xà 2,44 m", "M1"),
("Vậy nó ở trên trời bao lâu?", "Nhẹ", .8, V+": đồng hồ chạy theo bóng", "", "V1"),
("Hai phẩy năm giây.", "Nhấn", 1.2, V+": dừng khung 240", "2,5 s", "V1"),
("Ít, hay nhiều? Tia chớp <en>Usain Bolt</en>, ngày phá kỷ lục thế giới, từ vạch xuất phát, ngần ấy thời gian, chạy được chừng mười sáu mét.", "Nhẹ", .4, M+": hai làn chạy", "16 m", "A1"),
("Còn <en>Van Persie</en>? Mười chín mét. Tất nhiên, anh có đà sẵn. Nhưng anh còn phải vừa chạy, vừa ngoái đầu, canh một quả bóng đang bay tới từ sau lưng.", "Nhẹ", .5, M+", rồi "+V, "19 m", "M1 V1"),
("Chỉ có điều, hai phẩy năm giây ấy, không phải của riêng anh. Hàng thủ Tây Ban Nha, cũng có từng ấy. Sao không ai chặn được?", "Nhẹ", .6, V, "", ""),
]),
("3b. Khe hở", "Sao không ai kèm được anh?", [
("Dừng lại, đúng lúc <en>Blind</en> chạm bóng.", "Nhẹ", .4, V+": khung 164", "", "V1"),
("<en>Van Persie</en> ở ngay cạnh <en>Sergio Ramos</en>. Anh nhích hơn <en>Ramos</en>, về phía khung thành, chừng nửa mét.", "Nhẹ", .4, V, "nửa mét", "M1"),
("Nửa mét ấy, đáng lẽ đủ để trọng tài biên phất cờ. Vậy ai đã cứu anh?", "Nhấn", 1.2, V, "VIỆT VỊ?", ""),
("Một người Tây Ban Nha. <en>Piqué</en>. Anh ấy lùi sâu hơn <en>Van Persie</en>, hơn hai mét.", "Nhấn", .6, V+": Piqué", "hơn 2 m", "M1 T1"),
("Một bước lùi của <en>Piqué</en>, kéo cả lằn ranh việt vị xuống theo. Cánh cửa mở ra.", "Nhẹ", .4, M+": bản đồ", "Vạch việt vị", "M1"),
("Phía sau cánh cửa, có gì? Cỏ. Từ <en>Piqué</en>, tới chỗ <en>Casillas</en>, hơn hai mươi mét, không một bóng người.", "Nhẹ", .5, M, "hơn 20 m", "M1"),
("Đội nào dâng cao, cũng mắc nợ khoảng cỏ ấy. Và Hà Lan tới đây, với sẵn một kế hoạch, đi đòi nợ.", "Nhẹ", .5, V, "Bóng dài sau lưng hàng thủ", "T6"),
("Nhìn từ trên xuống nhé. <en>Ramos</en> bên này, <en>Jordi Alba</en> bên kia, cách nhau gần chín mét. <en>Van Persie</en>, lao vào giữa.", "Nhẹ", .5, M, "gần 9 m", "M1 T1"),
("Nhịp đầu, <en>Ramos</en> áp được rất sát. Chỉ còn hơn một mét.", "Nhẹ", .35, V+": khung 172-184", "hơn 1 m", "M1"),
("Rồi <en>Van Persie</en> tăng tốc. Chừng ba mươi cây số một giờ. Bằng một chiếc xe máy trong phố.", "Dồn", .4, V+": khung 184-206", "30 km/h", "M1"),
("Một mét, thành hai. Hai, thành ba.", "Nhấn", .6, V+": khung 206-240", "gần 3 m", "M1"),
("Cùng hai phẩy năm giây ấy: <en>Van Persie</en> chạy mười chín mét. <en>Ramos</en>, chưa tới mười bảy. Cả bàn thắng, nằm trong hơn hai mét chênh lệch.", "Nhẹ", .5, M+": hai làn chạy", "19 m và 16,6 m", "M1"),
("Ba mét ấy, với <en>Ramos</en>, là gần nửa giây chạy. Nghe thì ngắn. Nhưng quả bóng, chẳng đợi ai nửa giây.", "Nhẹ", .5, M+": hai thanh", "3 m : 6,7 m/s", "M1"),
("Phía sau, vậy là yên. Nhưng phía trước, còn một người nữa.", "Nhấn", .6, V, "", ""),
]),
("3c. Ba lựa chọn", "Sao không chờ bóng rơi xuống?", [
("<en>Iker Casillas</en>. Thủ môn của nhà vô địch thế giới. Và anh, không đứng trên vạch.", "Nhấn", .5, V+": khung 200", "Khoanh Casillas", "V1"),
("<en>Van Persie</en> kể: anh đã thấy điều ấy, từ trước khi bóng tới.", "Nhẹ", .4, V, "Thuật lời Van Persie", "T2"),
("Đo lại, thì đúng thật. Lúc bóng còn đang bay, <en>Casillas</en> cách vạch vôi, chừng tám mét.", "Nhẹ", .5, V+": khung 200", "chừng 8 m", "M1"),
("Giờ hãy thử làm <en>Van Persie</en>. Bạn có ba cách.", "Nhẹ", .4, V, "Ba ô lựa chọn", ""),
("Cách một, chờ bóng rơi xuống cỏ. Theo mô hình của chúng tôi, chỉ mất thêm khoảng không phẩy hai giây.", "Nhẹ", .4, M+": bản đồ, bóng rơi tiếp", "0,2 s", "M1"),
("Rẻ quá nhỉ? Không đâu. Bóng sẽ nảy lên, cách <en>Casillas</en> chừng tám mét, và vẫn đang lao về phía đôi găng.", "Nhẹ", .5, M, "chừng 8 m", "M1"),
("Cách hai, khống chế. Chạm một nhịp cho bóng xuống chân, là <en>Ramos</en>, với nửa giây của mình, vừa kịp tới nơi.", "Dồn", .4, V, "", "M1"),
("Cách ba. Đánh đầu. Ngay lập tức.", "Nhấn", .5, V, "", ""),
("Từ gần mười lăm mét. Xa, hay gần? Chấm phạt đền, chỉ có mười một. Mà từ đó, người ta còn phải dùng chân.", "Nhẹ", .5, M+": bản đồ", "14,6 m và 11 m", "M1 T3"),
("Sau này, chính anh gọi lựa chọn ấy, là một canh bạc.", "Nhấn", .6, V, "Thuật lời Van Persie", "T2"),
("Được, thì gỡ hòa, ngay trước giờ nghỉ. Hỏng, thì cũng chỉ là một quả bóng ra ngoài. Nghĩ kỹ, thì anh đặt không lớn. Chỉ là, rất khó trúng.", "Nhẹ", .5, V, "ĐƯỢC / HỎNG", ""),
("Mà muốn đặt cược, thì trước hết, phải tới đúng giờ.", "Nhẹ", .6, V, "", ""),
]),
("3d. Điểm hẹn", "Sai lệch được bao nhiêu?", [
("Quả bóng, bốn mươi bảy mét, bay chéo từ biên vào. Con người, mười chín mét, chạy thẳng. Hai đường khác nhau, phải tới cùng một chỗ, cùng một lúc.", "Nhẹ", .5, M+": bản đồ, hai đường", "47 m, 19 m", "M1"),
("Nhưng làm sao anh biết, chỗ hẹn ở đâu? Trên cỏ, đâu có ai đánh dấu.", "Nhẹ", .5, V+": anh ngoái nhìn bóng", "?", ""),
("Những người chơi bóng chày, ngày nào cũng gặp bài toán này. Người ta đã nghiên cứu họ, và thấy một điều lạ. Hình như họ không hề tính, xem bóng sẽ rơi ở đâu.", "Nhẹ", .5, M+": người chạy và quả bóng", "Nghiên cứu ở bóng chày", "R3"),
("Họ chỉ chạy sao cho quả bóng, trong mắt mình, cứ trôi đều đều. Thấy nó vọt nhanh lên, là nó sắp bay qua đầu: chạy nhanh hơn. Thấy nó chùng xuống: chạy chậm lại.", "Nhẹ", .5, M, "Mắt lái chân", "R3"),
("Đôi mắt, cầm lái cho đôi chân. Chưa ai đo mắt <en>Van Persie</en> cả. Nhưng nếu có một cách vừa chạy, vừa canh, thì đây là cách gọn nhất.", "Nhẹ", .5, V, "Suy luận của chúng tôi", "R3"),
("Chỉ có điều, đôi mắt cũng có giờ đóng cửa. Từ lúc thấy, tới lúc cơ thể kịp sửa, mất khoảng một phần tư giây.", "Nhẹ", .4, V, "khoảng 0,25 s", "R1"),
("Trong một phần tư giây cuối ấy, bóng còn đi thêm, chừng bốn mét. Nghĩa là khi nó còn cách bốn mét, mọi thứ, đã phải chốt xong.", "Nhấn", .7, M+": nhìn ngang", "chừng 4 m", "M1 R1"),
("Được phép sai bao nhiêu? Lúc tới nơi, bóng bay gần sáu mươi cây số một giờ. Mỗi một phần mười giây, nó đi hơn một mét rưỡi.", "Nhẹ", .5, M, "58 km/h; 1,6 m", "M1"),
("Anh tới sớm một phần mười giây? Bóng còn ở trên cao, hơn hai mét.", "Nhẹ", .4, M+": nhìn ngang", "SỚM 0,1 s: 2,3 m", "M1"),
("Muộn một phần mười giây? Bóng đã tụt xuống, ngang hông.", "Nhẹ", .5, M, "MUỘN 0,1 s: 0,9 m", "M1"),
("Một phần mười giây. Nhanh hơn, cả một cái chớp mắt.", "Nhấn", .7, V, "0,1 s", "R2"),
("Nhưng <en>Van Persie</en> có một món quà, từ chính đôi chân mình. Anh đang chạy, cùng hướng với quả bóng.", "Nhẹ", .4, V+": khung 212-236", "", "V1"),
("Giống như hai chiếc xe máy chạy cạnh nhau. Ngồi xe này nhìn sang, xe kia gần như đứng yên.", "Nhẹ", .5, M+": hai xe máy", "", ""),
("Với người đứng một chỗ, bóng tới ở gần sáu mươi cây số một giờ. Với <en>Van Persie</en>, chỉ còn chừng bốn mươi lăm.", "Nhẹ", .5, M+": hai thanh", "58 và 44 km/h", "M1"),
("Chậm đi, một phần tư. Canh bạc, bớt điên rồ đi một chút.", "Nhấn", .6, V, "", "M1"),
("Chỉ còn một rắc rối. Quả bóng sẽ rơi xuống, trước mũi giày anh, hơn nửa mét.", "Nhẹ", .5, V+": khung 236-240", "hơn nửa mét", "M1"),
("Bước thêm một bước nữa? Mất gần một phần mười giây. Và ta vừa thấy cái giá, của một phần mười giây rồi đấy.", "Nhẹ", .5, M, "0,6 m : 7 m/s", "M1"),
("Vậy thì đôi chân, cứ ở lại. Để cái trán, đi trước.", "Nhấn", .8, V+": quay chậm khung 664-672", "", "V1"),
]),
("3e. Mũi giày", "Sức của cú đánh đầu tới từ đâu?", [
("Giờ nhìn thật kỹ nhé. Đừng nhìn cái đầu. Hãy nhìn mũi giày.", "Nhẹ", .4, V+": quay chậm khung 668-675", "Khoanh mũi giày", "V1"),
("Trán, chạm bóng. Còn mũi giày?", "Nhấn", 1.3, V+": dừng khung 676", "", "V1"),
("Vẫn ở trên cỏ.", "Nhấn", 1.2, V+": phóng to mũi giày", "CÒN TRÊN CỎ", "V1"),
("Khoảnh khắc ấy, <en>Van Persie</en> chưa hề bay. Anh vẫn là một người, đang đạp đất.", "Nhẹ", .5, V, "", "V1"),
("Phải thêm một tới ba khung hình nữa, đôi chân mới rời mặt cỏ. Lúc ấy, quả bóng đi mất rồi.", "Nhẹ", .5, V+": khung 676-682", "", "V1"),
("Đặt hai khung hình cạnh nhau nhé. Bên này, trán chạm bóng: người còn gần như đứng thẳng. Bên kia, người đã nằm ngang: quả bóng, không còn trong hình.", "Nhẹ", .7, V+": khung 676 và 700", "CHẠM / BAY", "V1"),
("Vậy sức của cú đánh đầu, tới từ đâu? Từ ba người góp vốn.", "Nhẹ", .5, V, "Ba ô", ""),
("Người thứ nhất, là <en>Blind</en>. Bóng vào ở gần sáu mươi cây số một giờ. Bóng ra, ở khoảng sáu mươi lăm. Tốc độ, gần như có sẵn cả rồi.", "Nhẹ", .5, M+": nhìn ngang quanh điểm chạm", "58 và 66 km/h", "M1"),
("Việc của cái trán, là bẻ lái. Đang cắm xuống hai mươi lăm độ, thành ngóc lên, gần hai mươi.", "Nhẹ", .5, M, "xuống 25°, lên 19°", "M1"),
("Bạn thử kê nghiêng một tấm ván, dưới một quả bóng đang rơi xem. Chẳng cần đánh. Nó tự rẽ, sang hướng khác.", "Nhẹ", .5, M+": tấm ván", "", ""),
("Tấm ván ấy, chính là vầng trán. Theo mô hình của chúng tôi, nó phải ngửa lên trời, hơn năm mươi độ.", "Nhẹ", .6, V+": khung 676, mũi tên hướng trán", "hơn 50°, mô hình", "M1"),
("Vầng trán chịu bao nhiêu? Giả sử cú chạm dài một phần trăm giây, thì lực trung bình, bằng sức nặng của một người bảy mươi cân. Đặt lên trán, rồi nhấc ra ngay.", "Nhẹ", .6, M, "khoảng 680 N, giả định 0,01 s", "M1 B1"),
("Người góp vốn thứ hai, là đôi chân đang chạy. Người thứ ba, là cú đạp cuối cùng, hất cả thân mình vươn lên.", "Nhẹ", .5, V+": khung 660-676", "", "V1"),
("Cũng theo mô hình, phần sức mà cơ thể phải góp, hai người ấy chia nhau, mỗi người chừng một nửa.", "Nhẹ", .6, M+": thanh chia đôi", "chạy, đạp", "M1"),
("Và cả ba, đều góp xong, trước khi anh rời mặt đất. Bay, không có tên trong danh sách.", "Nhấn", 1.0, V, "BAY: 0", ""),
("Nhưng bẻ lái được, là một chuyện. Bẻ đi đâu, lại là chuyện khác.", "Nhẹ", .6, V, "", ""),
]),
("3f. Ba độ", "Phải đưa bóng đi đâu?", [
("Trước mặt anh, là <en>Casillas</en>. Cách mười mét. Đánh đầu thẳng, là đánh vào tay.", "Nhẹ", .4, V+": khung 240", "10 m", "M1"),
("Vậy phải đưa bóng, qua đầu <en>Casillas</en>. Nhưng cao quá, thì lại vọt xà.", "Nhẹ", .5, M+": nhìn ngang", "", ""),
("Bạn thử kéo một đường thẳng, từ trán anh, lướt qua đầu ngón tay <en>Casillas</en>. Tới khung thành, nó đã vọt xà hơn nửa mét rồi.", "Nhẹ", .5, M+": đường thẳng", "3,1 m, xà 2,44 m", "M1"),
("Nghĩa là, không có đường thẳng nào vào được cả. Chỉ còn, đường cong.", "Nhấn", .6, M, "", "M1"),
("Chúng tôi giữ nguyên tốc độ, rồi cho máy tính, thử từng góc một.", "Nhẹ", .4, M+": quạt đường bay", "mô hình", "M1"),
("Dưới chừng mười một độ, bóng chạm đất, trước cả vạch vôi.", "Nhẹ", .4, M, "dưới 11°", "M1"),
("Trên hai mươi độ, bóng qua xà.", "Nhẹ", .4, M, "trên 20°", "M1"),
("Còn muốn vừa vào lưới, vừa cao hơn tầm với của một thủ môn đang đứng, thì góc phải nằm giữa mười bảy, và hai mươi.", "Nhẹ", .8, M, "17° đến 20°", "M1"),
("Ba độ.", "Nhấn", 1.2, M, "3°", "M1"),
("Nhiều, hay ít? Kim phút trên đồng hồ, nhích nửa phút, là được ba độ.", "Nhẹ", .6, M+": mặt đồng hồ", "30 giây = 3°", ""),
("Thấp hơn khe ấy, là đôi găng, hoặc mặt cỏ. Cao hơn khe ấy, là khán đài.", "Nhẹ", .5, M, "", "M1"),
("Cú đánh đầu của <en>Van Persie</en>, đo ra khoảng mười chín.", "Nhấn", .8, M, "khoảng 19°", "M1"),
("Mà anh đâu có máy tính. Anh chỉ có một cái liếc, từ trước khi bóng tới.", "Nhẹ", .6, V+": khung 225-240", "", "T2"),
("Bóng lên tới ba mét, vượt qua <en>Casillas</en>. Rồi bắt đầu rơi.", "Nhẹ", .5, V+": khung 240-262", "3 m", "M1"),
("Từ trán anh, tới vạch vôi, chưa đầy một giây. Trong ngần ấy thời gian, trọng lực kéo quả bóng tụt xuống, chừng bốn mét.", "Nhẹ", .5, M, "1/2 g t² = 4,3 m", "M1"),
("Nếu không có trọng lực, quả bóng này, đã bay qua nóc một ngôi nhà hai tầng.", "Nhẹ", .5, M+": đường không trọng lực", "6,7 m", "M1"),
("Nhưng nó cúi xuống. Dưới xà ngang chừng nửa mét. Sát cột xa.", "Nhấn", .8, V+": khung 262-272", "Khoanh bóng", "M1 V1"),
]),
("3g. Giữa đường", "Casillas đã làm gì sai?", [
("Vậy <en>Casillas</en>, đã làm gì sai?", "Nhấn", .5, V+": quay chậm khung 724", "", "V1"),
("Thật ra, dâng lên là có lý. Bóng dài, rơi sau lưng hàng thủ. Thủ môn nào, mà chẳng muốn ra đón.", "Nhẹ", .5, V+": khung 180-200", "", ""),
("Nhưng rồi anh ấy thấy, mình không tới kịp. Và anh ấy lùi. Tám mét. Bảy mét. Năm mét.", "Nhẹ", .5, M+": bản đồ", "8, 7, 5 m", "M1"),
("Đúng lúc đang lùi, thì <en>Van Persie</en> đánh đầu.", "Nhấn", .8, V+": khung 240", "", "V1"),
("Nhìn đôi chân anh ấy mà xem. Bóng đã ở trên đầu rồi, mà chân, vẫn còn đang bước lùi.", "Nhẹ", .5, V+": quay chậm khung 728-745", "", "V1"),
("Bóng cần chừng không phẩy sáu giây, để bay ngang qua anh ấy. Trừ đi thời gian phản xạ, khoảng không phẩy hai lăm. Còn lại, chưa tới không phẩy bốn giây.", "Nhẹ", .6, M+": thanh thời gian", "0,62 - 0,25 = 0,37 s", "M1 R1"),
("Để làm gì? Để dừng một cơ thể đang lùi, bật ngược lên, rồi vươn tới một quả bóng, cao ba mét, và lệch sang bên, hai mét.", "Dồn", .5, V+": quay chậm khung 740-760", "3 m, 2 m", "M1"),
("Bạn thử đi lùi thật nhanh, rồi bất ngờ nhảy lên xem. À mà thôi. Nhớ dẹp bàn ghế trước đã.", "Nhẹ", .5, M+": người que", "", ""),
("Thế nếu cứ lùi tiếp, về tận vạch? Anh ấy lùi được, chừng ba mét rưỡi mỗi giây. Tính ra, vẫn thiếu gần hai mét.", "Nhẹ", .6, M+": bản đồ", "5,2 m - 3,3 m", "M1"),
("Ở bàn thắng của <en>Rooney</en>, <en>Joe Hart</en> chỉ có nửa giây. <en>Casillas</en>, có gần gấp đôi. Mà vẫn thua.", "Nhẹ", .5, M+": hai thanh", "0,5 s và 0,94 s", "M1"),
("Vì thời gian, chỉ có ích, cho người đang đứng đúng chỗ.", "Nhấn", .7, V, "", ""),
("Nếu đứng sẵn trên vạch, gần một giây, có khi đủ để anh ấy đổ người ra cột xa. Nhưng nếu anh ấy đứng sẵn trên vạch, <en>Van Persie</en>, đã chẳng lốp làm gì.", "Nhẹ", .6, M, "GIẢ SỬ", ""),
("Vậy nên, chẳng có lỗi nào to tát cả. Anh ấy chỉ bị bắt gặp, ở giữa đường.", "Nhấn", .6, V, "", ""),
("Cú lốp đau, là vì thế. Nó không đánh bại đôi tay. Nó đánh bại, chỗ đứng.", "Nhấn", .8, V, "", ""),
("Còn người vừa tung ra cú lốp ấy, giờ này ở đâu?", "Nhẹ", .5, V, "", ""),
]),
("3h. Hóa đơn", "Vậy cú bay để làm gì?", [
("Đang bay.", "Nhấn", 1.0, V+": quay chậm khung 684-700", "", "V1"),
("Giờ mới tới dáng người nổi tiếng ấy. Từ lúc rời cỏ, tới lúc cả thân mình chạm đất: khoảng không phẩy sáu giây.", "Nhẹ", .8, V, "0,6 s", "V1"),
("Ít, hay nhiều? Bạn đứng tại chỗ, bật nhảy cao nửa mét, thì cũng được ở trên không, chừng ấy.", "Nhẹ", .4, M+": người que bật nhảy", "2√(2h/g) = 0,64 s", "M1"),
("Nhưng bạn thì rơi xuống chỗ cũ. Còn anh, trôi thêm hơn bốn mét. Vì cú chạy, vẫn còn nguyên trong người.", "Nhẹ", .5, M, "hơn 4 m", "M1"),
("Rời mặt đất rồi, thì không còn gì để đạp, cũng chẳng còn gì để phanh. Chỗ anh sẽ rơi xuống, đã được định sẵn, từ cú đạp cuối cùng.", "Nhẹ", .5, M, "Đường bay đã chốt", ""),
("Sao anh không dừng lại, cho tử tế?", "Nhẹ", .8, V+": khung 676", "", ""),
("Vì cái trán, đã ở trước mũi giày hơn nửa mét. Mà cả người, đang lao đi gần hai mươi lăm cây số một giờ. Không đôi chân nào, kịp vòng lên đỡ nữa.", "Nhẹ", .5, V, "25 km/h", "M1"),
("Nên cú bay, không phải để ghi bàn. Nó là cái hóa đơn.", "Nhấn", 1.0, V, "HÓA ĐƠN", ""),
("Anh mua một phần mười giây. Và trả, bằng cả thân mình.", "Nhấn", 1.0, V, "0,1 s", ""),
("Bàn tay xuống trước. Rồi tới ngực, tới bụng. Anh đáp xuống, ngay gần chấm phạt đền.", "Nhẹ", .5, V+": khung 252-262", "", "V1 M1"),
("Thử cho hai chiếc đồng hồ, chạy cùng một lúc. Người, không phẩy sáu giây, thì tới đất. Bóng, không phẩy chín giây, mới tới vạch.", "Nhẹ", .5, M+": hai thanh chạy đua", "0,6 s và 0,94 s", "M1 V1"),
("Và đây, là chi tiết chúng tôi thích nhất. Lúc anh đã nằm trên cỏ, quả bóng, vẫn chưa vào lưới.", "Nhấn", .6, V+": khung 260, cả hai", "Còn 0,3 s", "V1 M1"),
("Còn chừng ba phần mười giây. Anh ngẩng đầu lên. Và được xem, bàn thắng của chính mình.", "Nhẹ", 1.0, V+": khung 260-280", "", "V1"),
]),
("4. Kết", "Cú bay để làm gì, khi quả bóng đã đi rồi?", [
("Vậy cú bay nổi tiếng ấy, để làm gì, khi quả bóng đã đi rồi?", "Nhẹ", 1.0, "Tấm ảnh ở hook", "BAY ĐỂ LÀM GÌ?", ""),
("Không để làm gì cả. Nó chỉ là phần còn lại, của một người, đã dồn hết mình cho kịp giờ hẹn.", "Nhấn", 1.3, V, "PHẦN CÒN LẠI", ""),
("Hai phẩy năm giây, để chạy. Một phần mười giây, để sai. Ba độ, để trúng. Rồi không phẩy sáu giây, để trả giá.", "Dồn", .5, V+": tua chậm từng bước", "Bốn con số", "M1"),
("Nhìn lại từng nhịp. Bóng rơi qua vai. Cái trán, chui xuống dưới. Mũi giày, còn níu lấy mặt cỏ. Rồi mặt đất, mới buông anh ra.", "Nhẹ", .8, V+": quay chậm khung 655-706", "", "V1"),
("Nói cho công bằng: khoảng cách và tốc độ, là chúng tôi đo từ hình truyền hình, nên chỉ gần đúng. Còn góc của vầng trán, và cửa sổ ba độ, là kết quả của mô hình.", "Nhẹ", .5, V, "Ghi chú sai số", "M1"),
("Xem lại nhé. Lần này, đừng nhìn cú bay. Hãy nhìn, mũi giày.", "Nhấn", .5, V, "", ""),
("...", "Lặng", 9.5, V+": bàn thắng, rồi quay chậm", "Không lời", "V1"),
("Nằm chưa ấm chỗ, anh đã bật dậy, chạy một mạch hơn bốn mươi mét, tới đập tay với huấn luyện viên <en>Van Gaal</en>.", "Nhẹ", .5, V+": đập tay", "", "T2 V1"),
("Hiệp một, khép lại với một đều. Hết trận, Hà Lan thắng năm một.", "Nhẹ", .5, V+": ăn mừng", "5 - 1", "T6"),
("Rồi khắp nơi, người ta nằm sấp xuống, để bắt chước anh. Có cả ông của anh, chín mươi ba tuổi.", "Nhẹ", .5, V, "", "H1"),
("Nhưng ai cũng chỉ bắt chước được dáng bay. Không ai bắt chước được, cái hẹn với quả bóng.", "Nhấn", .8, V, "", ""),
("Con tàu ma trong truyền thuyết, chẳng bao giờ được cập bến. Còn con tàu này, thì có. Cập bằng bụng.", "Nhấn", 1.1, V+": khung 256-270", "", "N1"),
]),
("5. Liên hệ", "Nguyên lý này còn ở đâu quanh ta?", [
("Trong rạp xiếc, những người đu bay, hiểu rất rõ điều này.", "Nhẹ", .35, M+": hai người đu bay", "", ""),
("Muốn nắm được đôi tay phía bên kia, họ phải buông thanh xà bên này, từ trước khi đôi tay ấy, kịp tới nơi.", "Nhẹ", .5, M, "Buông trước, gặp sau", ""),
("Buông rồi, thì không sửa được nữa. Mọi thứ phải tính xong, từ lúc còn bám.", "Nhẹ", .5, M, "", ""),
("Chậm một nhịp thôi, là hai đôi tay, lướt qua nhau.", "Nhấn", .7, M, "", ""),
("Ngoài đời, cũng có những cuộc hẹn như vậy. Đợi cho thật chắc chân, thì nó đã đi qua mất rồi.", "Nhẹ", .6, V+": bóng rơi, anh chạy", "", ""),
("Có lẽ, can đảm không nằm ở lúc bay. Mà ở cú đạp, ngay trước đó.", "Nhấn", 1.3, V+": quay chậm khung 664-682", "Không chú thích", ""),
("Còn bạn, nếu là <en>Van Persie</en>, bạn sẽ chờ bóng rơi, khống chế, hay lao đầu vào? Kể tôi nghe ở phần bình luận nhé.", "Nhẹ", .4, V, "", ""),
("Và nếu bạn có một bàn thắng muốn được giải mã, hãy gọi tên nó. Hẹn gặp lại.", "Nhẹ", 1.0, "Màn kết kênh", "", ""),
]),
]
NEW = {}
RATE = 4.32  # âm tiết/giây ở tốc độ gốc, đo từ đoạn đọc thử Trúc Ly
lines, md, txt, t, n = [], [], [], 0.0, 0  # hook dùng mã HK, phần sau dùng SC: sửa hook không làm lệch các mã sau
mmss = lambda x: f"{int(x)//60}:{int(x)%60:02d}"
for part, q, rows in S:
    body, start = [], t
    for speech, beat, pause, vis, ev, src in rows:
        if speech != "..." and not part.startswith("1."): pause = round(pause + .09, 2)  # thở thêm một chút giữa các câu
        text = re.sub(r"</?en>", "", speech)
        pre = NEW.get(part.split()[0]) or ("HK" if part.startswith("1.") else ""); n += not pre; i = f"{pre}{len(body)+1:02d}" if pre else f"SC{n:03d}"; silent = text == "..."
        syl = 0 if silent else len(re.findall(r"[^\W\d_]+", text))
        t += syl / (RATE * BASE * TEMPO[beat]) + pause
        lines.append(dict(id=i, part=part, narration="" if silent else text, speech="" if silent else speech, beat=beat, tempo=round(BASE*TEMPO[beat], 3), pauseAfter=pause, visual=vis, evidence=ev, source=src, syllables=syl))
        body.append(f"| {i} | {'*(không lời, tiếng sân)*' if silent else text} | {beat} | {vis} | {ev} | {src} |")
        if not silent: txt.append(speech)
    txt.append("")
    md.append(f"## {part} ({mmss(start)}-{mmss(t)})\n\n*Câu hỏi đang mở: {q}*\n\n| Mã | Lời đọc | Nhịp | Hình | Chú thích, bằng chứng | Nguồn |\n|---|---|---|---|---|---|\n" + "\n".join(body))
syl = sum(l["syllables"] for l in lines)
head = f"""# Kịch bản: Bay để làm gì?

Bàn thắng của Robin van Persie, Tây Ban Nha 1-5 Hà Lan, 13/06/2014. Giọng Trúc Ly, tốc độ chung {BASE}.

- **Thời lượng ước tính:** {mmss(t)} ({syl} âm tiết, {len(lines)} dòng). Đo lại sau khi có giọng đọc.
- **Câu hỏi:** Cú bay nổi tiếng nhất World Cup 2014 để làm gì, khi quả bóng đã đi rồi?
- **Trả lời:** Không để làm gì cả. Trán chạm bóng khi mũi giày còn trên cỏ; cú bay là cái giá của việc lao tới cho kịp giờ hẹn.
- **Nhịp:** Nhẹ, Dồn, Nhấn, Lặng theo `docs/dinh-huong.md`.
- **Mã nguồn:** xem `research/source-ledger.csv`. File này được sinh từ `build-script.py`, hãy sửa ở đó.
"""
(D/"lines.json").write_text(json.dumps(lines, ensure_ascii=False, indent=1)+"\n", "utf8")
(D/"voiceover.md").write_text(head+"\n"+"\n\n".join(md)+"\n", "utf8")
(D/"voiceover.txt").write_text("\n".join(txt).strip()+"\n", "utf8")
print(mmss(t), syl, "âm tiết", len(lines), "dòng", {b: sum(l["beat"]==b for l in lines) for b in TEMPO})
