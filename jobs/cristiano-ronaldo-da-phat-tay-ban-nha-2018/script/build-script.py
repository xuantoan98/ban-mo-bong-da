"""Nguồn duy nhất của lời dẫn. Sinh lines.json (cho giọng đọc và dựng hình), voiceover.md, voiceover.txt.
Từ và tên nước ngoài trong lời đọc bọc <en>...</en> để VieNeu đọc theo âm tiếng Anh; chữ sạch nằm ở narration, bản có thẻ ở speech.
Chạy: python3 jobs/cristiano-ronaldo-da-phat-tay-ban-nha-2018/script/build-script.py"""
import json, re
from pathlib import Path
D = Path(__file__).resolve().parent
TEMPO = {"Nhẹ": 1.0, "Dồn": 1.05, "Nhấn": 0.92, "Lặng": 0.92}
BASE = 1.25
V, M = "Video thực", "Mô phỏng"
# (tên phần, câu hỏi đang mở, [(lời, nhịp, nghỉ sau, hình, chú thích/bằng chứng, nguồn)])
S = [
("1. Hook", "Vì sao De Gea có cả một giây mà không bay người?", [
("<en>Cristiano Ronaldo</en>! Siêu phẩm của số bảy.", "Nhấn", 1.5, "mẫu 2: số 7 khổng lồ", "CRISTIANO RONALDO! SIÊU PHẨM CỦA SỐ 7", "V1"),
("Hãy nhìn pha bóng này, và cảm nhận.", "Nhẹ", .15, "góc rộng", "", "V1"),
("...", "Lặng", 7.9, "trọn bàn thắng, bóng vào lưới, ăn mừng", "", "V1"),
("Khoan. Tua lại. Dừng ở đây.", "Lặng", .6, "tua ngược tới khung 538", "", "V1"),
("Lần này, đừng nhìn số bảy. Hãy nhìn người áo xanh, trong khung thành.", "Nhẹ", .6, "khung 538, De Gea", "DE GEA", "V1"),
("<en>David De Gea</en>. Quả bóng bay về phía anh ấy, trọn một giây. Vậy mà anh ấy, không hề bay người.", "Nhấn", .8, "khung 538, găng tay", "KHÔNG BAY NGƯỜI", "V1 M1"),
("Vì sao một trong những thủ môn hay nhất thế giới, lại chỉ biết đứng nhìn?", "Nhấn", .9, "khung 544", "VÌ SAO CHỈ ĐỨNG NHÌN?", ""),
("Siêu phẩm của số bảy ư? Đúng vậy. Vì suốt gần hết một giây ấy, anh cho cả sân xem, một cú sút hỏng.", "Nhấn", .5, "góc sau lưng 334", "MỘT CÚ SÚT HỎNG?", "M1"),
("Hãy cùng Giải Phẫu Bàn Thắng, đưa siêu phẩm này lên bàn mổ nhé.", "Nhẹ", .5, "tấm ảnh trên bàn mổ", "Tên kênh", ""),
]),
("2. Lời dẫn", "Ai đang trốn, ai đang tìm?", [
("Thành phố <en>Sochi</en>, mùa hè hai nghìn không trăm mười tám. Trận mở màn của hai người hàng xóm: Bồ Đào Nha, và Tây Ban Nha.", "Nhẹ", .5, "góc rộng 23-60", "SOCHI, 15/06/2018", "S3"),
("Phút tám mươi tám. Tây Ban Nha đang dẫn, ba hai. Bồ Đào Nha được một quả đá phạt.", "Nhẹ", .5, "góc rộng", "Phút 88, 2-3", "S3"),
("Người đứng sau quả bóng, đã ghi cả hai bàn cho đội mình. Ba mươi ba tuổi.", "Nhẹ", .5, "cận mặt 0-22", "33 tuổi, 2 bàn", "S3"),
("Ở Tây Ban Nha, người ta gọi anh bằng một cái tên rất lạ. <en>El Bicho</en>. Con Bọ.", "Nhẹ", .6, "cận mặt", "EL BICHO: CON BỌ", "S7"),
("Một bình luận viên bên ấy đặt ra nó. Vì sao lại là con bọ, thì ông chưa từng giải thích rõ. Đêm nay, Con Bọ quay về, đốt chính họ.", "Nhẹ", .6, "Ronaldo trong góc sau lưng", "", "S7"),
("Còn người gác đền, vừa có một mùa giải rực rỡ. Mười tám trận sạch lưới, găng tay vàng của giải Ngoại hạng Anh.", "Nhẹ", .5, "De Gea khung 538", "18 trận sạch lưới 2017-18", "S8"),
("Nhưng cuối hiệp một, anh ấy vừa để một cú sút của <en>Ronaldo</en>, tuột khỏi tay, lăn vào lưới. Đêm ấy, có một món nợ đang treo.", "Nhẹ", .6, "De Gea góc rộng", "Phút 44: tuột tay", "S9"),
("Trò chơi sắp tới, trẻ con nào cũng biết. Trốn tìm. Quả bóng đi trốn. Và <en>De Gea</en>, là người đi tìm.", "Nhấn", .6, "góc rộng 98", "TRỐN TÌM", ""),
("Nó sẽ trốn ba lần. Bạn đếm cùng chúng tôi nhé.", "Nhẹ", .6, "góc rộng 98", "TRỐN 3 LẦN", ""),
]),
("3a. Bản hợp đồng", "Sao De Gea lại đứng lệch thế kia?", [
("Trước hết, đo mặt sân đã. Quả bóng nằm cách giữa khung thành, khoảng hai mươi ba mét. Hơn gấp đôi, một quả phạt đền.", "Nhẹ", .5, "góc rộng 98, đường đo", "23 m", "M1"),
("Nó lại còn nằm chếch: lệch ra ngoài cả cột dọc, chừng bảy mươi phân.", "Nhẹ", .5, "bản đồ sân", "lệch 0,7 m", "M1"),
("Những số này, chúng tôi tính ngược từ vạch sân và khung thành, vì chúng có kích thước theo luật. Nên chỉ gần đúng, có thể lệch vài chục phân.", "Nhẹ", .5, "vạch sân sáng lên", "Vòng cấm 16,5 m; khung thành 7,32 m", "M1"),
("Trước mặt anh, là hàng rào. Từ ngoài vào: <en>Busquets</en>, <en>Pique</en>, <en>Aspas</en>, và <en>Isco</en>. Bốn người, vai kề vai.", "Nhẹ", .5, "góc sau lưng 286", "5, 3, 17, 22", "V1"),
("Bạn nghĩ hàng rào sinh ra để chặn bóng? Mới đúng một nửa. Việc chính của nó, là chia đôi khung thành.", "Nhẹ", .5, "bản đồ sân", "CHIA KHUNG THÀNH", ""),
("Kẻ hai đường thẳng, từ quả bóng, qua hai mép hàng rào. Mọi cú sút thẳng và thấp ở giữa hai đường ấy, đều đập vào người.", "Nhẹ", .5, "bản đồ sân, vùng che", "VÙNG BỊ CHE", "M1"),
("Vùng ấy phủ kín cột gần, rồi lấn quá nửa khung thành. Chừng bảy phần mười.", "Nhẹ", .5, "bản đồ sân", "chừng 7/10 khung thành", "M1"),
("Chỉ còn hở chừng hai mét, ở phía cột xa. Nếu bạn là thủ môn, bạn đứng đâu?", "Nhẹ", 1.2, "bản đồ sân, khoảng hở", "BẠN ĐỨNG ĐÂU?", "M1"),
("Đúng rồi. <en>De Gea</en> đứng lệch khỏi chính giữa, một mét rưỡi, về phía cột xa. Theo phép đo của chúng tôi, gần như ngay mép vùng bị che.", "Nhấn", .6, "bản đồ sân, De Gea", "lệch 1,5 m", "M1"),
("Anh ấy không đứng sai. Đây là một bản hợp đồng. Hàng rào lo cột gần. Thủ môn lo cột xa.", "Nhẹ", .5, "góc rộng 98", "HỢP ĐỒNG", ""),
("Đứng ở mép ấy, còn được thêm một thứ. Từ đây, mắt anh ấy vừa đủ lách qua hàng rào, để thấy quả bóng, lúc nó còn nằm yên.", "Nhẹ", .5, "bản đồ sân, đường ngắm", "Vừa đủ thấy bóng", "M1"),
("Hợp đồng đẹp thật. Chỉ thiếu một điều khoản. Lỡ như quả bóng, vòng ra ngoài hàng rào thì sao?", "Nhẹ", .6, "bản đồ sân, đường cong mờ", "THIẾU MỘT ĐIỀU KHOẢN", ""),
("Thì chỗ nó tới, sẽ cách <en>De Gea</en>, hơn bốn mét.", "Nhấn", .8, "khung thành nhìn thẳng", "hơn 4 m", "M1"),
]),
("3b. Chưa tới một phần trăm giây", "Phải sút thế nào để bóng biết trốn?", [
("Con Bọ đứng dạng hai chân, buông hai tay. Cách quả bóng, bốn mét rưỡi.", "Nhẹ", .5, "góc rộng 30, Ronaldo", "4,5 m", "M1"),
("Rồi anh đi bốn bước. Bước đầu, chừng sáu mươi phân. Bước hai, gần chín mươi. Bước ba, hơn một mét. Bước bốn, một phẩy bảy mét.", "Nhẹ", .5, "góc rộng 50-97, vết chân", "0,6 - 0,9 - 1,05 - 1,7 m", "M1"),
("Bước sau, luôn dài hơn bước trước. Như một chiếc máy bay, chạy đà trên đường băng.", "Nhẹ", .5, "bản đồ vết chân", "", "M1"),
("Bước cuối dài như thế để làm gì? Để hông ngả ra sau, và chân phải, có cả một vòng cung mà vung.", "Nhẹ", .5, "khung 286-292", "", "V1"),
("Bàn chân quét tới, cỡ tám mươi cây số một giờ. Theo khung hình góc rộng, nên bạn cứ coi là ước chừng.", "Nhẹ", .5, "góc rộng 96-99", "chừng 80 km/h", "M1"),
("Và chạm.", "Nhấn", .8, "khung 292, viền neon", "CHẠM", "V1"),
("Chân ở cùng quả bóng được bao lâu? Các nghiên cứu quay hàng nghìn hình một giây trả lời: chưa tới, một phần trăm giây.", "Nhẹ", .7, "khung 292", "chừng 0,009 s", "S10"),
("Ít hay nhiều? Bạn chớp mắt một cái, là đủ chỗ cho hơn mười cú chạm như vậy.", "Nhẹ", .6, "thanh so sánh chớp mắt", "Chớp mắt: hơn 0,1 s", "S10"),
("Trong ngần ấy, quả bóng từ nằm yên, vọt lên khoảng một trăm cây số một giờ.", "Nhẹ", .5, "đồng hồ tốc độ", "0 lên chừng 100 km/h", "M1"),
("Muốn vậy, chân anh phải ép vào nó một lực trung bình, hơn một nghìn ba trăm niu-tơn. Cỡ sức nặng, của một chiếc xe tay ga.", "Nhẹ", .6, "bóng và xe máy", "0,437 kg x 28 m/s : 0,009 s", "M1 S10"),
("Đặt một chiếc xe tay ga lên quả bóng, rồi nhấc ra, trước khi bạn kịp chớp mắt. Đại khái là như thế.", "Nhẹ", .5, "bóng và xe máy", "", ""),
("Nhưng lạ nhất, là anh không ép vào chính giữa. Má trong bàn chân miết lệch, nên quả bóng, vừa bay vừa xoay.", "Nhẹ", .5, "bóng nhìn từ trên", "LỆCH TÂM", "S1"),
("Mà <en>Ronaldo</en>, thì nổi tiếng vì điều ngược lại. Bóng gần như không xoay, bay chao đảo.", "Nhẹ", .5, "hai quả bóng", "KIỂU QUEN: gần như không xoáy", "S11"),
("Nổi tiếng tới mức, từng có một báo cáo ở hội nghị vật lý Mỹ, bàn riêng về kiểu sút ấy, và để tên anh ngay trên tựa.", "Nhẹ", .5, "tựa báo cáo", "APS, 2012", "S11"),
("Đêm nay, anh cất nó đi. Anh chọn xoáy. Một kỹ sư mô phỏng cú này, ước lượng bằng mắt, chừng năm vòng một giây.", "Nhẹ", .5, "bóng xoáy 5 vòng/giây", "chừng 5 vòng/giây (ước lượng)", "S1 S2"),
("Vì muốn đi trốn, thì phải biết rẽ.", "Nhấn", .8, "khung 292", "PHẢI BIẾT RẼ", ""),
]),
("3c. Lần trốn thứ nhất", "De Gea thấy bóng từ lúc nào?", [
("Bây giờ, bạn hãy đứng vào chỗ của <en>De Gea</en>.", "Nhẹ", .5, "khung 98, De Gea", "", "V1"),
("Quên máy quay truyền hình đi. Nó ở trên cao, nó thấy hết. Còn mắt anh ấy, chỉ cách mặt cỏ, hơn mét rưỡi.", "Nhẹ", .5, "mặt cắt đứng: mắt và hàng rào", "mắt cao chừng 1,65 m", "M1"),
("Nối một đường thẳng, từ mắt anh ấy, tới quả bóng. Lúc nãy, nó lướt sát mép hàng rào.", "Nhẹ", .5, "bản đồ sân, đường ngắm", "", "M1"),
("Rồi bóng rời chân, bay chếch ra phía ngoài. Và đường ngắm ấy, quét ngang lưng bốn người.", "Nhẹ", .5, "bản đồ sân, đường ngắm quét", "", "M1"),
("Qua <en>Isco</en>. Qua <en>Aspas</en>. Qua <en>Pique</en>. Rồi qua <en>Busquets</en>.", "Nhấn", .7, "bản đồ sân, sáng từng người", "ISCO, ASPAS, PIQUE, BUSQUETS", "M1"),
("Bóng đi lên, thì hàng rào cũng bật lên. Bóng dạt ra, thì vẫn còn một người nữa đứng đó. Cứ như họ, đang che cho nó.", "Nhẹ", .6, "góc sau lưng 300-318", "", "V1 M1"),
("Đây là lần trốn thứ nhất. Trốn sau lưng, chính đồng đội của người đi tìm.", "Nhấn", .8, "khung 312", "LẦN 1: SAU HÀNG RÀO", ""),
("Phải tới gần ba phần mười giây, bóng mới ló ra, ở phía bên kia.", "Nhẹ", .8, "bản đồ sân", "gần 0,3 s", "M1"),
("Ba phần mười giây, là ít hay nhiều?", "Nhẹ", .7, "đồng hồ", "0,3 s", ""),
("Lúc ấy, quả bóng đã bay hơn bảy mét. Gần một phần ba quãng đường, đi trong bóng tối.", "Nhẹ", .5, "bản đồ sân", "hơn 7 m, gần 1/3", "M1"),
("Đây là mô hình của chúng tôi thôi. Giữa bốn người, có thể vẫn còn khe hở. Nhưng chuyện hàng rào che mắt thủ môn, thì người ta đã đo rồi.", "Nhẹ", .5, "góc sau lưng 306", "Ước tính theo mô hình", "M1"),
("Một nhóm nghiên cứu đưa các thủ môn vào phòng thực tế ảo. Bắt đá phạt, lúc có hàng rào, lúc không.", "Nhẹ", .5, "phòng thực tế ảo", "10 thủ môn (PLOS ONE, 2020)", "S12"),
("Hàng rào che bóng, chừng hai phần mười giây. Và các thủ môn, khởi động chậm mất, bảy phần trăm giây.", "Nhẹ", .6, "thanh thời gian", "chậm 0,07 s", "S12"),
("Nghe chẳng đáng gì? Trong bảy phần trăm giây ấy, bóng của <en>Ronaldo</en>, đi gần hai mét.", "Nhấn", .6, "bản đồ, 2 m", "gần 2 m", "M1"),
("Với những quả bay đúng một giây, không có hàng rào, họ chạm được tám mươi mốt phần trăm. Có hàng rào, còn chưa tới sáu mươi chín.", "Nhẹ", .5, "hai cột", "81,5% và 68,7%", "S12"),
("Mà trong thí nghiệm, họ chỉ phải với, xa nhất là một mét rưỡi. <en>De Gea</en>, thì hơn bốn mét.", "Nhẹ", .6, "hai thanh khoảng cách", "1,5 m và hơn 4 m", "S12 M1"),
("Dù sao, bóng cũng ló ra rồi. Cuối cùng, <en>De Gea</en> đã tìm thấy nó. Và thứ anh ấy tìm thấy, là một cú sút hỏng.", "Nhấn", .8, "khung 318", "", ""),
]),
("3d. Lần trốn thứ hai", "Bóng đang bay đi đâu?", [
("Dừng đúng ở khoảnh khắc ấy. Nhìn từ sau lưng <en>Ronaldo</en>.", "Nhẹ", .4, "khung 326", "", "V1"),
("Bóng đang ở bên này. Còn cột dọc, ở bên kia.", "Nhấn", .8, "khung 326, cột và bóng", "NGOÀI CỘT", "V1"),
("Góc máy có thể đánh lừa mắt, nên chúng tôi tính lại trên mặt sân. Kéo dài hướng bay lúc đó, tới tận vạch.", "Nhẹ", .5, "bản đồ sân, hướng bay", "", "M1"),
("Trượt cột. Chừng một mét.", "Nhấn", .8, "bản đồ sân", "trượt chừng 1 m", "M1"),
("Còn lúc vừa rời chân, thì trượt tới hơn ba mét. Một cú sút, mà khán giả sau khung thành phải né.", "Nhẹ", .5, "bản đồ sân", "trượt hơn 3 m", "M1"),
("Hãy xem hướng bay ấy, như một chiếc kim. Cứ mỗi một phần mười giây, kim nhích vào một chút.", "Nhẹ", .4, "bản đồ sân, kim quét", "", "M1"),
("Ba mét. Hơn hai mét. Mét rưỡi. Chín mươi phân.", "Nhẹ", .5, "bản đồ sân, kim quét", "3,1 - 2,2 - 1,5 - 0,9 m", "M1"),
("Phải hơn nửa giây sau cú chạm, chiếc kim ấy, mới lần đầu tiên, chỉ vào trong khung thành.", "Nhấn", .7, "bản đồ sân", "hơn 0,5 s", "M1"),
("Còn chính quả bóng, thì ở ngoài đường kẻ cột dọc, suốt tám phần mười giây. Tám phần mười, của cả chuyến bay.", "Nhẹ", .6, "bản đồ sân, đoạn đỏ", "0,8 s trên 1 s", "M1"),
("Lần trốn thứ hai. Lần này, nó không trốn sau lưng ai cả. Nó trốn ngay giữa trời, sau một hướng đi sai.", "Nhấn", .8, "khung 334", "LẦN 2: SAU MỘT HƯỚNG ĐI SAI", ""),
("Vậy ai bẻ chiếc kim ấy vào? Bạn thử việc này ở nhà nhé. Mở vòi nước. Cầm lỏng một chiếc thìa, cho lưng thìa, chạm vào dòng nước.", "Nhẹ", .5, "vòi nước và thìa", "", "P1"),
("Bạn tưởng nước sẽ đẩy thìa văng ra. Nhưng không. Thìa, bị hút vào.", "Nhẹ", .6, "thìa bị kéo vào dòng nước", "BỊ HÚT VÀO", "P1"),
("Nước bám theo lưng thìa, rồi bị bẻ sang một bên. Và chiếc thìa, bị kéo về bên còn lại.", "Nhẹ", .5, "dòng nước bị bẻ", "", "P1"),
("Quả bóng xoáy, cũng bẻ luồng gió quanh mình như thế. Nó hất gió sang phải. Nên gió, đẩy nó sang trái. Về phía khung thành.", "Nhẹ", .5, "dòng khí quanh bóng", "HIỆU ỨNG MAGNUS", "P1"),
("Mạnh cỡ nào? Theo mô hình, lúc mới rời chân, lực đẩy ngang ấy, còn nhỉnh hơn cả trọng lượng quả bóng.", "Nhẹ", .5, "hai mũi tên lực", "chừng 1,2 lần trọng lượng", "M1"),
("Bỏ cú xoáy ngang đi, bóng ra ngoài cột, hơn ba mét. Có nó, bóng vào trong cột, chừng bảy mươi phân. Tổng cộng, nó bị bẻ đi, gần bốn mét.", "Nhẹ", .6, "bản đồ sân, hai đường", "gần 4 m", "M1 S1"),
("Hơn nửa bề ngang khung thành. Trong một giây.", "Nhấn", .7, "khung thành nhìn thẳng", "4 m trên 7,32 m", "M1"),
("Nhưng khoan. Sao phải khổ thế? Sao anh không nhắm thẳng vào góc ấy, ngay từ đầu?", "Nhẹ", .7, "khung 292", "SAO KHÔNG SÚT THẲNG?", ""),
]),
("3e. Đường vòng", "Sao không sút thẳng?", [
("Chúng tôi cho mô hình sút thử. Vẫn tốc độ ấy, vẫn vào đúng điểm ấy. Chỉ bỏ, cú xoáy ngang.", "Nhẹ", .5, "bản đồ sân, đường thẳng", "", "M1"),
("Đường thẳng này, đi ngang qua hàng rào, ở đúng chỗ <en>Pique</en> và <en>Busquets</en>.", "Nhẹ", .5, "bản đồ sân, phóng vào hàng rào", "", "M1"),
("Cao từ một mét chín, tới hai mét tư, tùy cú sút chúc xuống nhiều hay ít. Mà <en>Pique</en> cao hơn mét chín, và đang bật nhảy.", "Nhẹ", .5, "hàng rào nhìn thẳng", "1,9 tới 2,4 m", "M1"),
("Tức là, có khả năng rất lớn, nó sẽ gặp một cái trán.", "Nhấn", .7, "hàng rào nhìn thẳng", "CỐP", "M1"),
("Còn đường bóng thật? Lúc ngang hàng rào, nó cách <en>Busquets</en> chừng bảy mươi phân về phía ngoài. Và cao hai mét tư.", "Nhẹ", .6, "hàng rào nhìn thẳng", "0,7 m; 2,4 m", "M1"),
("Không xuyên qua ai. Không nhảy qua ai. Nó đi vòng, sát mang tai người cuối cùng.", "Nhấn", .6, "khung 318-326", "ĐI VÒNG", "V1"),
("Qua khỏi hàng rào, nó vẫn còn lên. Lên tới chừng ba mét. Cao hơn xà ngang, hơn nửa mét.", "Nhẹ", .5, "mặt cắt đứng", "3 m; xà 2,44 m", "M1"),
("Rồi nó rơi. Trong bốn phần mười giây cuối, nó rơi chừng chín mươi phân.", "Nhẹ", .5, "mặt cắt đứng", "chừng 0,9 m trong 0,4 s", "M1"),
("Một viên đá thả từ tay bạn, trong ngần ấy thời gian, chỉ rơi được tám mươi phân. Nghĩa là, có thêm một bàn tay nữa, ấn quả bóng xuống.", "Nhẹ", .5, "viên đá và quả bóng", "đá: 0,8 m", "M1"),
("Vẫn là không khí. Cú xoáy hơi nghiêng, nên nó vừa kéo bóng sang trái, vừa chúc bóng xuống. Đấy là mô hình nói vậy.", "Nhẹ", .5, "bóng và hai mũi tên", "Theo mô hình", "M1"),
("Đi vòng, thì mất thêm được gì không? Hầu như không. So với đường thẳng, nó chỉ tới chậm hơn, chừng một phần trăm giây.", "Nhẹ", .5, "hai đường, hai đồng hồ", "1,00 s và 0,99 s", "M1"),
("Vòng qua được hàng rào. Giấu được hướng đi. Mà không mất thêm giờ. Món hời.", "Nhẹ", .6, "góc sau lưng 340-366", "MÓN HỜI", ""),
("Mà giờ, mới là chỗ nó trốn kỹ nhất.", "Nhấn", .8, "khung 366", "LẦN 3?", ""),
]),
("3f. Lần trốn thứ ba", "Một giây là ít hay nhiều?", [
("Từ chân <en>Ronaldo</en>, tới vạch cầu môn: khoảng một giây.", "Nhẹ", .8, "đồng hồ 1 giây thật", "1,0 s", "M1"),
("Một giây, là ít hay nhiều?", "Nhẹ", .7, "đồng hồ", "ÍT HAY NHIỀU?", ""),
("Thả một quả cam, từ cửa sổ cao gần năm mét. Nó chạm đất, thì bóng cũng vừa vào lưới.", "Nhẹ", .5, "quả cam rơi, đúng thời gian thật", "4,9 m trong 1 s", "M1"),
("Còn với một thủ môn? Ở trung tâm tập luyện của <en>Ajax</en>, người ta đo mười thủ môn trẻ, của các đội bóng chuyên nghiệp Hà Lan.", "Nhẹ", .5, "phòng thí nghiệm", "10 thủ môn (Ibrahim, 2019)", "S13"),
("Một quả bóng treo sẵn, cao một mét chín. Đèn sáng lên, thì bay người, chạm vào nó.", "Nhẹ", .5, "thủ môn bay người", "bóng treo cao 1,9 m", "S13"),
("Quả bóng ấy không xoáy. Không ai che. Nó còn chẳng thèm bay. Tính từ lúc người bắt đầu nhúc nhích, tư thế nhanh nhất, mất bao lâu?", "Nhẹ", 1.2, "thanh thời gian", "?", ""),
("Một phẩy không năm giây.", "Nhấn", 1.0, "hai thanh thời gian", "1,05 s", "S13"),
("Còn bóng của <en>Ronaldo</en>, bay hết một giây.", "Nhấn", 1.0, "hai thanh thời gian", "1,0 s", "M1"),
("Bạn thấy điều vô lý chưa? Giả sử <en>De Gea</en> biết hết. Biết góc nào, biết cao bao nhiêu. Và bật đi, đúng lúc chân chạm bóng.", "Nhẹ", .5, "bản đồ và khung thành", "GIẢ SỬ BIẾT TRƯỚC", ""),
("Nếu anh ấy cũng nhanh như họ, thì tay anh ấy, vẫn tới trễ một chút.", "Nhấn", .8, "khung thành nhìn thẳng", "VẪN TRỄ", "S13 M1"),
("<en>De Gea</en> có thể nhanh hơn những người trong phòng thí nghiệm. Nhưng anh ấy cũng không được biết trước. Và chẳng ai, cho anh ấy bật đi từ giây số không.", "Nhẹ", .5, "De Gea khung 98", "", ""),
("Bóng ló ra khỏi hàng rào: còn bảy phần mười giây. Kim chỉ vào khung thành: còn chưa tới nửa giây.", "Nhẹ", .6, "thanh thời gian còn lại", "còn 0,7 s; còn chưa tới 0,5 s", "M1"),
("Thêm phản xạ nữa, dù chỉ hai phần mười. Còn lại, chưa tới ba phần mười giây.", "Nhấn", .7, "thanh thời gian còn lại", "còn chưa tới 0,3 s", "M1"),
("Ba phần mười, cho một việc cần hơn một giây.", "Nhấn", .8, "thanh thời gian", "0,3 s cho việc 1,05 s", ""),
("Đấy là lần trốn thứ ba. Quả bóng, trốn sau chiếc đồng hồ.", "Nhấn", .9, "đồng hồ", "LẦN 3: SAU CHIẾC ĐỒNG HỒ", ""),
]),
("3g. Hai bước chân", "De Gea thật sự đã làm gì?", [
("Vậy <en>De Gea</en> đã làm gì, trong một giây ấy? Báo chí hôm sau viết: chôn chân tại chỗ. Không hề nhúc nhích.", "Nhẹ", .5, "góc rộng 98, De Gea", "“Chôn chân”", "S6 S9"),
("Chúng tôi tua lại, từng khung hình một. Và xin được cãi giúp anh ấy một câu.", "Nhẹ", .5, "góc rộng 100-104", "", "V1"),
("Nhìn chân anh ấy đi. Chỉ chừng hai phần mười giây sau cú sút, chân đã rời chỗ. Và rời về phía nào? Phía cột gần. Đúng phía.", "Nhấn", .6, "góc rộng 104-110, phóng vào chân", "0,2 s: ĐÚNG PHÍA", "M1"),
("Một bước ngắn, nửa mét. Rồi một bước dài, gần một mét.", "Nhẹ", .5, "góc rộng 106-122", "0,5 m; gần 1 m", "M1"),
("Lúc này, cả hai chân đã ở chính giữa khung thành. Gối khuỵu xuống. Ai đá bóng cũng biết, sau tư thế này là gì. Là bật.", "Nhẹ", 1.0, "góc rộng 122, dừng", "CHÍNH GIỮA", "M1"),
("Nhưng anh ấy không bật.", "Nhấn", .9, "góc trước 529", "KHÔNG BẬT", "V1"),
("Vì đồng hồ, đã chạy tới gần tám phần mười giây. Bóng, chỉ còn cách vạch chưa tới năm mét.", "Nhẹ", .5, "bản đồ sân", "0,76 s; chưa tới 5 m", "M1"),
("Còn anh ấy, cách chỗ nó sẽ tới, gần ba mét. Lại phải với cao, hơn hai mét.", "Nhẹ", .5, "khung thành nhìn thẳng", "gần 3 m; cao hơn 2 m", "M1"),
("Ba mét, trong chưa đầy một phần tư giây. Muốn kịp, đôi găng ấy, phải bay hơn bốn mươi cây số một giờ. Tính từ con số không.", "Nhẹ", .6, "khung thành nhìn thẳng", "3 m trong 0,24 s: hơn 40 km/h", "M1"),
("Nên hai bàn tay, vẫn để ngang đầu gối. Chỉ có đôi mắt, là đi theo quả bóng.", "Nhẹ", .6, "góc trước 535-541, găng tay", "", "V1"),
("Đó không phải là đứng im. Tôi nghĩ, đó là một phép tính, vừa làm xong.", "Nhấn", .7, "góc trước 541", "MỘT PHÉP TÍNH", ""),
("Còn trong đầu anh ấy lúc đó thật sự có gì, thì chúng tôi không biết. Chẳng máy quay nào, quay được chỗ ấy.", "Nhẹ", .5, "góc trước 544", "", ""),
]),
("3h. Cho De Gea đá lại", "Có cách nào cản được không?", [
("Vậy thì, có cách nào cản được không? Ta cho <en>De Gea</en> làm lại, ba lần.", "Nhẹ", .5, "bản đồ sân", "LÀM LẠI 3 LẦN", ""),
("Lần một. Đứng dịch hẳn sang cột gần, một mét rưỡi qua khỏi chính giữa. Bây giờ, chỗ bóng tới, chỉ còn cách anh ấy, chừng một mét rưỡi.", "Nhẹ", .5, "bản đồ sân", "còn 1,5 m", "M1"),
("Cản được chứ. Nhưng bạn nhìn sau lưng anh ấy mà xem. Cả một nửa khung thành, bỏ trống. Mà hàng rào, thì đâu có che chỗ ấy.", "Nhẹ", .6, "bản đồ sân, khoảng trống", "BỎ TRỐNG CỘT XA", "M1"),
("<en>Ronaldo</en> chỉ việc đổi ý. Một cú sút thẳng, vào cột xa.", "Nhấn", .6, "bản đồ sân, đường sút thẳng", "", "M1"),
("Lần hai. Bỏ luôn hàng rào. Mắt anh ấy thấy bóng, ngay từ đầu. Nhưng giờ, bảy phần mười khung thành vừa được khóa, lại mở toang.", "Nhẹ", .6, "bản đồ sân, bỏ hàng rào", "BỎ HÀNG RÀO", "M1"),
("Lần ba. Giữ nguyên tất cả, và cầu cho cú sút chậm lại. Muốn có thêm hai phần mười giây, bóng phải chậm đi, chừng mười lăm phần trăm.", "Nhẹ", .5, "đồng hồ tốc độ", "chừng 87 km/h: 1,2 s", "M1"),
("Mà chuyện đó, thì <en>De Gea</en>, đâu có được quyền chọn.", "Nhẹ", .7, "khung 292", "", ""),
("Bạn thấy không? Vá chỗ này, thì hở chỗ kia. Vì trong một quả đá phạt, thủ môn phải chọn trước. Còn người sút, được chọn sau cùng.", "Nhấn", .7, "góc rộng 60-96", "NGƯỜI SÚT CHỌN SAU CÙNG", ""),
("Nhưng đừng vội nghĩ, là phần của <en>Ronaldo</en> thì dễ. Trong mô hình, chỉ cần bớt đi một phần tư cú xoáy, bóng ra ngoài cột.", "Nhẹ", .5, "bản đồ sân, đường bớt xoáy", "xoáy 3/4: RA NGOÀI", "M1"),
("Sút bổng lên thêm chút xíu, năm phần trăm. Bóng dội xà ngang.", "Nhẹ", .6, "mặt cắt đứng", "bổng hơn 5%: DỘI XÀ", "M1"),
("Và có một con số, ít người nhớ. Trước đêm ấy, ở các giải đấu lớn, anh đã đá phạt trực tiếp, bốn mươi bốn lần.", "Nhẹ", .7, "44 quả bóng xám", "44", "S4 S14"),
("Không một lần nào, vào lưới.", "Nhấn", 1.0, "44 dấu gạch", "0 bàn", "S4 S14"),
("Đây, là lần thứ bốn mươi lăm.", "Nhấn", 1.0, "khung 466, số 45", "LẦN THỨ 45", "S4 S14"),
]),
("4. Kết", "Trả lời câu hỏi ở hook", [
("Trở lại câu hỏi đầu tiên. Vì sao <en>De Gea</en>, có trọn một giây, mà lại chỉ đứng nhìn?", "Nhẹ", 1.2, "tấm ảnh mở ra, khung 541", "VÌ SAO CHỈ ĐỨNG NHÌN?", ""),
("Vì anh ấy, chưa bao giờ có một giây.", "Nhấn", 1.0, "khung 541", "CHƯA BAO GIỜ CÓ MỘT GIÂY", ""),
("Ba phần mười đầu, bóng trốn sau hàng rào. Hai phần mười tiếp theo, nó trốn sau một hướng đi sai. Và khi trò trốn tìm kết thúc, thì đồng hồ, cũng vừa hết.", "Nhẹ", .6, "thanh thời gian ba màu", "HÀNG RÀO, HƯỚNG SAI, ĐỒNG HỒ", "M1"),
("<en>De Gea</en> không chậm. Anh ấy chỉ được nhìn thấy, quá muộn.", "Nhấn", .8, "khung 544", "THẤY QUÁ MUỘN", ""),
("Nói cho công bằng. Khoảng cách, tốc độ, đường ngắm, đều đo từ hình truyền hình, qua một mô hình, nên chỉ gần đúng. Còn thí nghiệm, là của người khác, làm với thủ môn khác.", "Nhẹ", .6, "ba thẻ nguồn", "ĐO TỪ HÌNH, MÔ HÌNH, CÓ NGUỒN", ""),
("Xem lại nhé. Lần này, đừng nhìn quả bóng. Hãy nhìn, đôi găng tay.", "Nhấn", .5, "khung 541, găng tay", "NHÌN ĐÔI GĂNG TAY", ""),
("...", "Lặng", 10.0, "xem lại: sau lưng, rồi phía trước", "", "V1"),
("Ba đều. Người ghi cả ba bàn cho Bồ Đào Nha, chỉ có một.", "Nhẹ", .5, "ăn mừng", "3 - 3", "S3"),
("Cả hai đội cùng vượt qua vòng bảng, rồi cùng dừng bước, ngay ở vòng sau. Nhưng nhắc tới mùa hè ấy, nhiều người vẫn nhớ trước tiên, một buổi tối ở <en>Sochi</en>.", "Nhẹ", .5, "ăn mừng", "", "S15"),
("Bốn mươi bốn lần, bị hàng rào và thủ môn tìm ra. Con Bọ, chỉ cần trốn thoát, đúng một lần.", "Nhấn", .8, "khung 466", "CHỈ CẦN MỘT LẦN", ""),
]),
("5. Liên hệ", "Cùng nguyên lý, ngoài sân cỏ", [
("Có một chỗ khác, bạn cũng từng đứng vào vị trí của <en>De Gea</en>. Trên đường phố.", "Nhẹ", .5, "đường phố nhìn từ trên", "", ""),
("Bạn chạy xe, sáu mươi cây số một giờ. Bên lề, có một chiếc xe tải đang đỗ. Từ sau đầu xe tải, một đứa trẻ, chạy ra.", "Nhẹ", .6, "xe tải che đứa trẻ", "60 km/h", ""),
("Xe tải ấy, là hàng rào. Trước khi bạn thấy đứa trẻ, thì phanh tốt tới mấy, cũng vô ích.", "Nhẹ", .5, "đường ngắm bị che", "BỊ CHE", ""),
("Mà ở tốc độ ấy, một giây phản xạ, xe đã trôi gần mười bảy mét. Rồi mới bắt đầu phanh.", "Nhấn", .6, "xe trôi 17 m", "gần 17 m", "P2"),
("Nên người lái xe giỏi, không phải người phanh nhanh nhất. Mà là người nhả ga, từ trước khi tới chỗ bị che.", "Nhẹ", .7, "xe chậm lại", "NHẢ GA TRƯỚC", ""),
("Và có một chuyện nữa, tôi cứ nghĩ mãi. Cả thế giới, đã nhìn thấy <en>De Gea</en> đứng im. Từ trên cao, nơi thấy hết mọi thứ.", "Nhẹ", .5, "góc rộng 122-134", "", ""),
("Ngoài đời cũng vậy. Trước khi trách một người, sao không làm gì cả. Hãy thử đứng vào chỗ của họ, xem từ đó, nhìn thấy được gì.", "Nhấn", .8, "góc trước 535-545", "TỪ CHỖ ẤY, HỌ THẤY GÌ?", ""),
("Còn nếu bạn đang ở phía bên kia, đang hỏng tới lần thứ bốn mươi bốn. Thì cứ đặt bóng xuống, và lùi lại bốn bước.", "Nhấn", .8, "góc rộng 30-96", "LÙI LẠI BỐN BƯỚC", ""),
("Theo bạn, <en>De Gea</en> có nên bay người, dù biết là không tới? Kể cho chúng tôi nghe, ở phần bình luận nhé.", "Nhẹ", .6, "khung 541", "CÓ NÊN BAY NGƯỜI?", ""),
("Bạn muốn giải mã bàn thắng nào tiếp theo? Hẹn gặp lại, ở Giải Phẫu Bàn Thắng.", "Nhẹ", .6, "màn kết kênh", "Tên kênh", ""),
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
head = f"""# Kịch bản: Vì sao De Gea không bay người?

Cú đá phạt của Cristiano Ronaldo, Bồ Đào Nha 3-3 Tây Ban Nha, 15/06/2018. Giọng Trúc Ly, tốc độ chung {BASE}.

- **Thời lượng ước tính:** {mmss(t)} ({syl} âm tiết, {len(lines)} dòng). Đo lại sau khi có giọng đọc.
- **Câu hỏi:** Vì sao De Gea có trọn một giây mà lại chỉ đứng nhìn?
- **Trả lời:** Anh ấy chưa bao giờ có một giây: bóng trốn sau hàng rào, rồi sau một hướng đi sai, rồi sau chiếc đồng hồ.
- **Mã nguồn:** xem `research/source-ledger.csv`. File này được sinh từ `build-script.py`, hãy sửa ở đó.
"""
(D/"lines.json").write_text(json.dumps(lines, ensure_ascii=False, indent=1)+"\n", "utf8")
(D/"voiceover.md").write_text(head+"\n"+"\n\n".join(md)+"\n", "utf8")
(D/"voiceover.txt").write_text("\n".join(txt).strip()+"\n", "utf8")
print(mmss(t), syl, "âm tiết", len(lines), "dòng", {b: sum(l["beat"]==b for l in lines) for b in TEMPO})
