"""Nguồn duy nhất của lời dẫn. Sinh lines.json (cho giọng đọc và dựng hình), voiceover.md, voiceover.txt.
Từ và tên nước ngoài trong lời đọc bọc <en>...</en> để VieNeu đọc theo âm tiếng Anh; chữ sạch nằm ở narration, bản có thẻ ở speech.
Chạy: python3 jobs/toni-kroos-da-phat-thuy-dien-2018/script/build-script.py"""
import json, re
from pathlib import Path
D = Path(__file__).resolve().parent
TEMPO = {"Nhẹ": 1.0, "Dồn": 1.05, "Nhấn": 0.92, "Lặng": 0.92}
BASE = 1.25
V, M = "Video thực", "Mô phỏng"
# (tên phần, câu hỏi đang mở, [(lời, nhịp, nghỉ sau, hình, chú thích/bằng chứng, nguồn)])
S = [
("1. Hook", "Bóng nằm yên, góc sút hẹp. Vì sao anh không sút, mà lại chạm nhẹ một cái?", [
("Siêu phẩm, của số tám!", "Nhấn", 1.5, V+": khung 254-260, dừng hình", "SIÊU PHẨM CỦA SỐ 8, chùm sáng góc sút", "V1"),
("Hãy nhìn pha bóng này, và cảm nhận.", "Nhẹ", .15, V+": trở về góc rộng", "", "V1"),
("...", "Lặng", 9.6, V+": trọn bàn thắng tốc độ thật, ăn mừng", "Không chú thích", "V1"),
("Khoan. Tua lại. Dừng ở đây.", "Lặng", .6, V+": tua ngược về trước cú chạm", "", "V1"),
("Một quả đá phạt. Bóng đang nằm yên. Chẳng ai được phép lại gần. Bạn chỉ việc, sút thôi.", "Nhẹ", .6, V+": khung 48", "Khoanh bóng", "V1"),
("Vậy mà anh, lại chạm nhẹ một cái. Chưa tới hai mét.", "Nhấn", .8, V+": cú chạm", "CHẠM NHẸ", "V1"),
("Đang được sút, sao lại đem bóng cho người khác?", "Nhấn", .7, V, "SAO KHÔNG SÚT LUÔN?", ""),
("Siêu phẩm của số tám ư? Đúng vậy. Chỉ có điều, nó bắt đầu bằng đúng cái thứ, mà cả nước Đức hay đem ra chê anh.", "Nhấn", .5, V, "THỨ NGƯỜI TA HAY CHÊ", "T5"),
("Hãy cùng Giải Phẫu Bàn Thắng, đưa siêu phẩm này lên bàn mổ nhé.", "Nhẹ", .5, "Khung hình thành tấm ảnh trên bàn giải phẫu", "Tên kênh", ""),
]),
("2. Lời dẫn", "Người bị gọi là Toni chuyền ngang, sẽ làm gì?", [
("<en>World Cup</en> hai nghìn không trăm mười tám, thành phố <en>Sochi</en>. Đức gặp Thụy Điển. Nhà đương kim vô địch, vừa thua trận mở màn.", "Nhẹ", .4, V, "Sochi, 23/06/2018", "T1"),
("Đồng hồ đã sang phút bù giờ thứ năm. Tỉ số đang là một đều. Đức chỉ còn mười người, vì <en>Boateng</en> đã nhận thẻ đỏ.", "Nhẹ", .4, V, "90+5', 1-1, 10 người", "T1 T2"),
("Nếu cứ thế mà hòa, thì sau hai trận, họ mới có đúng một điểm. Mép vực, là ngay dưới chân.", "Nhẹ", .5, V, "Hòa: 1 điểm sau 2 trận", "T1"),
("Người đứng trước quả bóng này, là <en>Toni Kroos</en>. Và anh đang mắc nợ.", "Nhấn", .5, V+": cận mặt Kroos", "TONI KROOS", "V1"),
("Bàn thua của Đức ở hiệp một, bắt đầu từ một đường chuyền hỏng. Của chính anh.", "Nhẹ", .5, V, "Lỗi của Kroos", "T3"),
("Sau trận, anh nhận lỗi, rồi nói đại ý thế này. Chuyền bốn trăm đường một trận, thì cũng phải có một, hai đường không tới nơi chứ.", "Nhẹ", .6, V, "400 đường chuyền", "T3"),
("Bốn trăm đường chuyền. Người ta khen anh vì con số ấy. Mà chê anh, cũng vì con số ấy.", "Nhẹ", .5, V, "", "T5"),
("Ở Đức, anh có một biệt danh, <en>Querpass Toni</en>. Dịch ra là, Toni chuyền ngang.", "Nhấn", .6, V, "QUERPASS-TONI: Toni chuyền ngang", "T5"),
("Ý là, anh chỉ toàn chuyền cho chắc ăn. Sang trái, sang phải, chẳng đi tới đâu.", "Nhẹ", .5, M, "", "T5"),
("Nhớ biệt danh ấy nhé. Lát nữa, nó sẽ quay lại, theo một cách khá buồn cười.", "Nhẹ", .6, V, "", ""),
]),
("3a. Khe cửa", "Từ chỗ này, khung thành to cỡ nào?", [
("Trước hết, hãy đứng vào chỗ của anh. Bóng đặt ở sát mép vòng cấm, tít bên cánh trái.", "Nhẹ", .4, V+": khung 48", "Vị trí bóng", "V1"),
("Bình thường, ở chỗ này, người ta sẽ tạt. Nhưng bạn đếm thử xem, trong kia có bao nhiêu người.", "Nhẹ", .5, V+": khung 48, vòng cấm", "TẠT?", "V1"),
("Bốn áo trắng. Tám áo xanh. Chưa kể thủ môn. Tạt vào đó, là ném một cái bánh vào giữa bầy chim, rồi hy vọng con chim của mình bắt được.", "Nhẹ", .6, V, "4 và 8", "V1"),
("Tới giữa khung thành, khoảng hai mươi ba mét. Xa thì cũng xa. Nhưng xa, chưa phải là vấn đề.", "Nhẹ", .5, V, "23 m", "V1"),
("Vấn đề, là chếch.", "Nhấn", .7, M+": sân từ trên", "CHẾCH", "V1"),
("Khung thành rộng hơn bảy mét. Nhưng bạn thử nhìn một cánh cổng từ bên hông mà xem. Nó bị bóp lại.", "Nhẹ", .5, M, "7,32 m", "L1"),
("Từ chỗ <en>Kroos</en>, bảy mét ấy, trông chỉ còn như, chưa tới ba mét.", "Nhấn", .6, M, "như 2,8 m", "V1"),
("Chúng tôi đo góc nhìn. Từ cột này sang cột kia, vỏn vẹn, bảy độ.", "Nhẹ", .6, M, "7°", "V1"),
("Bảy độ, là to hay nhỏ? Đá phạt đền, góc ấy là gần ba mươi bảy độ. Gấp năm lần.", "Nhẹ", .6, M, "37° và 7°", "L1"),
("Hoặc thế này. Bạn đứng ở cuối phòng khách, nhìn một cánh cửa ra vào, cách bảy mét. Bề ngang cánh cửa ấy, chính là khung thành của anh.", "Nhẹ", .5, M, "Cửa 0,9 m, cách 7 m", "V1"),
("Bạn phải sút một quả bóng, lọt qua cánh cửa đó. Trong lúc có một ông thủ môn cao gần hai mét, đứng chắn.", "Nhẹ", .6, M, "", ""),
("Những con số này từ đâu ra? Vạch sân có kích thước theo luật. Từ đó, chúng tôi tính ngược ra chỗ đặt máy quay, rồi đo lại từng người.", "Nhẹ", .5, V+": vạch sân sáng lên", "Vạch sân theo luật", "V1 L1"),
("Mà bảy độ, là khi chưa có ai đứng giữa. Trên thực tế, có hai người.", "Nhấn", .7, V+": hai người hàng rào", "", "V1"),
]),
("3b. Hàng rào", "Hàng rào hai người che được bao nhiêu?", [
("Số bảy, là <en>Larsson</en>. Số hai mươi mốt, là <en>Durmaz</en>. Chính anh này, vừa phạm lỗi để Đức được đá phạt.", "Nhẹ", .5, V, "LARSSON, DURMAZ", "T4 V1"),
("Hai người thôi à? Hàng rào gì mà mỏng thế?", "Nhẹ", .5, V, "", ""),
("Đừng vội cười. Khung thành đang hẹp thế kia, thì cần gì nhiều người.", "Nhẹ", .5, V, "", ""),
("Hãy tưởng tượng, quả bóng là một ngọn đèn. Mỗi người đứng trước nó, sẽ đổ một cái bóng dài, về phía khung thành.", "Nhẹ", .5, M+": chùm sáng và hai vệt bóng", "Bóng đổ của hàng rào", ""),
("Cái bóng của <en>Durmaz</en>, phủ gần kín phía cột gần.", "Nhẹ", .4, M, "", "V1"),
("Cái bóng của <en>Larsson</en>, phủ từ gần giữa khung thành, ra tới tận cột xa.", "Nhẹ", .5, M, "", "V1"),
("Cộng lại, hai người ấy che mất, chừng bốn phần năm khung thành.", "Nhấn", .6, M, "80%", "V1"),
("Chỉ còn một khe sáng, rộng khoảng mét rưỡi, gần chính giữa. Mà ở giữa, thì có ai?", "Nhẹ", .8, M, "khoảng 1,5 m", "V1"),
("Thủ môn, <en>Olsen</en>. Đứng ngay đấy, chờ sẵn.", "Nhấn", .6, M+" và khung 72", "OLSEN", "V1"),
("Tất nhiên, đó là với đường bóng đi thẳng, thấp hơn đầu người. Bóng vẫn có thể vòng qua, hoặc bổng qua.", "Nhẹ", .4, M, "Chỉ tính đường thẳng, dưới đầu người", ""),
("Nhưng bạn thấy vấn đề rồi đấy. Hàng rào này, được xếp rất khéo. Từng bước chân, đều tính cho đúng một quả bóng, nằm ở đúng một chỗ.", "Nhẹ", .5, V, "", ""),
("Vậy nếu quả bóng, không còn nằm ở chỗ đó nữa?", "Nhấn", 1.1, V, "NẾU BÓNG ĐỔI CHỖ?", ""),
]),
("3c. Cú chạm", "Dời bóng chưa tới hai mét thì được gì?", [
("Đây rồi. Cú chạm.", "Nhấn", .8, V+": khung 54-62 chậm", "CÚ CHẠM", "V1"),
("Nhẹ như người ta đẩy cốc nước sang cho bạn, trên bàn ăn. Bóng lăn tới chân <en>Marco Reus</en>.", "Nhẹ", .5, V, "REUS", "V1"),
("<en>Reus</en> đã đứng sẵn ở đó từ trước. Cách bóng, chừng hai mét rưỡi. Ai cũng nhìn thấy anh. Mà không ai thấy có gì lạ.", "Nhẹ", .6, V+": khung 48", "2,5 m", "V1"),
("Bóng đi được bao xa? Một phẩy chín mét.", "Nhấn", .6, V, "1,9 m", "V1"),
("Nhưng hướng đi mới đáng xem. Nó không tiến gần tới vạch cầu môn. Nó lùi ra xa hơn một chút, và chui vào phía trong.", "Nhẹ", .5, M+": sân từ trên", "Vào trong 1,7 m; lùi 0,9 m", "V1"),
("Món lời đầu tiên: góc nhìn. Từ bảy độ, lên hơn tám độ rưỡi.", "Nhẹ", .5, M, "7,1° lên 8,6°", "V1"),
("Nghe bèo bọt nhỉ? Nhưng thế là khung thành, vừa to thêm một phần năm. Miễn phí.", "Nhẹ", .5, M, "+20%", "V1"),
("Lạ ở chỗ, lùi ra xa vạch, mà khung thành lại to lên. Vì cái thiệt lớn nhất của anh, không phải là xa. Là chếch.", "Nhẹ", .5, M, "", "V1"),
("Như cầm một tờ giấy, nhìn từ cạnh. Đưa nó lại gần mắt, vẫn chỉ thấy một vệt mỏng. Nhưng xoay đi một chút thôi, là thấy cả trang.", "Nhẹ", .6, M+": tờ giấy xoay", "", ""),
("Cánh cửa ở phòng khách ban nãy, giống như bạn được bước lại gần, hơn một mét.", "Nhẹ", .5, M, "7 m còn 6 m", "V1"),
("Món lời thứ hai, lớn hơn nhiều. Hãy nhìn lại hai cái bóng.", "Nhấn", .6, M+": ngọn đèn dời theo bóng", "", ""),
("Ngọn đèn dời đi, nhanh hơn hai người kia. Và hai cái bóng, trượt khỏi khung thành.", "Nhẹ", .7, M, "", "V1"),
("Cái bóng của <en>Durmaz</en>, văng hẳn ra ngoài. Anh ấy đang đứng gác, một khoảng trời trống không.", "Nhẹ", .5, M, "", "V1"),
("Còn <en>Larsson</en>, từ chỗ canh cột xa, bỗng thành người canh cột gần.", "Nhẹ", .5, M, "", "V1"),
("Lúc nãy, họ che bốn phần năm khung thành. Giờ, chỉ còn một phần ba.", "Nhấn", .8, M, "80% còn 33%", "V1"),
("Họ không làm gì sai cả. Họ vẫn đứng đúng chỗ. Chỉ là, đúng chỗ cho một quả bóng khác.", "Nhấn", .8, V+": khung 72", "", ""),
("Bạn thử nghĩ mà xem. Cả hai người, cộng thêm một thủ môn, vừa mất công, xếp hàng cho thật chuẩn.", "Nhẹ", .5, V, "", ""),
("Một hàng rào thì khó mà xê dịch. Nhưng quả bóng, thì chỉ cần một cái chạm.", "Nhẹ", .6, V, "", ""),
("Đây chính là chỗ mà lần đầu xem, chúng ta bỏ lỡ. Mắt ta đợi cú sút. Còn trận đấu, thì vừa đổi khác, ở ngay trước đó.", "Nhấn", .7, V+": khung 56-76", "", "V1"),
("Tiện thể, sao phải nhờ tới <en>Reus</en>? Sao anh không tự gẩy bóng, rồi tự sút?", "Nhẹ", .5, V, "TỰ CHẠM, TỰ SÚT?", ""),
("Vì luật cấm. Người đá phạt đã chạm bóng rồi, thì phải đợi một người khác chạm, mới được chạm tiếp.", "Nhẹ", .5, V, "Luật 13", "L2"),
("Nên <en>Reus</en> đặt gầm giày lên quả bóng, hãm nó lại, rồi rút chân. Xong việc. Bóng lại nằm yên, như vừa được đặt xuống.", "Nhẹ", .5, V+": khung 66-80", "HÃM BÓNG", "V1"),
("Hay thế, sao không ai làm mãi? Vì cú chạm ấy, có giá của nó.", "Nhấn", .7, V, "CÁI GIÁ", ""),
]),
("3d. Đồng hồ", "Khe cửa mở được bao lâu?", [
("Luật bắt hàng rào đứng xa chín mét. Nhưng chỉ tới khi, bóng lăn.", "Nhấn", .6, V+": khung 48-60", "9,15 m, tới khi bóng lăn", "L2"),
("Ngay khi <en>Kroos</en> chạm bóng, còng tay được tháo. <en>Larsson</en> và <en>Durmaz</en>, lao ra.", "Dồn", .4, V+": khung 60-90", "", "V1"),
("Từ cú chạm, tới cú sút, là một phẩy một giây.", "Nhẹ", .6, V, "1,1 s", "V1"),
("Một phẩy một giây, là ít hay nhiều? Thả một quả bóng từ mái nhà hai tầng. Nó vừa chạm đất, là hết giờ.", "Nhẹ", .5, M, "½gt² = 6 m", ""),
("Trong ngần ấy, bóng phải lăn sang, phải được hãm lại. Rồi <en>Kroos</en> phải chạy đà, canh chân, và vung.", "Nhẹ", .5, V, "", "V1"),
("Đà chạy của anh, từ chỗ gẩy bóng tới chỗ cắm chân trụ, chỉ hơn hai mét rưỡi. Bằng chiều dài một chiếc giường, thêm một bước chân.", "Nhẹ", .5, V+": khung 60-88", "hơn 2,5 m", "V1"),
("Còn <en>Larsson</en>? Lúc đầu, anh ấy cách bóng hơn chín mét. Lúc <en>Kroos</en> sút, chỉ còn hơn năm mét.", "Nhẹ", .5, V+": khung 90", "9,1 m còn 5,2 m", "V1"),
("Đoạn nước rút cuối, cứ mỗi một phần mười giây trôi qua, anh ấy lại gần thêm, chừng nửa mét.", "Nhẹ", .5, V, "0,1 s = 0,5 m", "V1"),
("Thử tính tiếp nhé. Nếu bóng tới chậm, thêm ba phần mười giây nữa thôi, thì <en>Larsson</en>, chỉ còn cách, ba mét rưỡi. Lối đi vòng qua người anh ấy, hẹp lại thấy rõ.", "Nhẹ", .6, M, "Giả sử chậm 0,3 s: còn 3,5 m", "V1"),
("Nên đường chuyền ấy, không được nhẹ quá. Mà cũng không được mạnh, vì <en>Reus</en> phải hãm nó chết đứng, chỉ bằng một chạm.", "Nhẹ", .5, V+": khung 60-76", "", "V1"),
("Càng tới gần ngọn đèn, thì cái bóng, càng phình to ra.", "Nhẹ", .5, M, "", ""),
("Chúng tôi tính lại, đúng ở khoảnh khắc chân chạm bóng. Hai người ấy, lại che gần kín khung thành. Chín phần mười.", "Nhấn", .9, M, "92%", "V1"),
("Cả cái góc xa, nơi quả bóng sẽ tới, lúc này nằm gọn, sau lưng <en>Larsson</en>.", "Nhấn", .8, M, "", "V1"),
("Khoan đã. Thế thì công cốc à?", "Nhẹ", .8, V, "CÔNG CỐC?", ""),
("Cửa mở ra, rồi cửa đóng lại. Tất cả, trong hơn một giây. Và khi nó gần sập hẳn, <en>Kroos</en> mới sút.", "Nhẹ", .6, V, "", "V1"),
("Nhưng nhìn kỹ <en>Larsson</en> mà xem. Lúc trước, anh ấy là một bức tường. Giờ, anh ấy là một người đang chạy.", "Nhẹ", .5, V+": khung 260", "TƯỜNG / NGƯỜI ĐANG CHẠY", "V1"),
("Bức tường, thì đứng sát nhau, và bật nhảy được. Người đang chạy, thì hai chân còn bận chạy.", "Nhẹ", .5, V, "", ""),
("Và bên hông một người đang chạy, luôn có khoảng trống. Vấn đề là, khoảng trống ấy, lại không hướng về khung thành.", "Nhẹ", .5, M, "", "V1"),
("Vậy thì, làm sao sút một quả bóng, ra chỗ không có khung thành, mà vẫn vào lưới?", "Nhấn", 1.1, V, "SÚT RA NGOÀI, MÀ VẪN VÀO?", ""),
]),
("3e. Đường cong", "Sút ra ngoài mà vẫn vào lưới bằng cách nào?", [
("Nhìn chân phải của anh. Nó không đấm thẳng vào giữa quả bóng. Nó quệt, bằng lòng trong bàn chân.", "Nhẹ", .5, V+": khung 254-262", "LÒNG TRONG", "V1"),
("Bóng rời chân, khoảng một trăm mười cây số một giờ. Nhanh hơn xe máy bạn đi trên quốc lộ, và vừa bay, vừa xoay.", "Nhẹ", .5, V, "khoảng 110 km/h", "V1"),
("Bây giờ, hãy kẻ một đường thẳng, theo đúng hướng bóng vừa bay ra.", "Nhẹ", .5, M+": sân từ trên", "", "V1"),
("Nó không tới góc khung thành. Nó không tới cột. Nó đi ra ngoài cột xa, chừng, mười mét.", "Nhấn", .9, M, "lệch ra ngoài 10 m", "V1"),
("Mười mét! Nếu bóng không xoáy, thì đây là một trong những cú sút dở nhất giải.", "Nhẹ", .6, M, "Mô hình: bỏ xoáy", ""),
("Vậy mà ngay từ lúc vung chân, anh đã phải tin, rằng nó sẽ quay về.", "Nhẹ", .6, V, "", ""),
("Nhờ hướng đi ấy, bóng lách qua bên hông <en>Larsson</en>, cách người anh ấy, chừng bảy mươi phân.", "Nhẹ", .5, V+": khung 262-268", "0,7 m", "V1"),
("Bên này là <en>Larsson</en>. Còn bên kia, là <en>Reus</en>, đang đứng im như một cái cọc. Cũng cách đường bóng, chừng bảy mươi phân.", "Nhẹ", .5, V+": khung 262", "0,7 m mỗi bên", "V1"),
("Một bên là đối thủ, một bên là đồng đội. Quả bóng, xỏ qua giữa hai người, như xỏ chỉ qua lỗ kim.", "Nhẹ", .5, M, "", "V1"),
("Và nó không bổng lên đầu ai cả. Lúc qua <en>Larsson</en>, nó mới ngang tầm ngực.", "Nhẹ", .5, V, "cao 1,3 m", "V1"),
("Lúc đó, bóng mới bay được, hai phần mười giây. Bạn chớp mắt một cái, là nó đã qua.", "Nhẹ", .5, V, "0,2 s", "V1"),
("Rồi, nó rẽ.", "Nhấn", .9, V+": khung 270-280, vệt bóng", "RẼ", "V1"),
("Quả bóng xoay, kéo lớp không khí quanh mình xoay theo. Một bên, gió trôi nhanh. Bên kia, gió bị cản lại.", "Nhẹ", .5, M, "Hiệu ứng Magnus", ""),
("Bóng hất gió sang một phía. Và gió, đẩy trả nó sang phía kia.", "Nhẹ", .5, M, "", ""),
("Mạnh cỡ nào? Theo mô hình của chúng tôi, lúc mới rời chân, lực đẩy ngang ấy, xấp xỉ bằng trọng lượng của chính quả bóng.", "Nhẹ", .6, M, "Lực ngang gần bằng trọng lực", "V1"),
("Tức là, với quả bóng này, có tới hai lực hút trái đất. Một cái kéo xuống cỏ. Một cái, kéo về phía khung thành.", "Nhẹ", .6, M, "", ""),
("Bạn thử buộc một sợi dây thun vào quả bóng, đầu kia móc vào cột xa, rồi đá thẳng ra ngoài. Nó sẽ đi, y như thế.", "Nhẹ", .6, M, "Hình dung, không phải mô hình", ""),
("Cộng dồn lại, trên quãng đường hơn hai mươi mét, nó uốn sang ngang, hơn ba mét.", "Nhấn", .6, M, "3,2 m", "V1"),
("Ba mét, là gần bằng nửa khung thành. Tức là, nhìn theo đường bóng ban đầu, thì gần như ai cũng sẽ đoán sai, chỗ nó đến.", "Nhẹ", .6, M, "", "V1"),
("Hàng rào che đường thẳng. Nên anh, không dùng đường thẳng.", "Nhấn", .8, V, "", ""),
]),
("3f. Thủ môn", "Olsen có lỗi không?", [
("Còn <en>Olsen</en>, thì sao? Anh ấy đứng ngay đó cơ mà.", "Nhẹ", .5, V, "OLSEN", "V1"),
("Thủ môn cũng phải chọn. Bóng ở bên cánh, nên anh ấy đứng lệch về phía cột gần. Đúng bài.", "Nhẹ", .4, M, "", "V1"),
("Nhưng thế nghĩa là, cột xa nằm cách anh ấy, hơn năm mét rưỡi.", "Nhẹ", .5, M, "5,7 m", "V1"),
("Và có một chuyện nữa. Nối một đường, từ mắt <en>Olsen</en>, tới quả bóng, lúc nó rời chân. Ai đang đứng ở giữa?", "Nhẹ", .9, M, "AI Ở GIỮA?", ""),
("<en>Larsson</en>. Gần như, đúng ngay trên đường ấy.", "Nhấn", .6, M, "LARSSON", "V1"),
("Người lao ra để cứu <en>Olsen</en>, rất có thể, lại đang che mắt <en>Olsen</en>.", "Nhẹ", .6, V, "Suy luận từ vị trí đo", "V1"),
("Bóng bay hết, chưa tới một giây. Không phẩy chín giây, tính tròn. Trừ đi phản xạ, còn chừng bảy phần mười.", "Nhẹ", .5, M, "0,9 s", "V1"),
("Trong bảy phần mười giây, anh ấy phải băng qua hơn nửa khung thành, rồi bật lên, ngang tầm hai mét.", "Nhẹ", .5, V+": khung 100-114", "", "V1"),
("Mà bóng, thì lúc đầu, lại đang bay ra ngoài. Nếu tin vào mắt mình, có khi anh ấy đã đứng yên, và nhìn nó đi hết biên.", "Nhẹ", .6, M, "", ""),
("Và nhìn này.", "Nhẹ", .6, V+": khung 113", "", "V1"),
("Găng tay anh ấy, đã vươn tới ngay cạnh quả bóng. Trên hình, chỉ còn cách, cỡ một quả bóng nữa.", "Nhẹ", .6, V, "", "V1"),
("Đó là một pha bay người rất hay. Chỉ thiếu, đúng một quả bóng.", "Nhấn", .7, V, "", ""),
("Nếu <en>Larsson</en> chắn được một chút. Nếu <en>Olsen</en> thấy sớm hơn một chút. Bóng đá, toàn những chữ một chút như thế.", "Nhẹ", .6, V, "", ""),
("Cú sút này không thắng một thủ môn tồi. Nó thắng một thủ môn, đã làm gần như đúng hết.", "Nhẹ", .6, V, "", ""),
]),
("3g. Sai số", "Khó tới mức nào?", [
("Vậy, cú sút ấy khó cỡ nào? Chúng tôi cho máy tính sút lại, mỗi lần chỉ đổi một chút xíu.", "Nhẹ", .5, M+": khung thành nhìn thẳng", "Mô hình", "V1"),
("Bóng thật đi vào đây. Cao hai mét. Cách cột xa, khoảng một mét hai.", "Nhẹ", .5, M, "2,0 m; 1,2 m", "V1"),
("Trước đó, nó đã leo lên tới gần hai mét tư, ngang với xà ngang, rồi mới chịu cúi xuống.", "Nhẹ", .5, M, "Đỉnh 2,4 m", "V1"),
("Giảm xoáy đi, một phần tư. Bóng ra ngoài cột.", "Dồn", .6, M, "XOÁY -25%: RA NGOÀI", "V1"),
("Chếch lên, một độ. Bóng dội xà ngang.", "Dồn", .6, M, "CAO +1°: XÀ NGANG", "V1"),
("Lệch vào trong, một độ. Bóng dịch bảy mươi lăm phân, về đúng phía găng tay <en>Olsen</en>.", "Dồn", .6, M, "NGANG 1°: 0,75 m", "V1"),
("Ba phép thử, mỗi phép chỉ xê dịch chút xíu. Hai lần hỏng ăn. Một lần, phải trông vào thủ môn.", "Nhẹ", .5, M, "", "V1"),
("Một độ, là bao nhiêu? Là cái kim phút của đồng hồ, nhích đi, trong mười giây.", "Nhẹ", .6, M, "1° = 10 giây kim phút", ""),
("Mà anh sút vào quả bóng này, ở giây gần cuối cùng của trận đấu, khi cả nước Đức nín thở, và chính anh, đang mắc nợ một bàn thua.", "Nhẹ", .7, V+": cận mặt Kroos", "", "V1 T3"),
("Điều lạ nhất, là gì bạn biết không? Ban đầu, anh định tạt.", "Nhẹ", .6, V, "Ban đầu: TẠT", "T6"),
("<en>Kroos</en> kể lại như thế. Hai người đổi ý, ngay tại chỗ, chỉ mấy giây trước khi bóng lăn.", "Nhẹ", .5, V, "", "T6"),
("Nên đừng tưởng tượng anh cầm thước đo góc. Anh không tính bảy độ, hay tám độ rưỡi. Anh chỉ cảm thấy, chỗ này, chưa đẹp.", "Nhẹ", .6, V, "", ""),
("Và đẩy nó sang chỗ đẹp hơn.", "Nhấn", .9, V+": khung 56-62", "", ""),
("Bao nhiêu năm đá bóng, bao nhiêu nghìn đường chuyền. Có lẽ, cảm giác ấy, chính là thước đo góc của anh.", "Nhẹ", .7, V, "", ""),
]),
("4. Kết", "Đang được sút, sao lại chạm nhẹ một cái?", [
("Vậy, đang được sút, sao anh lại đem bóng cho người khác?", "Nhẹ", 1.2, V+": tấm ảnh ở hook", "Câu hỏi quay lại", ""),
("Vì hàng rào, canh một quả bóng. Nên anh, đổi quả bóng ấy đi.", "Nhấn", 1.3, V+": khung 48 và 88 cạnh nhau", "ĐỔI CHỖ QUẢ BÓNG", ""),
("Ghép lại nhé. Một cú chạm, một phẩy chín mét. <en>Reus</en> hãm bóng. Hàng rào lao ra. Một phẩy một giây sau, bóng rời chân, hướng ra ngoài. Rồi cong về, góc xa.", "Nhẹ", .6, M+": sân từ trên", "", "V1"),
("Và bạn có nhận ra không? Cú chạm mở đầu ấy, gọi đúng tên, thì là gì?", "Nhẹ", 1.0, V+": khung 56-66", "LÀ GÌ?", ""),
("Một đường chuyền ngang.", "Nhấn", 1.2, V, "MỘT ĐƯỜNG CHUYỀN NGANG", ""),
("Toni chuyền ngang, đã cứu cả nước Đức, bằng một đường chuyền ngang. Dài chưa tới hai mét.", "Nhấn", .9, V+": cận mặt Kroos", "QUERPASS-TONI", "T5"),
("Nói cho công bằng: khoảng cách, góc, và tốc độ, là chúng tôi đo từ hình truyền hình, nên chỉ gần đúng. Các cú sút thử, là kết quả của mô hình.", "Nhẹ", .5, V, "Đo / Mô hình / Có nguồn", ""),
("Xem lại nhé. Lần này, đừng chờ cú sút. Hãy nhìn, cú chạm.", "Nhẹ", .5, V, "NHÌN CÚ CHẠM", ""),
("...", "Lặng", 9.4, V+": xem lại: chạm, sút, lưới, ăn mừng", "Không chú thích", "V1"),
("Bốn ngày sau, Đức thua Hàn Quốc không hai, và bị loại ngay từ vòng bảng. Bàn thắng này, rốt cuộc, không cứu được giải đấu của họ.", "Nhẹ", .6, V, "Hàn Quốc 2-0 Đức", "T7"),
("Nhưng nhiều năm sau, người ta vẫn nhớ nó. Đâu phải bàn thắng nào, cũng cần một chiếc cúp, để được nhớ.", "Nhấn", 1.0, V, "", ""),
]),
("5. Liên hệ", "Nguyên lý này còn ở đâu quanh ta?", [
("Bạn đã bao giờ đi xem bóng đá ở quán, mà ngồi trúng ngay sau cái cột nhà chưa?", "Nhẹ", .6, M+": quán, cột nhà, màn hình", "", ""),
("Cái cột che mất nửa màn hình. Bạn bảo chủ quán dời cột, thì không được rồi. Dời ti vi, chắc cũng không.", "Nhẹ", .5, M, "", ""),
("Nên bạn làm gì? Bạn nhấc ghế, nhích sang, một gang tay.", "Nhẹ", .6, M, "", ""),
("Cái cột vẫn ở đấy. Màn hình vẫn ở đấy. Mà tự nhiên, thấy hết.", "Nhấn", .9, M, "", ""),
("<en>Kroos</en> cũng làm đúng như vậy. Hàng rào là cái cột. Khung thành là màn hình. Còn cái ghế của anh, là quả bóng.", "Nhẹ", .7, V+": khung 48 rồi 88", "", ""),
("Có những bức tường ngoài đời, cũng vậy. Ta cứ nghĩ, phải sút mạnh hơn, để xuyên qua nó.", "Nhẹ", .6, V, "", ""),
("Trong khi có lúc, chỉ cần chịu khó, dời quả bóng của mình đi, một chút.", "Nhấn", 1.2, V, "", ""),
("Còn bạn, nếu đứng trước quả bóng ấy, ở phút cuối cùng, bạn sẽ sút luôn, tạt vào, hay chạm nhẹ cho đồng đội? Kể tôi nghe ở phần bình luận nhé.", "Nhẹ", .4, V, "", ""),
("Và nếu bạn có một bàn thắng muốn được giải mã, hãy gọi tên nó. Hẹn gặp lại.", "Nhẹ", 1.0, "Màn kết kênh", "", ""),
]),
]
NEW = {}
RATE = 4.85  # âm tiết/giây ở tốc độ gốc, đo từ đoạn đọc thử Trúc Ly
lines, md, txt, t, n = [], [], [], 0.0, 0  # hook dùng mã HK, phần sau dùng SC: sửa hook không làm lệch các mã sau
mmss = lambda x: f"{int(x)//60}:{int(x)%60:02d}"
for part, q, rows in S:
    body, start = [], t
    for speech, beat, pause, vis, ev, src in rows:
        if speech != "..." and not part.startswith("1."): pause = round(pause + .13, 2)  # thở thêm một chút giữa các câu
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
head = f"""# Kịch bản: Đang được sút, sao lại chạm nhẹ một cái?

Bàn đá phạt của Toni Kroos, Đức 2-1 Thụy Điển, 23/06/2018. Giọng Trúc Ly, tốc độ chung {BASE}.

- **Thời lượng ước tính:** {mmss(t)} ({syl} âm tiết, {len(lines)} dòng). Đo lại sau khi có giọng đọc.
- **Câu hỏi:** Bóng đang nằm yên, góc sút hẹp: vì sao Kroos không sút luôn mà chạm nhẹ cho Reus?
- **Trả lời:** Hàng rào được xếp cho một quả bóng ở một chỗ. Dời bóng 1,9 m thì hàng rào canh nhầm chỗ, góc rộng thêm một phần năm; rồi cú sút cong vòng qua người đang lao ra.
- **Nhịp:** Nhẹ, Dồn, Nhấn, Lặng theo `docs/dinh-huong.md`.
- **Mã nguồn:** xem `research/source-ledger.csv`. File này được sinh từ `build-script.py`, hãy sửa ở đó.
"""
(D/"lines.json").write_text(json.dumps(lines, ensure_ascii=False, indent=1)+"\n", "utf8")
(D/"voiceover.md").write_text(head+"\n"+"\n\n".join(md)+"\n", "utf8")
(D/"voiceover.txt").write_text("\n".join(txt).strip()+"\n", "utf8")
print(mmss(t), syl, "âm tiết", len(lines), "dòng", {b: sum(l["beat"]==b for l in lines) for b in TEMPO})
