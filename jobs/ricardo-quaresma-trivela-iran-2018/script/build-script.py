"""Nguồn duy nhất của lời dẫn. Sinh lines.json (cho giọng đọc và dựng hình), voiceover.md, voiceover.txt.
Từ và tên nước ngoài trong lời đọc bọc <en>...</en> để VieNeu đọc theo âm tiếng Anh; chữ sạch nằm ở narration, bản có thẻ ở speech.
Chạy: python3 jobs/ricardo-quaresma-trivela-iran-2018/script/build-script.py"""
import json, re
from pathlib import Path
D = Path(__file__).resolve().parent
TEMPO = {"Nhẹ": 1.0, "Dồn": 1.05, "Nhấn": 0.92, "Lặng": 0.92}
BASE = 1.25
V, M = "Video thực", "Mô phỏng"
# (tên phần, câu hỏi đang mở, [(lời, nhịp, nghỉ sau, hình, chú thích/bằng chứng, nguồn)])
S = [
("1. Hook", "Bóng rời chân đã hướng ra ngoài, ai kéo nó trở lại?", [
("<en>Quaresma</en>! Siêu phẩm, của số hai mươi.", "Nhấn", 1.6, V+": khung 532-538, dừng hình", "QUARESMA! SIÊU PHẨM CỦA SỐ 20, dải lụa xoáy (mẫu 1)", "V1"),
("Hãy nhìn pha bóng này, và cảm nhận.", "Nhẹ", .15, V+": trở về góc rộng", "", "V1"),
("...", "Lặng", 8.9, V+": trọn bàn thắng tốc độ thật, ăn mừng", "Không chú thích", "V1"),
("Khoan. Tua lại. Dừng ở đây.", "Lặng", .6, V+": tua ngược, dừng ở khung 538", "", "V1"),
("Nhìn bàn chân phải của anh mà xem. Anh vừa chạm bóng bằng mép ngoài. Chỗ mà phần lớn chúng ta, chỉ dùng khi lỡ chân.", "Nhẹ", .6, V+": phóng vào bàn chân", "MÁ NGOÀI", "V1"),
("Và theo tính toán của chúng tôi, lúc rời chân anh, quả bóng này đang hướng ra ngoài cột dọc. Chừng ba mét.", "Nhấn", .9, V+": góc rộng, đường thẳng ra ngoài cột", "RA NGOÀI chừng 3 m", "M1"),
("Vậy thì, ai đã kéo nó trở lại?", "Nhấn", .8, V, "AI KÉO NÓ TRỞ LẠI?", ""),
("Siêu phẩm của số hai mươi ư? Đúng vậy. Chỉ có điều, chân anh, mới làm một nửa.", "Nhấn", .4, V+": đường cong", "MỘT NỬA", ""),
("Hãy cùng Giải Phẫu Bàn Thắng, đưa siêu phẩm này lên bàn mổ nhé.", "Nhẹ", .5, "Khung hình thành tấm ảnh trên bàn giải phẫu", "Tên kênh", ""),
]),
("2. Lời dẫn", "Trong pha này, ai đang nhìn sai chỗ?", [
("Nước Nga, mùa hè hai nghìn không trăm mười tám. World Cup, lượt cuối vòng bảng, Bồ Đào Nha gặp Iran.", "Nhẹ", .4, V+": khung 0-20", "SARANSK, 25/06/2018", "T1"),
("Hiệp một sắp hết. Vẫn không không.", "Nhẹ", .5, V, "Phút 45, 0-0", "T1"),
("Người mặc áo số hai mươi, đã ba mươi tư tuổi. Và đây là lần đầu tiên trong đời, anh được đá chính ở một kỳ World Cup.", "Nhẹ", .5, V+": cận mặt 200-245", "34 tuổi, lần đầu đá chính", "T2"),
("<en>Ricardo Quaresma</en>. Báo chí từng gọi anh là, <en>Harry Potter</en>.", "Nhẹ", .5, V+": cận mặt", "HARRY POTTER", "T4"),
("Anh còn một biệt danh nữa: <en>Mustang</en>, chú ngựa hoang. Nhưng hôm nay, chúng ta cần tới gã phù thủy hơn.", "Nhẹ", .5, V+": cận mặt", "MUSTANG", "T4"),
("Mà phù thủy thì phải có đũa phép. Đũa của anh nằm ở mép ngoài bàn chân phải. Người Bồ Đào Nha đặt cho nó một cái tên riêng: <en>trivela</en>.", "Nhẹ", .5, V+": khung 538, bàn chân", "TRIVELA: sút bằng má ngoài", "T3"),
("Mà ảo thuật nào cũng có một mẹo chung. Người diễn khiến bạn, nhìn sai chỗ.", "Nhẹ", .6, V, "NHÌN SAI CHỖ", ""),
("Vậy tôi đố bạn: trong pha bóng này, ai là người nhìn sai chỗ? Giữ câu ấy trong đầu, rồi đi với chúng tôi.", "Nhấn", .6, V+": thủ môn", "AI NHÌN SAI CHỖ?", ""),
]),
("3a. Góc của chân trái", "Đứng ở đây thì sút bằng chân nào?", [
("Quay lại hai giây rưỡi, trước cú sút. <en>Quaresma</en> đang ở bên cánh phải, gần đường biên dọc.", "Nhẹ", .4, V+": góc rộng 2-20", "Khoanh số 20", "V1 M1"),
("Trước mặt anh có hai áo trắng. Số ba, và số mười bảy.", "Nhẹ", .4, V+": góc rộng 12-20", "SỐ 3, SỐ 17", "V1"),
("Anh không rê qua họ. Anh trả bóng cho đồng đội, <en>Adrien Silva</en>, rồi chạy.", "Nhẹ", .4, V+": góc rộng 20-42", "Đường chuyền", "V1 T1"),
("Bóng quay lại ngay. Một hai, gọn như gõ cửa. Hai áo trắng, giờ đã ở sau lưng, hoặc ngang vai.", "Nhẹ", .5, V+": góc rộng 42-78", "MỘT, HAI", "V1 T1"),
("Từ lúc bóng rời chân, tới lúc anh chạm lại, gần hai giây. Hai giây không có bóng, mà lại là hai giây quan trọng nhất của pha phối hợp: anh chạy.", "Nhẹ", .5, V+": góc rộng 42-78", "gần 2 giây không bóng", "M1"),
("Anh cắt vào trong. Chạm bóng một nhịp, rồi tới sát vạch vòng cấm.", "Nhẹ", .5, V+": góc rộng 78-96", "", "V1"),
("Dừng lại ở đây. Từ quả bóng tới giữa khung thành, chừng hai mươi mốt mét rưỡi. Xa gần gấp đôi, một quả phạt đền.", "Nhẹ", .5, V+": khung 100, đường đo", "21,5 m", "M1"),
("Số ấy ở đâu ra? Vạch vòng cấm và khung thành có kích thước theo luật. Từ đó, chúng tôi tính ngược ra chỗ đặt máy quay, rồi đo từng thứ trên cỏ.", "Nhẹ", .5, V+": vạch sân sáng lên", "Vạch 16,5 m; khung thành 7,32 m", "M1 L1"),
("Đứng xa, lại đứng lệch. Khung thành từ chỗ anh trông hẹp lại, chỉ còn khoảng mười sáu độ.", "Nhẹ", .4, M+": bản đồ sân, góc nhìn", "16 độ", "M1"),
("Mười sáu độ là bao nhiêu? Nhìn lên đồng hồ treo tường. Chưa đầy ba vạch phút.", "Nhẹ", .6, M+": mặt đồng hồ", "Chưa đầy 3 vạch phút", "M1"),
("Đứng ở góc này, ai đá bóng cũng biết bài. Cắt vào trong, rồi cuộn bóng vào góc xa.", "Nhẹ", .5, M+": bản đồ sân, đường cong", "BÀI QUEN THUỘC", ""),
("Bài ấy dành cho người thuận chân trái. Má trong chân trái, xoáy bóng ra ngoài, rồi bóng tự vòng vào.", "Nhẹ", .5, M+": bản đồ sân", "MÁ TRONG CHÂN TRÁI", ""),
("Chỉ có một rắc rối nhỏ.", "Nhẹ", .5, V+": khung 529", "", ""),
("<en>Quaresma</en>, sút bằng chân phải.", "Nhấn", .8, V+": khung 529", "CHÂN PHẢI", "V1"),
]),
("3b. Một bước chân", "Sao không đổi sang chân trái, hoặc sút má trong?", [
("Vậy sao không đổi chân? Muốn đổi chân, anh phải đổi luôn chân trụ. Tức là, thêm một bước.", "Nhẹ", .5, V+": khung 100", "THÊM MỘT BƯỚC", ""),
("Nhìn xem anh có bao nhiêu chỗ cho bước ấy.", "Nhẹ", .5, V+": khung 102", "", "V1"),
("Số ba đang ở ngay sườn anh. Cách, hơn một mét rưỡi.", "Nhấn", .5, V+": khung 102, đo", "hơn 1,5 m", "M1"),
("Số mười bảy ở phía sau, chừng hai mét. Đang đuổi theo.", "Nhẹ", .5, V+": khung 102, đo", "hơn 2 m", "M1"),
("Từ nhịp chạm cuối cùng, tới lúc sút, chỉ có chưa tới tám phần mười giây.", "Nhẹ", .9, V+": khung 80-102", "0,8 s", "M1"),
("Ít, hay nhiều?", "Nhẹ", .7, M, "0,8 s", ""),
("Thả một chiếc chìa khóa từ nóc nhà một tầng, cao ba mét. Nó chạm đất, thì anh cũng vừa sút xong.", "Nhẹ", .5, M+": chìa khóa rơi, đúng thời gian thật", "3 m, gần 0,8 s", "M2"),
("Trong ngần ấy thời gian, anh phải đẩy bóng, đặt chân trụ, nhìn, và vung chân. Không còn chỗ cho một bước nào nữa.", "Nhẹ", .5, V+": khung 82-102", "Đẩy, đặt, nhìn, vung", "V1"),
("Mà anh đâu có đứng yên. Trong một giây rưỡi cuối, anh chạy chừng mười một mét. Gần ba mươi cây số một giờ.", "Nhẹ", .5, M+": bản đồ sân, vệt chạy", "chừng 11 m; gần 30 km/h", "M1"),
("Bằng một chiếc xe máy trong phố. Và xe máy, thì đâu có phải sút bóng.", "Nhẹ", .5, M, "", ""),
("Vậy còn chân phải, nhưng bằng má trong thì sao? Cách mà ai cũng quen.", "Nhẹ", .5, V, "MÁ TRONG CHÂN PHẢI?", ""),
("Má trong chân phải, xoáy bóng theo chiều ngược lại. Bóng sẽ cong ra xa, chứ không cong trở vào.", "Nhẹ", .5, M+": bản đồ sân, đường cong ngược", "CONG NGƯỢC", "M1"),
("Chúng tôi cho mô hình sút thử như vậy, vào đúng điểm ấy. Cú sút ấy, phải bắt đầu bằng việc nhắm gần như thẳng vào chỗ thủ môn đang đứng.", "Nhấn", .6, M+": bản đồ sân", "Nhắm vào THỦ MÔN", "M1"),
("Nghĩa là, đi qua trước mặt người ta. Không phải mẹo hay, cho một nhà ảo thuật.", "Nhẹ", .5, M, "", ""),
("Chân trái thì thiếu một bước. Má trong thì cong nhầm hướng. Còn lại gì?", "Nhẹ", .9, V+": khung 538", "", ""),
("Còn mặt kia, của chính bàn chân ấy.", "Nhấn", .8, V+": khung 538, bàn chân", "MÁ NGOÀI", "V1"),
]),
("3c. Mặt kia của bàn chân", "Vì sao má ngoài chân phải lại thay được chân trái?", [
("Bạn làm cùng tôi một việc nhé. Giơ hai bàn tay ra trước mặt, như sắp vỗ tay.", "Nhẹ", .8, M+": hai bàn tay", "", ""),
("Lòng bàn tay trái, đang quay về bên phải. Vậy phần nào của tay phải, cũng quay về bên phải?", "Nhẹ", 1.2, M+": mũi tên từ lòng tay trái", "?", ""),
("Mu bàn tay.", "Nhấn", .8, M+": mu tay phải sáng lên", "MU BÀN TAY", ""),
("Bàn chân cũng thế. Má trong chân trái, và má ngoài chân phải, cùng quay về một phía.", "Nhẹ", .5, M+": hai bàn chân nhìn từ trên", "CÙNG MỘT PHÍA", ""),
("Cho nên, chúng làm được cùng một việc với quả bóng.", "Nhẹ", .6, M+": hai bàn chân, cùng chiều xoáy", "", ""),
("Việc gì? Sút vào chính giữa quả bóng, nó đi thẳng. Gần như không xoay.", "Nhẹ", .4, M+": lực vào tâm", "VÀO TÂM: đi thẳng", "P1"),
("Còn sút lệch sang một bên, bóng vừa đi tới, vừa quay tròn. Như khi bạn đẩy cánh cửa, xa bản lề.", "Nhẹ", .5, M+": lực lệch tâm", "LỆCH TÂM: xoáy", "P1"),
("Giờ nhìn lại anh. Chân phải vung tới, quét ngang phía sau quả bóng, từ phải sang trái.", "Nhẹ", .5, V+": khung 527-531 quay chậm", "QUÉT NGANG", "V1"),
("Rồi bàn chân lướt qua, vung chéo lên trước người.", "Nhẹ", .5, V+": khung 531-541", "Quỹ đạo mũi giày", "V1"),
("Nhìn từ trên xuống, bóng quay theo chiều kim đồng hồ. Đúng cái chiều, mà một chân trái sẽ tạo ra.", "Nhấn", .6, M+": bóng xoay từ trên", "CÙNG CHIỀU KIM ĐỒNG HỒ", "M1"),
("Quay nhanh cỡ nào? Từ những khung hình này, chúng tôi không đếm được. Nói thật là vậy.", "Nhẹ", .4, V+": khung 541-548, bóng", "KHÔNG ĐẾM ĐƯỢC", "V1"),
("Nhưng có một nghiên cứu, đo những cú sút cong của các nữ cầu thủ hàng đầu. Trung bình, khoảng sáu vòng một giây.", "Nhẹ", .4, M+": bóng xoay 6 vòng/giây", "6 vòng/giây (cầu thủ nữ, sút cong)", "P3"),
("Nếu cú này cũng cỡ ấy, thì trên đường tới khung thành, quả bóng tự quay chừng bảy vòng.", "Nhẹ", .5, M+": bóng lăn bảy vòng", "GIẢ SỬ: chừng 7 vòng", "P3 M1"),
("Anh đứng ở góc của chân trái. Và anh mượn được cú xoáy của chân trái, mà không cần tới chân trái.", "Nhấn", .6, V+": khung 538", "MƯỢN CÚ XOÁY", ""),
("Mượn thì phải trả. Sút càng lệch tâm, bóng càng xoáy, nhưng càng chậm đi.", "Nhẹ", .5, M+": hai thanh tốc độ và xoáy", "Lệch tâm: xoáy tăng, tốc độ giảm", "P1"),
("Vậy cú này nhanh cỡ nào? Mô hình của chúng tôi ra khoảng tám mươi tám cây số một giờ, lúc rời chân.", "Nhẹ", .5, V+": góc rộng 103-110", "chừng 88 km/h", "M1"),
("Bằng một chiếc ô tô, đang chạy trên quốc lộ. Không phải một viên đạn.", "Nhẹ", .5, M+": ô tô và bóng", "", ""),
("Không quá nhanh, thì phải hiểm. Mà nhìn lúc nó mới rời chân, bạn sẽ thấy, nó chẳng hiểm chút nào.", "Nhẹ", .6, V, "", ""),
]),
("3d. Cú sút ra ngoài", "Bóng đang bay đi đâu vậy?", [
("Đổi sang máy quay sau lưng anh. Bạn nhìn theo quả bóng nhé, đừng nhìn người.", "Nhẹ", .4, V+": góc sau lưng 360-380", "", "V1"),
("Bóng vọt lên, giữa đám áo trắng áo đỏ.", "Nhẹ", .5, V+": góc sau lưng 367-430", "", "V1"),
("Và nó, cao hơn cả xà ngang.", "Nhấn", .9, V+": dừng khung 446", "CAO HƠN XÀ", "V1"),
("Bây giờ sang phía khung thành. Đây là cột dọc bên xa.", "Nhẹ", .4, V+": góc khung thành 605-618", "CỘT XA", "V1"),
("Cột này cao gần hai mét rưỡi, và to chỉ hơn một gang bàn tay khép lại. Nó là ranh giới, giữa một siêu phẩm và một quả phát bóng.", "Nhẹ", .4, V+": góc khung thành 612-618", "Rộng tối đa 12 cm", "L1"),
("Còn đây, là quả bóng.", "Nhấn", .9, V+": dừng khung 618", "NGOÀI CỘT", "V1"),
("Nhìn từ máy này, nó vẫn đang ở bên ngoài cột.", "Nhẹ", .6, V+": khung 618", "Theo góc máy này", "V1"),
("Máy quay có thể đánh lừa mắt, nên chúng tôi không tin ngay. Chúng tôi dựng lại đường bay, bằng mét.", "Nhẹ", .5, M+": bản đồ sân", "", "M1"),
("Kéo dài hướng bóng lúc vừa rời chân thành một đường thẳng. Nó cắt đường biên ngang, ở ngoài cột xa, khoảng ba mét.", "Nhấn", .6, M+": bản đồ sân, đường thẳng", "chừng 3 m", "M1"),
("Ba mét. Bằng chiều dài một chiếc giường, cộng thêm một sải tay.", "Nhẹ", .4, M+": bản đồ sân, phóng to", "3 m", ""),
("Con số này là ước tính, có thể lệch một hai mét. Nhưng lần nào khớp tốt nhất với hình, hướng ban đầu cũng nằm ngoài cột.", "Nhẹ", .5, M+": khoảng ước tính", "Có thể lệch 1 tới 2 m", "M1"),
("Vừa ra ngoài. Vừa vọt xà. Nếu phải đoán ngay lúc ấy, bạn sẽ nói gì?", "Nhẹ", 1.2, V+": góc rộng 108", "BẠN ĐOÁN GÌ?", ""),
("Hỏng rồi.", "Nhấn", .9, V, "HỎNG RỒI?", ""),
("Vậy mà chỉ hơn một giây sau, nó nằm trong lưới. Ở giữa hai thời điểm ấy, đã có một bàn tay can thiệp.", "Nhẹ", .5, V+": khung 476-500", "", "V1"),
]),
("3e. Bàn tay vô hình", "Ai kéo bóng trở lại?", [
("Bàn tay ấy đang ở ngay quanh bạn. Không khí.", "Nhấn", .8, M, "KHÔNG KHÍ", "P5"),
("Bóng lao tới, gió tạt ngược lại, chảy qua hai bên quả bóng.", "Nhẹ", .4, M+": dòng khí nhìn từ trên", "", "P5"),
("Nhưng bóng đang xoay. Mặt bóng xoay kéo theo gió, và hất gió lệch về một bên.", "Nhẹ", .5, M+": dòng khí bị lệch", "Hất gió sang trái", "P5"),
("Bóng hất gió sang trái, thì gió, đẩy bóng sang phải. Người ta gọi đó là hiệu ứng <en>Magnus</en>.", "Nhẹ", .5, M+": mũi tên lực", "HIỆU ỨNG MAGNUS", "P5"),
("Bạn từng thấy lực này rồi. Ngồi xe máy, chìa bàn tay ra, nghiêng một chút. Tay bạn tự trôi đi.", "Nhẹ", .5, M+": bàn tay trong gió", "", ""),
("Khác một chút: bàn tay nghiêng vì hình dáng, còn quả bóng, vì nó xoay. Nhưng cái cách gió đẩy lại, thì giống nhau.", "Nhẹ", .5, M+": bàn tay và quả bóng", "", "P5"),
("Lực ấy mạnh cỡ nào? Theo mô hình, lúc đầu bằng khoảng sáu phần mười, chính trọng lượng quả bóng.", "Nhẹ", .5, M+": hai mũi tên theo tỉ lệ", "chừng 0,6 lần trọng lượng", "M1"),
("Nói cách khác, với quả bóng này, bên phải cũng hơi giống bên dưới. Nó rơi xuống, và rơi cả sang ngang.", "Nhấn", .6, M+": rơi hai hướng", "RƠI SANG NGANG", ""),
("Và đã là rơi, thì phải theo một quy luật rất lạ. Lúc đầu chậm, về sau mới nhanh.", "Nhẹ", .5, M, "", "M2"),
("Hai phần mười giây đầu tiên, bóng lệch khỏi hướng cũ, được bao nhiêu? Mười hai xăng-ti-mét.", "Nhẹ", .5, M+": bản đồ, vạch lệch", "0,2 s: 12 cm", "M1"),
("Chưa bằng bề ngang quả bóng. Mắt thường, gần như không thấy.", "Nhẹ", .5, M, "Bóng rộng 22 cm", "L1"),
("Bốn phần mười giây: hơn bốn mươi xăng-ti-mét. Tám phần mười giây: một mét rưỡi.", "Nhẹ", .5, M+": bản đồ, vạch lệch", "0,4 s: 43 cm; 0,8 s: 1,5 m", "M1"),
("Bạn thấy không? Thời gian gấp đôi, mà độ lệch gần gấp bốn.", "Nhấn", .6, M+": cột so sánh", "x2 thời gian, gần x4 độ lệch", "M1 M2"),
("Vì thế, cú cong nào cũng để dành phần hay nhất, cho đoạn cuối.", "Nhẹ", .6, M, "", ""),
("Tới vạch cầu môn, bóng đã rời đường cũ, gần ba mét. Vừa đủ để lách vào trong cột.", "Nhẹ", .6, M+": bản đồ, trọn đường", "gần 3 m", "M1"),
("Phải gần nửa giây sau cú sút, hướng bay của nó mới lọt vào trong khung thành. Nửa giây ấy, có một người, đang nhìn.", "Nhấn", .7, M+": bản đồ, thủ môn", "gần 0,5 s", "M1"),
]),
("3f. Người gác đền", "Thủ môn đã thấy gì?", [
("Thủ môn Iran, <en>Alireza Beiranvand</en>. Cao một mét chín hai.", "Nhẹ", .4, V+": góc rộng 112, khoanh thủ môn", "BEIRANVAND, 1,92 m", "T5"),
("Lúc bóng rời chân, anh ấy đứng lệch về cột gần. Đúng bài: che góc gần, nơi cú sút có thể tới nhanh nhất.", "Nhẹ", .5, V+": góc rộng 110", "Lệch về cột gần", "V1 M1"),
("Còn chỗ bóng sẽ tới, cách anh ấy chừng bốn mét.", "Nhẹ", .5, M+": khung thành nhìn thẳng", "chừng 4 m", "M1"),
("Toàn bộ thời gian bóng bay, chỉ khoảng một phẩy hai giây.", "Nhẹ", .8, M+": thanh thời gian", "1,2 s", "M1"),
("Bốn mét, trong một phẩy hai giây. Đủ không? Nếu bật đi ngay từ đầu, thì cũng còn cửa.", "Nhẹ", .5, M+": thanh thời gian", "", ""),
("Vậy hãy nhìn chân anh ấy.", "Nhấn", .6, V+": khung 110-120, phóng vào chân", "", "V1"),
("Bóng đã bay rồi. Mà hai chân ấy, gần như vẫn ở nguyên chỗ cũ.", "Nhẹ", .5, V+": khung 110-120", "VẪN ĐỨNG", "V1 M1"),
("Phải tới khoảng sáu phần mười giây, tức là nửa quãng bay, anh ấy mới bước về phía cột xa.", "Nhấn", .7, V+": khung 122-126", "chừng 0,6 s", "V1 M1"),
("Lúc này, chỉ còn lại hơn nửa giây. Mà bốn mét, thì vẫn còn nguyên đấy.", "Nhẹ", .5, M+": thanh thời gian còn lại", "còn hơn 0,5 s", "M1"),
("Muốn kịp, từ đứng yên, anh ấy phải lao đi nhanh ngang với <en>Quaresma</en>, lúc đang chạy nước rút.", "Nhẹ", .6, M+": hai thanh tốc độ", "4 m trong 0,55 s: hơn 7 m/s", "M1"),
("Anh ấy đã nghĩ gì? Chúng tôi không biết. Không máy quay nào quay được, điều ở trong đầu.", "Nhẹ", .5, V+": khung 124", "", ""),
("Nhưng có một thí nghiệm, làm với chính các thủ môn và cầu thủ chuyên nghiệp, ở những câu lạc bộ như <en>AC Milan</en>.", "Nhẹ", .4, M+": kính thực tế ảo", "20 cầu thủ, 9 thủ môn (2006)", "P6"),
("Người ta cho họ đeo kính thực tế ảo, xem những quả đá phạt cong, rồi đoán bóng sẽ tới đâu.", "Nhẹ", .5, M+": đường cong và phỏng đoán", "", "P6"),
("Kết luận: mắt người rất kém, khi phải nhận ra một thứ đang đổi hướng dần dần. Kể cả mắt của dân chuyên.", "Nhẹ", .5, M, "Mắt kém nhận ra gia tốc", "P6 P7"),
("Một nghiên cứu sau đó còn thấy, tay thủ môn hay lệch về phía hướng bay ban đầu của bóng. Tức là, phía sai.", "Nhẹ", .6, M+": khung thành", "Lệch về HƯỚNG BAN ĐẦU", "P7"),
("Mà hướng ban đầu của quả này, bạn nhớ không? Ra ngoài cột. Và vọt xà.", "Nhấn", .8, V+": khung 618", "RA NGOÀI, VỌT XÀ", "M1"),
("Đây, có lẽ là câu trả lời cho câu đố lúc nãy. Người nhìn sai chỗ, là tất cả chúng ta. Kể cả người giỏi nhất, đang đeo găng.", "Nhấn", .7, V+": khung 124-128", "TẤT CẢ CHÚNG TA", ""),
("Dù vậy, anh ấy vẫn bay. Duỗi hết người, và bàn tay thì tới thật.", "Nhẹ", .4, V+": góc rộng 128-136", "", "V1"),
("Chỉ là, tới nơi, thì bóng vừa đi qua.", "Nhấn", .8, V+": khung 620-626", "Găng tay ở ngay sau bóng", "V1"),
]),
("3g. Rơi qua xà", "Còn chiều cao thì sao?", [
("Khoan, chúng ta còn nợ một chuyện. Lúc nãy, bóng cao hơn xà ngang cơ mà?", "Nhẹ", .5, V+": khung 446", "", "V1"),
("Theo mô hình, chỗ cao nhất, bóng lên tới hai phẩy tám mét. Xà ngang, chỉ có hai phẩy bốn bốn.", "Nhẹ", .5, M+": mặt cắt đứng", "2,8 m; xà 2,44 m", "M1 L1"),
("Và nó ở trên mức ấy, suốt hơn nửa giây.", "Nhẹ", .5, M+": mặt cắt đứng, đoạn trên xà", "hơn 0,5 s", "M1"),
("Nếu không có trọng lực, nó cứ thế bay lên khán đài. Trái đất, là người thứ hai can thiệp vào cú sút này.", "Nhẹ", .5, M+": mặt cắt đứng, đường thẳng đi lên", "KHÔNG TRỌNG LỰC", "M1"),
("Nhưng đỉnh của đường bay, nằm ở phía trước khung thành, còn cách chừng bảy mét. Bảy mét cuối, là để rơi.", "Nhẹ", .5, M+": mặt cắt đứng, bảy mét cuối", "Rơi trong 7 m cuối", "M1"),
("Tới vạch, bóng còn cao khoảng hai mét. Dưới xà, chừng hai gang tay.", "Nhẹ", .5, M+": mặt cắt đứng", "chừng 2 m", "M1"),
("Xem lại từ sau lưng. Trên xà. Vẫn trên xà. Rồi, chui xuống.", "Nhấn", .9, V+": khung 432, 446, 462", "TRÊN XÀ, TRÊN XÀ, CHUI XUỐNG", "V1"),
("Lúc bóng còn ở trên xà, khán giả phía sau, có người đã giơ tay lên rồi. Chẳng biết họ đoán vào, hay đoán ra.", "Nhẹ", .5, V+": khung 446-456, khán đài", "", "V1"),
("Một quả bóng, sửa cả hai lỗi của mình, trong cùng một lúc.", "Nhẹ", .5, V+": khung 462-470", "", ""),
("Cột dọc thì nhờ cú xoáy. Xà ngang thì nhờ trái đất.", "Nhẹ", .6, M, "XOÁY và TRỌNG LỰC", ""),
("Và điểm rơi cuối cùng, cách cột xa hơn một mét, dưới xà chừng bốn mươi xăng-ti-mét. Góc mà chẳng thủ môn nào thích.", "Nhẹ", .6, M+": khung thành nhìn thẳng", "hơn 1 m; chừng 0,4 m", "M1"),
]),
("3h. Nếu sai một chút", "Cú này khó tới mức nào?", [
("Nghe thì có vẻ dễ. Cứ xoáy lên, rồi để không khí lo. Vậy ta thử phá nó một chút.", "Nhẹ", .5, V+": khung 529", "THỬ NẾU...", ""),
("Mô hình của chúng tôi cho phép sút lại, bao nhiêu lần cũng được. Mỗi lần, chỉ đổi đúng một thứ.", "Nhẹ", .5, M+": bản đồ sân", "Mỗi lần đổi một thứ", "M1"),
("Lần một. Giữ nguyên tất cả, nhưng bỏ hết cú xoáy ngang. Bóng đi ra ngoài, hơn ba mét.", "Nhẹ", .5, M+": bản đồ sân, đường không xoáy", "Không xoáy: RA NGOÀI", "M1"),
("Lần hai. Chỉ xoáy một nửa. Vẫn ra ngoài, hơn nửa mét.", "Nhẹ", .5, M+": bản đồ sân, đường nửa xoáy", "Nửa xoáy: RA NGOÀI", "M1"),
("Lần ba. Xoáy đủ, nhưng hướng sút lệch ra thêm ba độ. Bằng nửa vạch phút trên đồng hồ. Ra ngoài.", "Nhẹ", .5, M+": bản đồ sân, lệch 3 độ", "Lệch 3 độ: RA NGOÀI", "M1"),
("Lần bốn. Sút mạnh hơn một chút, chỉ năm phần trăm. Bóng đập xà.", "Nhấn", .7, M+": mặt cắt đứng", "Mạnh hơn 5%: ĐẬP XÀ", "M1"),
("Còn sút nhẹ hơn? Bóng vẫn vào. Nhưng thấp hơn, tới chậm hơn, và thủ môn sẽ có thêm một cơ hội.", "Nhẹ", .5, M+": mặt cắt đứng, sút nhẹ", "Nhẹ hơn 5%: VÀO, nhưng thấp", "M1"),
("Thử đủ rồi, mới thấy cái khe mà quả bóng chui qua, hẹp tới mức nào. Lệch ra ngoài hai độ, còn vào. Ba độ, là hết.", "Nhẹ", .5, M+": bản đồ sân, quạt hướng sút", "KHE HẸP", "M1"),
("Anh phải đúng cùng lúc cả ba thứ: xoáy, hướng, và lực. Trong một cú chạm, khi đang chạy, và có người kèm bên sườn.", "Nhẹ", .5, V+": khung 527-538", "XOÁY + HƯỚNG + LỰC", ""),
("Vậy có đáng không? Sao không tập chân trái cho rồi?", "Nhẹ", .6, V, "", ""),
("Từng có người nói đúng như thế. Rằng anh dùng má ngoài, chỉ để giấu một cái chân trái yếu.", "Nhẹ", .5, V+": cận mặt 190-249", "GIẤU CHÂN TRÁI?", "T3"),
("Còn <en>Quaresma</en> thì nói: cú này, khiến hậu vệ khó đối phó hơn nhiều.", "Nhẹ", .5, V+": cận mặt", "Khó cho hậu vệ hơn", "T3"),
("Bạn tin bên nào? Tôi nghĩ, có khi cả hai đều đúng.", "Nhẹ", .6, V, "CẢ HAI?", ""),
("Có thể nó bắt đầu, từ một điểm yếu. Nhưng một điểm yếu, được tập đủ lâu, thì người ta gọi nó bằng một cái tên khác.", "Nhấn", .7, V+": ăn mừng 250-300", "", ""),
("Tuyệt chiêu.", "Nhấn", .9, V+": khung 538", "TUYỆT CHIÊU", ""),
]),
("4. Kết", "Trả lời câu hỏi ở hook", [
("Trở lại câu hỏi đầu tiên. Bóng rời chân đã hướng ra ngoài. Vậy ai đã kéo nó trở lại?", "Nhẹ", 1.2, V+": tấm ảnh mở ra", "AI KÉO NÓ TRỞ LẠI?", ""),
("Không khí. Nhưng là không khí, làm việc cho anh.", "Nhấn", .9, V+": đường cong", "KHÔNG KHÍ", ""),
("Anh không sút vào khung thành. Anh sút ra ngoài, kèm theo một lời dặn, viết bằng cú xoáy: nhớ vòng về.", "Nhẹ", .7, V+": khung 538", "NHỚ VÒNG VỀ", ""),
("Đứng ở góc của chân trái. Mượn cú xoáy bằng má ngoài chân phải. Rồi để không khí, và trái đất, làm nốt phần còn lại.", "Nhẹ", .6, M+": ba bước", "GÓC, XOÁY, VÒNG VỀ", ""),
("Còn câu đố lúc nãy? Nhà ảo thuật không giấu gì cả. Quả bóng đi ra ngoài, ngay trước mắt mọi người. Chỉ là, chưa ai xem hết trò diễn.", "Nhẹ", .6, V+": khung 618", "", ""),
("Nói cho công bằng. Khoảng cách, tốc độ và đường cong ở đây, đo từ hình truyền hình, nên chỉ gần đúng. Còn anh nghĩ gì lúc ấy, thì chỉ anh biết.", "Nhẹ", .6, V, "ĐO TỪ HÌNH, MÔ HÌNH, CÓ NGUỒN", "M1"),
("Giờ thì xem lại nhé. Lần này, đừng nhìn bàn chân. Hãy nhìn khoảng trống, bên ngoài cột dọc.", "Nhấn", .5, V+": khung 618", "NHÌN NGOÀI CỘT DỌC", ""),
("...", "Lặng", 11.0, V+": xem lại, sau lưng rồi phía khung thành", "Không chú thích", "V1"),
("Trận ấy kết thúc một đều. Iran gỡ hòa bằng phạt đền, trong những phút bù giờ.", "Nhẹ", .4, V+": ăn mừng", "Iran 1-1 Bồ Đào Nha", "T1"),
("Bồ Đào Nha đi tiếp. Còn <en>Quaresma</en>, ba mươi tư tuổi, khi ấy trở thành cầu thủ lớn tuổi nhất của họ, ghi bàn ở World Cup.", "Nhẹ", .5, V+": ăn mừng", "34 tuổi 272 ngày", "T2"),
("Người ta đến sân để xem phép thuật. Còn anh, chỉ mang theo mép ngoài, của một chiếc giày.", "Nhấn", .7, V+": khung 538", "", ""),
]),
("5. Liên hệ", "Cùng nguyên lý, ngoài sân cỏ", [
("Ngoài biển, có những con tàu trông rất lạ. Trên boong không có buồm, mà dựng mấy cây cột tròn, khổng lồ.", "Nhẹ", .4, M+": tàu cánh quạt trụ", "TÀU ROTOR", "R1"),
("Cột quay tít. Gió thổi ngang qua. Và con tàu, được đẩy đi tới.", "Nhẹ", .5, M+": gió và lực đẩy", "", "R1"),
("Không phải cột đẩy nước. Mà là gió, bị cột xoay hất lệch đi, rồi đẩy ngược lại cả con tàu.", "Nhẹ", .5, M+": gió và lực đẩy", "", "R1"),
("Người Đức chạy thử nó, từ những năm một nghìn chín trăm hai mươi. Cùng một lực, với quả bóng của <en>Quaresma</en>.", "Nhẹ", .6, M+": tàu và quả bóng", "Cùng hiệu ứng Magnus", "R1"),
("Còn trên bờ, tôi cứ nghĩ mãi về nửa giây đầu tiên ấy. Cái lúc, mà ai cũng tưởng là hỏng.", "Nhẹ", .5, V+": góc rộng 104-118", "", ""),
("Ba mươi tư tuổi, mới lần đầu đá chính ở World Cup. Nhìn từ xa, sự nghiệp ấy, cũng giống một cú sút lệch.", "Nhẹ", .6, V+": cận mặt", "", "T2"),
("Nhưng có những đường đi, không vào thẳng. Đừng vội kêu là hỏng, khi nó còn đang xoáy.", "Nhấn", .8, V+": ăn mừng", "ĐỪNG VỘI KÊU HỎNG", ""),
("Theo bạn, có cú má ngoài nào, đẹp hơn cú này không? Kể cho chúng tôi, ở phần bình luận nhé.", "Nhẹ", .6, V+": khung 538", "", ""),
("Bạn muốn giải mã bàn thắng nào tiếp theo? Hẹn gặp lại, ở Giải Phẫu Bàn Thắng.", "Nhẹ", .6, "Màn kết kênh", "Tên kênh", ""),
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
head = f"""# Kịch bản: Ai đã kéo bóng trở lại?

Bàn thắng của Ricardo Quaresma, Iran 1-1 Bồ Đào Nha, 25/06/2018. Giọng Trúc Ly, tốc độ chung {BASE}.

- **Thời lượng ước tính:** {mmss(t)} ({syl} âm tiết, {len(lines)} dòng). Đo lại sau khi có giọng đọc.
- **Câu hỏi:** Bóng rời chân đã hướng ra ngoài cột, ai kéo nó trở lại?
- **Trả lời:** Không khí, nhờ cú xoáy từ má ngoài chân phải, cùng chiều với má trong chân trái.
- **Mã nguồn:** xem `research/source-ledger.csv`. File này được sinh từ `build-script.py`, hãy sửa ở đó.
"""
(D/"lines.json").write_text(json.dumps(lines, ensure_ascii=False, indent=1)+"\n", "utf8")
(D/"voiceover.md").write_text(head+"\n"+"\n\n".join(md)+"\n", "utf8")
(D/"voiceover.txt").write_text("\n".join(txt).strip()+"\n", "utf8")
print(mmss(t), syl, "âm tiết", len(lines), "dòng", {b: sum(l["beat"]==b for l in lines) for b in TEMPO})
