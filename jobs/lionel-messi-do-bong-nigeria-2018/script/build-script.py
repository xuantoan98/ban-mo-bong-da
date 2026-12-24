"""Nguồn duy nhất của lời dẫn. Sinh lines.json (cho giọng đọc và dựng hình), voiceover.md, voiceover.txt.
Từ và tên nước ngoài trong lời đọc bọc <en>...</en> để VieNeu đọc theo âm tiếng Anh; chữ sạch nằm ở narration, bản có thẻ ở speech.
Chạy: python3 jobs/lionel-messi-do-bong-nigeria-2018/script/build-script.py"""
import json, re
from pathlib import Path
D = Path(__file__).resolve().parent
TEMPO = {"Nhẹ": 1.0, "Dồn": 1.05, "Nhấn": 0.92, "Lặng": 0.92}
BASE = 1.25
V, M = "Video thực", "Mô phỏng"
# (tên phần, câu hỏi đang mở, [(lời, nhịp, nghỉ sau, hình, chú thích/bằng chứng, nguồn)])
V, M = "Video thực", "Mô phỏng"
S = [
("1. Hook", "Quả bóng lao tới nhanh thế, sao lại nằm ngoan trên người đang chạy?", [
("<en>Messi</en>! Quả bóng ấy, dính keo à?", "Nhấn", .35, V+": khung 466-476, dừng hình lúc bóng nằm trên đùi", "MESSI! DÍNH KEO À? (mẫu keo dính)", "V1"),
("Hãy nhìn pha bóng này, và cảm nhận.", "Nhẹ", .15, V+": trở về góc rộng", "", "V1"),
("...", "Lặng", 8.6, V+": trọn bàn thắng tốc độ thật, bóng trong lưới, ăn mừng", "Không chú thích", "V1"),
("Khoan. Tua lại. Dừng ở đây.", "Lặng", .7, V+": tua ngược, dừng ở khung 474", "", "V1"),
("Quả bóng này vừa bay ba mươi lăm mét, và đang lao tới với hơn năm mươi cây số một giờ.", "Nhẹ", .4, V+": khung 474, quả bóng", "35 m, hơn 50 km/h", "M1 T1"),
("Vậy mà nửa giây sau, nó vẫn ở ngay trước bụng anh. Còn anh thì, đang chạy hết tốc lực.", "Nhấn", .6, V+": khung 476-500", "VẪN Ở ĐÂY", "V1 M1"),
("Vậy thì, ai đã hãm quả bóng ấy lại?", "Nhấn", .8, V+": khung 478", "AI HÃM BÓNG?", ""),
("Không có keo nào cả. Thứ giữ nó lại, bạn vừa nhìn thấy rồi. Chỉ là, chưa để ý thôi.", "Nhấn", .4, V+": góc rộng", "KHÔNG CÓ KEO", ""),
("Hãy cùng Giải Phẫu Bàn Thắng, đưa siêu phẩm này lên bàn mổ nhé.", "Nhẹ", .5, "Khung hình thành tấm ảnh trên bàn giải phẫu, focus và vạch quét", "Tên kênh", ""),
]),
("2. Lời dẫn", "Con bọ chét đang ở đâu?", [
("<en>Saint Petersburg</en>, tháng sáu năm hai nghìn không trăm mười tám. <en>Argentina</en> gặp <en>Nigeria</en>, lượt cuối vòng bảng <en>World Cup</en>.", "Nhẹ", .35, V+": khung 0-20", "SAINT PETERSBURG, 26/06/2018", "T2"),
("Không thắng trận này, họ về nước.", "Nhấn", .6, V+": góc rộng", "PHẢI THẮNG", "T1 T2"),
("Người ta nhìn cả vào số mười. Mà số mười thì, đã sáu trận <en>World Cup</en> liền không ghi bàn. Trận mở màn, anh còn đá hỏng một quả phạt đền.", "Nhẹ", .5, V+": cận mặt Messi", "6 trận không bàn thắng", "T1"),
("Ngày bé ở <en>Rosario</en>, các anh trai và bạn bè gọi anh là <en>La Pulga</en>. Con bọ chét.", "Nhẹ", .4, V+": cận mặt Messi", "LA PULGA: con bọ chét", "T4"),
("Vì anh nhỏ xíu. Mà bọ chét thì, bạn biết đấy. Lúc bạn nhận ra nó, nó đã nhảy đi mất rồi.", "Nhẹ", .5, V+": cận mặt Messi", "", "T4"),
("Phút mười bốn. Con bọ chét ấy nhảy. Và cả <en>Nigeria</en>, nhận ra hơi muộn.", "Nhấn", .7, V+": góc rộng 0-12", "Phút 14, 0-0", "T1 T2"),
]),
("3a. Hai giây của đường chuyền", "Bóng bay bao lâu, và anh làm gì trong lúc ấy?", [
("Bắt đầu từ đây. <en>Ever Banega</en>, số bảy, đứng ngay sau vạch giữa sân.", "Nhẹ", .35, V+": góc rộng 0-10", "Khoanh Banega", "V1 T1"),
("Anh ngẩng lên, và tung bóng ra sau lưng hàng thủ.", "Dồn", .3, V+": góc rộng 8-30", "Đường bóng", "V1"),
("Chúng tôi đo được ba mươi lăm mét. Con số của <en>FIFA</en>, cũng là ba mươi lăm mét.", "Nhấn", .6, M+": bản đồ sân, đường chuyền", "35 m", "M1 T1"),
("Đo bằng cách nào? Vạch sân và khung thành có kích thước theo luật. Từ đó, chúng tôi tính ngược ra chỗ đặt máy quay, rồi đo từng thứ trên cỏ.", "Nhẹ", .45, V+": vạch sân sáng lên", "Vạch 16,5 m; khung thành 7,32 m", "M1 L1"),
("Bóng rời chân với tốc độ chừng tám mươi cây số một giờ. Lên cao gần bốn mét, rồi rơi.", "Nhẹ", .4, M+": mặt cắt đứng đường bóng", "chừng 80 km/h; cao gần 4 m", "M1"),
("Từ lúc rời chân, tới lúc chạm vào <en>Messi</en>: hai phẩy một giây.", "Nhấn", .7, V+": góc rộng 10-72", "2,1 s", "M1"),
("Hai phẩy một giây. Ít, hay nhiều?", "Nhẹ", .5, M, "2,1 s", ""),
("Thả một viên bi từ nóc nhà bảy tầng. Viên bi chạm đất, thì quả bóng cũng vừa tới nơi.", "Nhẹ", .45, M+": viên bi rơi 21 m, đúng thời gian thật", "21 m, gần 2,1 s", "M2"),
("Nghe thì dài. Nhưng trong ngần ấy thời gian, <en>Messi</en> chạy được hơn mười bốn mét.", "Nhẹ", .4, M+": bản đồ sân, vệt chạy", "hơn 14 m", "M1"),
("Nghĩa là <en>Banega</en> không chuyền cho <en>Messi</en>. Anh chuyền vào một khoảng cỏ trống, nơi <en>Messi</en> chưa hề có mặt.", "Nhấn", .6, M+": bản đồ sân, điểm hẹn", "CHUYỀN VÀO CHỖ TRỐNG", "M1"),
("Không khí cũng góp tay vào. Bóng rời chân hơn tám mươi cây số một giờ, mà tới nơi, chỉ còn hơn năm mươi.", "Nhẹ", .4, M+": đường bóng, tốc độ giảm dần", "83 còn 53 km/h", "M1"),
("Ba mươi cây số một giờ ấy, không ai lấy cả. Nó tan vào gió, dọc đường bay.", "Nhẹ", .5, M+": đường bóng, tốc độ giảm dần", "KHÔNG KHÍ lấy 30 km/h", "M1"),
("Và cái hẹn này rất khó tính. Giả sử <en>Messi</en> xuất phát muộn nửa giây thôi, anh sẽ tới thiếu, hơn ba mét.", "Nhấn", .6, M+": bản đồ sân, vệt chạy muộn", "MUỘN 0,5 s: thiếu hơn 3 m", "M1"),
("Mà khoảng cỏ ấy trống, là vì có một người, vừa rời khỏi đó.", "Nhẹ", .5, V+": góc rộng 0-10, Omeruo", "?", "T1"),
]),
("3b. Kẻ đứng, người chạy", "Vì sao hậu vệ mất dấu anh?", [
("Áo xanh số hai mươi hai. Trung vệ <en>Kenneth Omeruo</en>.", "Nhẹ", .35, V+": góc rộng 0-9", "OMERUO, số 22", "V1 T1"),
("Thấy <en>Banega</en> có bóng, anh nhích lên vài bước để bịt đường. Rất đúng bài.", "Nhẹ", .4, V+": góc rộng 0-9", "Dâng lên vài bước", "T1 V1"),
("Nhìn chân anh lúc bóng vừa rời chân <en>Banega</en>. Hai chân xoạc rộng, người đang trôi sang ngang.", "Dồn", .4, V+": góc rộng khung 10", "", "V1"),
("Còn <en>Messi</en>, ngay lúc ấy, đã chạy năm mét một giây. Gấp đôi <en>Omeruo</en>. Và chạy thẳng, về phía khung thành.", "Nhấn", .6, V+": góc rộng khung 10, hai mũi tên vận tốc", "5,3 m/s và 2,6 m/s", "M1"),
("Vậy sao anh không chạy sớm hơn nữa? Vì còn một vạch kẻ, không ai vẽ trên sân. Vạch việt vị.", "Nhẹ", .45, V+": góc rộng khung 10, vạch việt vị ngang Omeruo", "VẠCH VIỆT VỊ", "L1 V1"),
("Lúc bóng rời chân <en>Banega</en>, <en>Messi</en> còn ở phía sau <en>Omeruo</en>, hơn một mét. Hợp lệ.", "Nhẹ", .4, V+": góc rộng khung 10, đo", "chừng 1,2 m: HỢP LỆ", "M1"),
("Chưa đầy nửa giây sau, anh đã vượt qua. <en>Banega</en> mà chuyền trễ một nhịp, thì chẳng có video này đâu.", "Nhấn", .7, V+": góc rộng 10-24", "vượt qua sau 0,48 s", "M1"),
("Vật lý có một quy luật rất phũ phàng: muốn đổi hướng, trước hết bạn phải dừng cái hướng cũ lại đã.", "Nhẹ", .45, M+": mũi tên vận tốc", "ĐỔI HƯỚNG = DỪNG + CHẠY LẠI", "P1"),
("<en>Messi</en> đạt tốc độ bảy mét một giây, sau hơn sáu phần mười giây. <en>Omeruo</en> cần gần một phẩy ba giây.", "Nhẹ", .4, M+": đồ thị tốc độ hai người", "0,64 s và 1,28 s", "M1"),
("Gấp đôi thời gian. Không phải vì anh chậm. Lúc đã vào guồng, có những quãng, <en>Omeruo</en> chạy còn nhanh hơn cả <en>Messi</en>.", "Nhấn", .5, M+": đồ thị tốc độ, hai đường cắt nhau", "Về sau: Omeruo nhanh hơn", "M1"),
("Anh chỉ thua ở vài phần mười giây đầu tiên. Ở cái lúc, mà con bọ chét nhảy.", "Nhẹ", .5, M+": đồ thị tốc độ, vùng tô", "THUA TỪ LÚC XUẤT PHÁT", ""),
("Hai người từng cách nhau chưa đầy ba mét. Giữa đường, khoảng ấy giãn ra hơn ba mét rưỡi. Và quả bóng, đang rơi đúng vào đó.", "Nhẹ", .45, V+": góc rộng 40-66, đo", "hơn 3,5 m", "M1"),
("Vậy là <en>Messi</en> có khoảng trống. Nhưng có khoảng trống rồi, anh lại gặp một rắc rối lớn hơn.", "Nhẹ", .4, V+": góc rộng 60-70", "", ""),
("Quả bóng.", "Nhấn", .8, V+": khung 466, bóng", "", ""),
]),
("3c. Chạy cùng quả bóng", "Đang chạy, sao lại dễ đỡ hơn đứng yên?", [
("Nó tới từ phía sau vai anh, chếch xuống. Với tốc độ, năm mươi ba cây số một giờ.", "Nhấn", .6, V+": khung 453-470", "53 km/h", "M1 V1"),
("Từ phía sau, nghĩa là anh phải làm hai việc trái ngược nhau. Mắt ngoái lại tìm bóng, còn chân thì cứ chạy về phía trước.", "Nhẹ", .45, V+": khung 453-470, đầu Messi", "MẮT NHÌN SAU, CHÂN CHẠY TRƯỚC", "V1"),
("Bằng một chiếc xe máy, đang phóng trên phố đông. Bạn có muốn đứng ra, đỡ nó bằng đùi không?", "Nhẹ", .5, V+": khung 470", "", ""),
("Thử đoán xem. Để đỡ quả bóng này cho êm, bạn nên đứng yên, hay nên chạy?", "Nhấn", 0.9, M, "ĐỨNG YÊN hay CHẠY?", ""),
("Phần lớn chúng ta sẽ đứng lại. Nghe hợp lý lắm. Đứng thì vững, đứng thì chắc.", "Nhẹ", .4, M+": người đứng yên, bóng lao tới", "", ""),
("Nhưng quả bóng đâu có quan tâm bạn vững hay không. Nó chỉ quan tâm một thứ. Nó đang tiến lại gần bạn, nhanh cỡ nào.", "Nhẹ", .5, M+": người đứng yên, bóng lao tới", "TỐC ĐỘ SO VỚI BẠN", "P2"),
("Hai chiếc xe chạy cùng chiều trên quốc lộ, xe sau nhanh hơn một chút. Chúng chạm nhau, chỉ là một cú huých. Ngược chiều, thì là thảm họa.", "Dồn", .5, M+": hai xe", "CÙNG CHIỀU / NGƯỢC CHIỀU", "P2"),
("<en>Messi</en> đang chạy hai mươi tư cây số một giờ. Gần như cùng chiều với bóng.", "Nhẹ", .4, M+": nhìn từ trên, hai mũi tên vận tốc", "24 km/h", "M1"),
("Lấy vận tốc của bóng, trừ đi vận tốc của anh. Còn lại, ba mươi chín cây số một giờ.", "Nhấn", .6, M+": trừ vectơ", "53 còn 39 km/h", "M1 P2"),
("Trừ như thế, là trừ mũi tên, chứ không trừ con số. Vì hai hướng hơi chéo nhau.", "Nhẹ", .4, M+": trừ vectơ", "Trừ mũi tên, không trừ số", "P2"),
("Từ năm mươi ba, xuống ba mươi chín. Nghe chưa ghê lắm, phải không?", "Nhẹ", .4, M, "53, 39", ""),
("Nhưng năng lượng va chạm tính theo bình phương tốc độ. Bình phương lên, nó chỉ còn lại, chừng một nửa.", "Nhấn", .9, M+": hai cột năng lượng", "còn chừng 1/2", "M1 P2"),
("Một nửa sức mạnh của quả bóng, biến mất. Trước cả khi nó chạm vào anh.", "Lặng", 1.1, V+": khung 474", "MỘT NỬA, trước khi chạm", "M1"),
("Thử làm ngược lại. Nếu anh chạy về phía quả bóng, với đúng tốc độ ấy, thì hai bên lao vào nhau ở bảy mươi ba cây số một giờ.", "Nhẹ", .4, M+": trừ vectơ, chiều ngược", "NẾU chạy ngược: 73 km/h", "M1"),
("Năng lượng, gấp gần hai lần lúc đứng yên. Cùng một cái đùi ấy, bóng sẽ văng đi đâu, tôi cũng không dám đoán.", "Nhẹ", .5, M+": ba cột năng lượng", "0,5 / 1 / 1,9", "M1"),
("Vậy ra, đôi chân đã đỡ bóng trước cái đùi. Nhưng một nửa còn lại, thì ai lo?", "Nhấn", 0.5, V+": khung 474-476", "CÒN MỘT NỬA", ""),
]),
("3d. Cái đùi biết lùi", "Ai lo nửa còn lại?", [
("Bây giờ tới lượt cái đùi trái. Chậm thôi nhé.", "Nhẹ", .4, V+": khung 470-476 quay chậm", "ĐÙI TRÁI", "V1 T2"),
("Anh nhấc gối lên, đón bóng ở độ cao hơn một mét. Bóng nằm xuống, đúng mặt trên của đùi.", "Nhẹ", .5, V+": khung 474-480", "cao hơn 1 m", "V1 M1"),
("Nhìn nó mà xem. Không nảy. Nó đứng lại như một con mèo, vừa nhảy lên ghế.", "Nhấn", .6, V+": khung 476-486", "KHÔNG NẢY", "V1"),
("Muốn bắt một vật dừng lại, bạn phải đẩy ngược nó. Đẩy trong thời gian ngắn, thì phải đẩy thật mạnh. Đẩy lâu hơn, thì chỉ cần đẩy nhẹ.", "Nhấn", .5, M+": lực nhân thời gian", "LỰC x THỜI GIAN = không đổi", "P1"),
("Tích của hai thứ ấy, gọi là xung lượng. Với quả bóng này, nó là một con số đã định sẵn. Không mặc cả được.", "Nhẹ", .5, M+": hình chữ nhật diện tích không đổi", "chừng 4,5 N.s", "M1 P1"),
("Lớn cỡ nào? Bằng một chai nước lít rưỡi, rơi từ độ cao gần nửa mét, xuống đùi bạn.", "Dồn", .5, M+": chai nước rơi 0,46 m xuống đùi", "1,5 lít, gần 0,5 m", "M2"),
("Thứ duy nhất anh được chọn, là hình dạng. Cao và hẹp, hay thấp và dài.", "Nhấn", .6, M+": hình chữ nhật đổi dáng", "CAO VÀ HẸP / THẤP VÀ DÀI", "P1"),
("Giả sử cái đùi cứng như tường, và quả bóng chỉ kịp lún ba xăng-ti-mét. Lực trung bình khoảng tám trăm niu-tơn. Như có một người lớn, đứng hẳn lên quả bóng.", "Nhẹ", .5, M+": đùi cứng", "GIẢ SỬ 3 cm: chừng 800 N", "M1"),
("Còn nếu cái đùi lùi theo, thêm vài xăng-ti-mét nữa thôi, cho đủ mười. Lực tụt xuống còn chưa tới một phần ba.", "Nhẹ", .5, M+": đùi lùi", "GIẢ SỬ 10 cm: chừng 240 N", "M1"),
("Bạn làm việc này rồi đấy. Khi bắt một quả trứng ai đó ném sang, bạn không giơ tay ra chặn. Bạn rút tay về, cùng với quả trứng.", "Dồn", .5, M+": bàn tay và quả trứng", "RÚT TAY VỀ", "P1"),
("Chúng tôi không đo được cái đùi ấy lùi chính xác bao nhiêu. Nhưng kết quả của nó, thì đo được.", "Nhẹ", .4, V+": khung 478-490", "Độ lùi: không đo được", "V1"),
("Sau cú chạm, bóng đi với tốc độ hai mươi sáu cây số một giờ. Còn <en>Messi</en>, hai mươi tư.", "Nhấn", .7, V+": khung 480-500", "26 và 24 km/h", "M1"),
("Hai mươi sáu, và hai mươi tư. Với người trên khán đài, cả hai đang lao vun vút. Còn với <en>Messi</en>, quả bóng gần như đứng yên.", "Nhấn", .9, M+": hai khung nhìn", "GẦN NHƯ ĐỨNG YÊN", "M1 P2"),
("Chênh nhau chưa tới một mét mỗi giây. Chậm hơn cả lúc bạn đi dạo trong công viên.", "Nhẹ", .5, M+": hai khung nhìn, chênh lệch", "lệch chừng 0,7 m/s", "M1"),
("Đó là chỗ, mà bạn tưởng có keo.", "Lặng", 1.0, V+": khung 484-496", "", ""),
]),
("3e. Chưa kịp chạm đất", "Sao không đợi bóng rơi xuống cỏ?", [
("Bóng rời đùi, và bắt đầu rơi. <en>Messi</en> có thể đợi nó xuống đất, rồi mới khống chế. An toàn hơn nhiều.", "Nhẹ", .4, V+": khung 490-510", "", "V1"),
("Anh không đợi.", "Nhấn", .6, V+": khung 510-516", "KHÔNG ĐỢI", "V1"),
("Bóng còn chưa chạm cỏ, mu bàn chân trái đã đưa ra đón. Đây là cú chạm thứ hai.", "Nhẹ", .5, V+": khung 514-520", "MU BÀN CHÂN TRÁI", "V1 T1"),
("Từ đùi xuống tới chân: không phẩy bốn lăm giây.", "Nhấn", .6, V+": khung 478-516", "0,45 s", "M1 V1"),
("Ngắn cỡ nào? Bạn đánh rơi điện thoại từ ngang thắt lưng. Lúc bạn kêu lên, thì nó đã nằm dưới sàn rồi.", "Nhẹ", .45, M+": điện thoại rơi 1 m, đúng thời gian thật", "1 m, 0,45 s", "M2"),
("Nhưng có một điều lạ. Trong lúc rơi, quả bóng đã trôi tới trước, hơn ba mét. Vậy mà nó vẫn rơi, ngay trước chân anh.", "Nhấn", .6, V+": khung 484-516", "trôi hơn 3 m", "M1 V1"),
("Bạn từng ngồi tàu hỏa chưa? Con tàu đang lao đi, bạn làm rơi một đồng xu. Đồng xu không bay ra toa sau. Nó rơi, ngay cạnh giày của bạn.", "Dồn", .5, M+": toa tàu, đồng xu rơi", "ĐỒNG XU TRÊN TÀU", "P2"),
("Vì đồng xu cũng đang đi, cùng tốc độ với con tàu. Còn quả bóng, đang đi cùng tốc độ với <en>Messi</en>.", "Nhẹ", .5, M+": toa tàu, rồi Messi và bóng", "CÙNG TỐC ĐỘ", "P2 M1"),
("Đó là món quà, của cú chạm đầu tiên.", "Nhấn", .7, V+": khung 506-516", "", ""),
("Trong ngần ấy thời gian, anh phải hạ cái đùi vừa đỡ bóng xuống, sải một bước, rồi đưa chính cái chân ấy lên lần nữa.", "Dồn", .45, V+": khung 480-516", "Đỡ, hạ, sải, đón", "V1"),
("Tức là, anh đã biết bóng sẽ rơi ở đâu, từ trước khi nó rơi. Cũng dễ hiểu thôi. Chính anh đặt nó ở đó mà.", "Nhấn", .6, V+": khung 500-516", "", ""),
("Nếu bóng rơi xuống cỏ rồi nảy lên, anh phải đợi thêm, ít nhất là vài phần mười giây.", "Nhẹ", .4, M+": bóng rơi, nảy", "Thêm vài phần mười giây", "M2"),
("Mà <en>Omeruo</en>, đang rút ngắn khoảng cách, gần một mét rưỡi mỗi giây.", "Nhẹ", .4, V+": góc rộng 72-94, đo", "gần 1,5 m mỗi giây", "M1"),
("Đợi, tức là tặng cho anh ấy, nửa mét. Con bọ chét, không tặng ai cái gì cả.", "Nhấn", .6, V+": góc rộng 84-90", "KHÔNG TẶNG", ""),
("Nhưng khoan đã. Cú chạm thứ hai này, đâu có hãm bóng lại. Nó làm điều ngược lại.", "Nhẹ", .5, V+": khung 516-530", "?", "V1"),
]),
("3f. Chuyền cho chính mình", "Vì sao anh đẩy bóng ra xa mình?", [
("Nhìn quả bóng này. Nó vọt đi trước anh.", "Nhẹ", .4, V+": góc cao 361-372", "", "V1"),
("Lúc đầu, nó chạy hơn mười mét một giây. Nhanh hơn cả <en>Messi</en>. Trông cứ như là, anh lỡ chân.", "Nhẹ", .5, V+": góc cao 361-375", "hơn 10 m/s", "M1"),
("Không lỡ đâu. Đó là một đường chuyền. Và người nhận, cũng là anh.", "Nhấn", .8, V+": góc cao 372", "CHUYỀN CHO CHÍNH MÌNH", ""),
("Cỏ kéo quả bóng chậm dần. Còn <en>Messi</en>, thì chạy nhanh dần. Một bên giảm, một bên tăng.", "Nhẹ", .45, M+": đồ thị quãng đường bóng và Messi", "Bóng chậm dần, Messi nhanh dần", "M1"),
("Bóng bỏ xa anh nhất, chừng hai mét. Rồi khoảng ấy hẹp lại. Và họ gặp nhau, sau một phẩy ba giây.", "Nhẹ", .5, M+": đồ thị, điểm hẹn", "xa nhất chừng 2 m; 1,3 s", "M1"),
("Thử thay đổi cú đẩy ấy một chút, trên mô hình của chúng tôi. Mạnh hơn hai mươi phần trăm, bóng trôi xa thêm hơn hai mét. Thủ môn có cớ để lao ra.", "Dồn", .4, M+": bản đồ sân, đẩy mạnh hơn", "MẠNH HƠN 20%: xa thêm 2,2 m", "M1"),
("Nhẹ hơn hai mươi phần trăm, bóng nằm lại, trong tầm xoạc của <en>Omeruo</en>.", "Nhẹ", .4, M+": bản đồ sân, đẩy nhẹ hơn", "NHẸ HƠN 20%: cách Omeruo 1,9 m", "M1"),
("Cửa đúng, chỉ hẹp có chừng ấy. Và anh căn nó bằng mu bàn chân, khi đang chạy.", "Nhấn", .6, M+": bản đồ sân, vùng đúng", "CỬA HẸP", "M1"),
("Mười một mét, sáu sải chân, và không cần chạm thêm lần nào nữa.", "Dồn", .4, V+": góc cao 365-398", "11 m, 6 sải chân", "M1 T1"),
("<en>Mario Kempes</en>, người từng vô địch thế giới cùng <en>Argentina</en>, xem xong pha này cũng khen đúng hai lần chạm ấy. Chứ không phải cú sút.", "Nhẹ", .5, V+": góc cao 361-398", "MARIO KEMPES khen hai cú chạm", "T1"),
("Vì sao không chạm thêm? Vì mỗi lần chạm bóng, là một lần phải chỉnh lại bước chạy. Ít chạm, thì chạy nhanh.", "Nhẹ", .5, V+": góc cao 380-392", "", ""),
("Ở quãng này, anh lên tới ba mươi cây số một giờ. Nhanh nhất, trong cả pha bóng.", "Nhấn", 0.5, V+": góc rộng 98-112", "chừng 30 km/h", "M1"),
("Và còn một chi tiết nữa. Trước cú chạm, bóng đi thẳng về phía khung thành. Sau cú chạm, nó rẽ sang bên phải anh, mười bảy độ.", "Nhẹ", .5, M+": bản đồ sân, góc rẽ", "rẽ 17 độ", "M1"),
("Mười bảy độ, chỉ bằng ba vạch phút trên mặt đồng hồ. Rẽ đi, để làm gì?", "Dồn", .7, M+": mặt đồng hồ", "chưa tới 3 vạch phút", "M1"),
("<en>Omeruo</en> đang ở bên này. Bóng thì, chạy sang bên kia. Và đứng giữa hai bên, là <en>Messi</en>.", "Nhấn", .7, M+": bản đồ sân, ba điểm", "BÓNG, MESSI, OMERUO", "M1"),
("Suốt quãng đường ấy, <en>Omeruo</en> áp sát dần tới anh, hơn một mét. Vậy mà tới quả bóng, vẫn luôn còn hơn hai mét.", "Nhẹ", .5, V+": góc rộng 96-118, đo", "tới Messi: chừng 1 m; tới bóng: hơn 2 m", "M1"),
("Muốn chạm vào bóng, phải đi xuyên qua anh. Thân hình nhỏ bé ấy, giờ là một bức tường biết chạy.", "Nhấn", .7, V+": góc cao 390", "BỨC TƯỜNG BIẾT CHẠY", ""),
]),
("3g. Cái giá mười một độ", "Rẽ ra ngoài thì mất gì?", [
("Nhưng ở đời, chẳng có gì miễn phí. Rẽ ra ngoài, thì khung thành hẹp lại.", "Nhẹ", .4, V+": góc cao 392-398", "", ""),
("Nếu anh cứ chạy thẳng, từ chỗ sút, khung thành mở ra ba mươi tám độ. Vì rẽ, chỉ còn hai mươi bảy.", "Nhẹ", .5, M+": bản đồ sân, hai góc", "38 độ còn 27 độ", "M1"),
("Mười một độ. Đó là giá anh trả, để giữ được quả bóng.", "Nhấn", .7, M+": bản đồ sân", "MẤT 11 ĐỘ", "M1"),
("Mà trong hai mươi bảy độ ấy, còn có một người đang đứng. <en>Francis Uzoho</en>, thủ môn, cao gần hai mét.", "Nhẹ", .4, V+": góc rộng 112-126", "UZOHO, cao 1,96 m", "T1"),
("Anh nép về phía cột gần, đúng sách vở. Bên ấy, chỉ còn chừa lại hơn mười một độ.", "Nhẹ", .4, M+": bản đồ sân, hai khe góc", "cột gần: hơn 11 độ", "M1"),
("Bên cột xa, là mười lăm độ rưỡi. Rộng hơn. Nhưng muốn đưa bóng vào đó, <en>Messi</en> phải sút chéo qua trước mặt thủ môn.", "Nhẹ", .5, M+": bản đồ sân, khe xa", "cột xa: 15,5 độ", "M1"),
("Nếu là bạn, bạn chọn bên nào?", "Nhấn", 1.0, V+": khung 622", "GẦN hay XA?", ""),
("Còn <en>Messi</en>, anh có thêm một vấn đề. Bóng đang nằm ở phía chân phải. Cái chân, không phải chân thuận của anh.", "Nhấn", .7, V+": khung 624-630", "CHÂN PHẢI", "V1 T2"),
("Hay là đổi sang chân trái? Muốn thế, anh cần thêm một bước. Mỗi sải chân của anh lúc này, tốn chừng không phẩy hai giây.", "Nhẹ", .45, V+": khung 624-628", "1 sải: chừng 0,2 s", "M1 T1"),
("Nghe thì chẳng đáng gì. Nhưng cứ nhớ con số ấy nhé. Chỉ lát nữa thôi, bạn sẽ thấy nó đắt cỡ nào.", "Nhẹ", .6, V+": khung 628-630", "0,2 s", ""),
]),
("3h. Ba phần mười giây", "Vì sao cả hai người cùng muộn?", [
("Chân trái cắm xuống. Và lúc này, <en>Omeruo</en> tung cú xoạc cuối cùng.", "Dồn", .4, V+": khung 624-632", "", "V1"),
("Xem hai chiếc giày này. Giày xanh của <en>Messi</en>, và giày trắng của <en>Omeruo</en>.", "Nhẹ", .4, V+": khung 630-633", "XANH / TRẮNG", "V1"),
("Giày xanh tới trước.", "Nhấn", .6, V+": khung 633", "CHẠM BÓNG", "V1"),
("Giày trắng tới cùng chỗ ấy, sau chưa đầy một phần mười giây.", "Nhấn", .7, V+": khung 633-641", "muộn chưa tới 0,1 s", "V1 M1"),
("Một phần mười giây. Còn đổi chân, thì mất hai phần mười. Nếu anh chờ cái chân thuận, thứ chạm vào bóng trước, sẽ là chiếc giày trắng.", "Nhấn", .7, V+": khung 633-641", "0,2 s > 0,1 s", "M1"),
("Bạn còn nhớ mấy phần mười giây, mà <en>Omeruo</en> đánh mất lúc xuất phát không? Nó đây. Anh đuổi suốt hơn hai mươi lăm mét, mà không đòi lại được.", "Nhẹ", .6, V+": khung 640", "", "M1"),
("Bóng rời chân với tốc độ chừng chín mươi lăm cây số một giờ. Qua ngang người thủ môn, sau ba phần mười giây.", "Nhẹ", .5, V+": góc cao 400-410", "chừng 95 km/h; 0,3 s", "M1"),
("Ba phần mười giây. Một chiếc thìa, rơi từ mặt ghế xuống sàn nhà.", "Nhẹ", .5, M+": chiếc thìa rơi 0,44 m, đúng thời gian thật", "44 cm, 0,3 s", "M2"),
("Trong các nghiên cứu, thủ môn cần hơn hai phần mười giây, chỉ để bắt đầu phản ứng. Còn lại cho cú bay người, chưa tới một phần mười.", "Nhấn", .6, M+": thanh thời gian", "Phản ứng: hơn 0,2 s", "P3"),
("Trong một phần mười giây ấy, muốn đưa cả thân mình đi một mét, anh phải lao ngang, nhanh hơn cả <en>Messi</en> lúc chạy nước rút.", "Nhẹ", .5, M+": thanh thời gian, 1 m trong 0,1 s", "1 m / 0,1 s = 10 m/s; Messi: 8,4 m/s", "M1"),
("Không ai làm được cả. Cho nên, <en>Uzoho</en> không bắt hụt. Anh chỉ đứng trước một phép tính, không có lời giải.", "Nhấn", .7, V+": góc cao 405-410", "KHÔNG PHẢI LỖI THỦ MÔN", "M1"),
("Bóng đi qua cách chỗ anh đứng, chỉ hơn một mét. Một mét thôi, với người có sải tay gần hai mét.", "Nhẹ", .5, V+": góc cao 408-411", "hơn 1 m", "M1 V1"),
("Tay anh có vươn tới. Nhưng vươn tới, thì bóng đã ở sau lưng rồi.", "Nhấn", .6, V+": góc cao 409-412", "SAU LƯNG", "V1"),
("Nó vào ở nửa xa của khung thành, cao chừng một mét rưỡi. Căng, và không cho ai thời gian để nghĩ.", "Nhẹ", .5, V+": góc cao 412-420", "cao chừng 1,5 m", "M1"),
("Gần mười ba mét, trong hơn nửa giây. Rồi lưới rung lên.", "Dồn", .7, V+": góc cao 414-430", "12,8 m; 0,53 s", "M1"),
]),
("4. Kết", "Ai đã hãm quả bóng?", [
("Bây giờ, trở lại với câu hỏi đầu tiên. Ai đã hãm quả bóng ấy lại?", "Nhẹ", 1.2, V+": khung 476", "AI HÃM BÓNG?", ""),
("Không ai cả. Anh chỉ chạy cùng nó.", "Nhấn", 1.3, V+": khung 476", "ANH CHẠY CÙNG NÓ", ""),
("Đôi chân lấy đi một nửa. Cái đùi lấy nốt phần còn lại. Mu bàn chân trái, gửi bóng tới chỗ hẹn. Và chân phải, chỉ việc có mặt đúng giờ.", "Nhẹ", .6, M+": bốn nhịp", "CHẠY, ĐÙI, CHÂN TRÁI, CHÂN PHẢI", "M1"),
("Từ lúc <en>Banega</en> chuyền, tới lúc bóng rời chân phải, chưa đầy bốn giây. Bằng thời gian, bạn đọc xong một dòng tin nhắn.", "Nhẹ", .6, M+": thước thời gian 2,08 + 0,45 + 1,34 s", "3,9 s", "M1"),
("Cũng phải nói cho công bằng. Những con số này đo từ hình truyền hình, có thể lệch đôi chút. Còn cái đùi lùi bao nhiêu, thì chỉ có anh biết.", "Nhẹ", .5, V+": góc rộng", "Ước tính từ hình", "M1"),
("Xem lại lần nữa nhé. Lần này, đừng nhìn quả bóng. Hãy nhìn đôi chân anh, trong hai giây trước khi bóng tới.", "Nhấn", .4, V+": góc rộng 0", "NHÌN ĐÔI CHÂN", ""),
("...", "Lặng", 9.0, V+": xem lại trọn bàn thắng", "", "V1"),
("Ba lần chạm bóng. Mỗi lần, một bộ phận khác nhau. Và không lần nào, anh phải đứng lại.", "Nhấn", .8, V+": ăn mừng", "3 LẦN CHẠM", "V1 T2"),
]),
("5. Liên hệ", "Cùng nguyên lý, ngoài sân cỏ", [
("Trên đường chạy tiếp sức, bạn sẽ thấy đúng mẹo này. Người nhận gậy, không bao giờ đứng đợi.", "Nhẹ", .4, M+": hai vận động viên tiếp sức", "CHẠY TIẾP SỨC", "P2"),
("Người ấy chạy trước, khi đồng đội còn ở phía sau. Để lúc hai bàn tay gặp nhau, với cả hai, cây gậy gần như đứng yên.", "Nhẹ", .6, M+": tiếp sức, tốc độ gần bằng nhau", "GẦN NHƯ ĐỨNG YÊN", "P2"),
("Hôm ấy, có rất nhiều thứ lao về phía <en>Messi</en>. Một quả phạt đền hỏng. Sáu trận không bàn thắng. Cả một đất nước, đang chờ.", "Nhẹ", .6, V+": cận mặt Messi", "", "T1"),
("Có những thứ tới quá nhanh, để mà đứng lại đỡ. Muốn giữ được nó, bạn phải chạy cùng nó, một quãng.", "Nhấn", 1.0, V+": Messi ngửa mặt, hai tay chỉ trời", "CHẠY CÙNG NÓ, MỘT QUÃNG", ""),
("Con bọ chét nhảy lên, ở phút mười bốn. Và lần này, cả thế giới đều nhìn thấy.", "Nhấn", .8, V+": Messi ăn mừng", "", ""),
("Theo bạn, trong ba lần chạm ấy, lần nào khó nhất? Kể cho chúng tôi, ở phần bình luận nhé.", "Nhẹ", .5, V+": góc cao", "LẦN NÀO KHÓ NHẤT?", ""),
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
head = f"""# Kịch bản: Ai đã hãm quả bóng?

Bàn thắng của Lionel Messi, Nigeria 1-2 Argentina, World Cup 2018, 26/06/2018, phút 14. Giọng Trúc Ly, tốc độ chung {BASE}.

- **Thời lượng ước tính:** {mmss(t)} ({syl} âm tiết, {len(lines)} dòng). Đo lại sau khi có giọng đọc.
- **Câu hỏi:** Bóng lao tới hơn 50 km/h, ai đã hãm nó lại trên người Messi đang chạy?
- **Trả lời:** Anh chạy cùng chiều với bóng nên năng lượng va chạm còn chừng một nửa; đùi lùi theo lo phần còn lại.
- **Mã nguồn:** xem `research/source-ledger.csv`. File này được sinh từ `build-script.py`, hãy sửa ở đó.
"""
(D/"lines.json").write_text(json.dumps(lines, ensure_ascii=False, indent=1)+"\n", "utf8")
(D/"voiceover.md").write_text(head+"\n"+"\n\n".join(md)+"\n", "utf8")
(D/"voiceover.txt").write_text("\n".join(txt).strip()+"\n", "utf8")
print(mmss(t), syl, "âm tiết", len(lines), "dòng", {b: sum(l["beat"]==b for l in lines) for b in TEMPO})
