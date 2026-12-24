"""Nguồn duy nhất của lời dẫn. Sinh lines.json (cho giọng đọc và dựng hình), voiceover.md, voiceover.txt.
Từ và tên nước ngoài trong lời đọc bọc <en>...</en> để VieNeu đọc theo âm tiếng Anh; chữ sạch nằm ở narration, bản có thẻ ở speech.
Chạy: python3 jobs/james-rodriguez-vo-le-xoay-nguoi-uruguay-2014/script/build-script.py"""
import json, re
from pathlib import Path
D = Path(__file__).resolve().parent
TEMPO = {"Nhẹ": 1.0, "Dồn": 1.05, "Nhấn": 0.92, "Lặng": 0.92}
BASE = 1.25
V, M = "Video thực", "Mô phỏng"
# (tên phần, câu hỏi đang mở, [(lời, nhịp, nghỉ sau, hình, chú thích/bằng chứng, nguồn)])
S = [
("1. Hook", "Quay lưng về khung thành, sao anh biết phải sút vào đâu?", [
("Siêu phẩm, của số mười!", "Nhấn", 1.5, V+": khung 1190-1204, dừng hình", "SIÊU PHẨM CỦA SỐ 10, viền neon, sóng radar", "V1"),
("Hãy nhìn pha bóng này, và cảm nhận.", "Nhẹ", .15, V+": trở về góc rộng", "", "V1"),
("...", "Lặng", 9.6, V+": trọn bàn thắng tốc độ thật, ăn mừng", "Không chú thích", "V1"),
("Khoan. Tua lại. Dừng ở đây.", "Lặng", .6, V+": tua ngược, dừng ở khung 1204", "", "V1"),
("Bạn đọc rất rõ con số trên lưng anh, đúng không? Đó là vì, máy quay này đứng ở phía khung thành.", "Nhẹ", .6, V+": phóng vào số 10", "Khoanh số 10", "V1"),
("Tức là lúc này, anh đang quay lưng lại với khung thành.", "Nhấn", .8, V+": mũi tên hướng mặt và hướng khung thành", "KHUNG THÀNH Ở SAU LƯNG", "V1"),
("Vậy làm sao anh biết, phải sút vào đâu?", "Nhấn", .7, V, "SÚT VÀO ĐÂU?", ""),
("Siêu phẩm của số mười ư? Đúng vậy. Chỉ có điều, nó đã được vẽ xong, trước cả khi bóng tới người số mười.", "Nhấn", .4, V+": nét vẽ đường bóng", "ĐƯỢC VẼ TRƯỚC", ""),
("Hãy cùng Giải Phẫu Bàn Thắng, đưa siêu phẩm này lên bàn mổ nhé.", "Nhẹ", .5, "Khung hình thành tấm ảnh trên bàn giải phẫu", "Tên kênh", ""),
]),
("2. Lời dẫn", "Thứ gì trên sân không bao giờ chạy?", [
("Sân <en>Maracana</en>, thành phố <en>Rio</en>, ngày hai mươi tám tháng sáu, năm hai nghìn không trăm mười bốn. Vòng mười sáu đội, <en>World Cup</en>. Colombia gặp Uruguay.", "Nhẹ", .35, V+": toàn cảnh", "Ngày, sân, vòng đấu", "T1 T2"),
("Phút hai mươi tám. Vẫn không không.", "Nhẹ", .35, V, "28' : 0 - 0", "T1"),
("Uruguay vắng <en>Luis Suarez</en>. Anh đang bị treo giò, sau cú cắn nổi tiếng ở trận trước.", "Nhẹ", .4, V, "Suárez: treo giò", "T1"),
("Còn Colombia, thì chưa một lần nào trong lịch sử, vào tới tứ kết.", "Nhẹ", .5, V, "Tứ kết: chưa bao giờ", "T1"),
("Số mười của họ mới hai mươi hai tuổi. Áo anh ghi là <en>Jayms</en>. Nhưng gọi thế, là anh không quay lại đâu. Người Colombia đọc là, <en>James</en>.", "Nhẹ", .5, V+": lưng áo JAMES", "JAMES, đọc là Ha-mét", "V1 T3"),
("Trước khi vào việc, tôi đố bạn một câu. Trên sân, cầu thủ chạy, bóng chạy, trọng tài cũng chạy. Thứ gì, không bao giờ chạy?", "Nhẹ", .7, V, "THỨ GÌ KHÔNG BAO GIỜ CHẠY?", ""),
("Nhớ lấy câu đố ấy. Cả bàn thắng này, nằm trong câu trả lời.", "Nhấn", .6, V, "", ""),
]),
("3a. Quả bóng không của ai", "Từ một pha bóng lộn xộn, James có gì?", [
("Bắt đầu, từ một pha bóng chẳng có gì đẹp cả. Uruguay vừa bay người, đánh đầu phá bóng ra ngoài.", "Nhẹ", .35, V+": góc cao 440-500", "Khoanh bóng", "V1 T1"),
("Lúc ấy, <en>James</en> đứng ngay sát vòng cung trước vòng cấm. Rồi anh làm một việc hơi ngược đời.", "Nhẹ", .4, V+": góc rộng 48", "Vòng James", "V1 M1"),
("Đồng đội chờ bóng ở phía trước, còn anh thì lùi lại. Rời xa khung thành, gần hai mét.", "Nhẹ", .5, V+": góc rộng 48-98", "gần 2 m", "M1"),
("Ít thôi. Nhưng đủ để bước ra khỏi hàng hậu vệ. Hậu vệ thì canh khung thành, chẳng ai muốn đuổi theo một người đang đi lùi.", "Nhẹ", .5, M+": bản đồ sân", "", "M1"),
("Bóng bay lơ lửng, tới chỗ một người áo vàng: <en>Abel Aguilar</en>.", "Nhẹ", .35, V+": góc cao 500-535", "Aguilar", "V1 T1"),
("Anh ấy không khống chế. Anh ấy đánh đầu luôn, trả bóng lên phía trước.", "Nhẹ", .5, V+": góc cao 520-548", "", "V1"),
("Một đường chuyền, chừng mười một mét. Ở trên trời, khoảng một phẩy hai giây.", "Nhẹ", .5, V+": góc cao, đường bóng", "11 m; 1,2 s", "M1"),
("Một phẩy hai giây, là bao lâu? Đủ để bạn nói hết câu: <en>James</en> ơi, có người kìa. Rồi thôi.", "Nhẹ", .5, V, "1,2 s", ""),
("Mà có người thật. Lúc bóng tới, quanh anh có bốn áo xanh, trong vòng hơn năm mét.", "Nhấn", .5, V+": khung 104, bốn vòng tròn", "4 người", "M1"),
("Người gần nhất, cách khoảng bốn mét. Bằng chiều dài một chiếc ô tô nhỏ.", "Nhẹ", .5, M+": bản đồ sân", "khoảng 4 m", "M1"),
("Còn khung thành? Cách hai mươi ba mét. Xa hơn gấp đôi, một quả phạt đền.", "Nhẹ", .5, M+": bản đồ sân", "23 m và 11 m", "M1"),
("Những con số này ở đâu ra? Vạch sân nào cũng có kích thước theo luật. Từ đó, chúng tôi tính ngược ra chỗ đặt máy quay, rồi đo lại từng người.", "Nhẹ", .5, V+": vạch sân sáng lên", "16,5 m; 40,3 m", "M1"),
("Tóm lại. Xa khung thành, đông người, bóng bổng, và lưng thì quay ngược. Bình thường, bạn sẽ làm gì?", "Nhẹ", .5, V+": khung 1204", "XA, ĐÔNG, BỔNG, NGƯỢC", ""),
("Đỡ bóng xuống, rồi trả về cho đồng đội. Không ai trách bạn cả.", "Nhẹ", .5, M+": mũi tên chuyền về", "", ""),
("Nhưng <en>James</en> đã biết một điều, mà bốn người kia không biết là anh biết.", "Nhấn", .7, V, "", ""),
]),
("3b. Cái liếc", "Anh nhìn khung thành lúc nào?", [
("Đổi sang góc máy này nhé. Bóng vừa rời đầu <en>Aguilar</en>, và đang bay lên.", "Nhẹ", .4, V+": khung 700-709", "", "V1"),
("Ai cũng nhìn theo quả bóng. Khán giả nhìn bóng. Hậu vệ nhìn bóng. Riêng <en>James</en> thì không.", "Nhẹ", .5, V+": khung 709-716", "", "V1"),
("Nhìn mặt anh mà xem.", "Nhấn", .9, V+": dừng khung 716, phóng to", "Khoanh khuôn mặt", "V1"),
("Bóng ở trên trời. Mà mắt anh, lại quay sang bên này.", "Nhẹ", .5, V, "Mũi tên hướng mặt", "V1"),
("Bên này, có gì?", "Nhấn", 1.0, V, "?", ""),
("Khung thành.", "Nhấn", 1.1, V+": lia sang khung 700", "KHUNG THÀNH", "V1"),
("Chỉ một cái liếc. Phần thấy được trong hình, chừng hai phần mười giây. Rồi đầu anh quay lại, tìm bóng.", "Nhẹ", .5, V+": khung 712-724 quay chậm", "chừng 0,2 s", "V1 M1"),
("Hai phần mười giây, bằng một cái chớp mắt. Lần đầu xem, bạn chớp mắt đúng lúc ấy, là lỡ mất bí mật của cả bàn thắng.", "Nhẹ", .6, V, "MỘT CÁI CHỚP MẮT", "V1"),
("Từ cái liếc ấy, tới lúc anh vung chân, còn khoảng một phẩy bốn giây.", "Nhẹ", .5, M+": dải thời gian", "1,4 s", "M1"),
("Và trong tất cả các góc máy chúng tôi có, không thấy anh ngoái lại, thêm một lần nào nữa.", "Nhấn", .6, V+": khung 724-745", "KHÔNG NHÌN LẠI", "V1"),
("Dân bóng đá gọi đó là quét mắt. Nhìn xung quanh, trước khi bóng tới.", "Nhẹ", .4, V, "QUÉT MẮT", "R2"),
("Một nhóm nghiên cứu đã theo dõi hai mươi bảy cầu thủ ở giải Ngoại hạng Anh, suốt một mùa. Gần mười nghìn lần có bóng.", "Nhẹ", .4, M+": ô chấm", "27 cầu thủ; 9.574 lần có bóng", "R2"),
("Kết quả: ai quét mắt nhiều hơn, thì chuyền chính xác hơn. Hơn không nhiều đâu. Nhưng là có hơn.", "Nhẹ", .5, M, "Tác động nhỏ, nhưng có thật", "R2"),
("Thế nhưng, liếc thì ai chẳng liếc được. Làm sao một cái chớp mắt, lại đủ dùng cho hơn một giây sau đó?", "Nhẹ", .6, V, "", ""),
]),
("3c. Tấm ảnh trong đầu", "Hình ảnh cũ còn dùng được không?", [
("Đây là lúc trả lời câu đố ban nãy. Thứ gì trên sân, không bao giờ chạy?", "Nhẹ", .9, V+": góc cao 548", "", ""),
("Khung thành.", "Nhấn", .8, V+": khung thành sáng lên", "7,32 m x 2,44 m", "L1"),
("Nhìn từ chỗ anh, nó to cỡ nào? Bạn duỗi thẳng tay ra trước mặt, rồi xòe bàn tay. Khung thành, vừa đúng bề rộng ấy.", "Nhẹ", .5, M+": bàn tay và khung thành", "chừng 18 độ", "M1"),
("Kích thước của nó, cả thế giới giống nhau. Bảy phẩy ba mét, nhân hai phẩy bốn mét. Lúc anh liếc nó ở đâu, thì lúc anh sút, nó vẫn ở đấy.", "Nhẹ", .5, V, "", "L1"),
("Thứ duy nhất chạy được ở đó, là thủ môn, <en>Fernando Muslera</en>. Vậy hãy kiểm tra anh ấy.", "Nhẹ", .4, V+": khoanh Muslera", "", "V1"),
("Lúc <en>James</en> liếc: <en>Muslera</en> đứng giữa khung thành, dâng lên, chừng ba mét rưỡi.", "Nhẹ", .5, V+": góc cao 548", "3,5 m", "M1"),
("Lúc <en>James</en> sút: vẫn ở giữa. Chỉ lùi lại, khoảng một mét.", "Nhẹ", .5, V+": góc cao 588", "2,4 m", "M1"),
("Tấm ảnh anh chụp bằng mắt, sau hơn một giây, vẫn gần như còn nguyên.", "Nhấn", .6, V+": hai khung cạnh nhau", "1,4 s SAU", "M1"),
("Nhưng con người, có nhớ nổi vị trí của một thứ mình không còn nhìn thấy?", "Nhẹ", .6, V, "", ""),
("Các nhà khoa học đã thử rồi. Cho bạn nhìn một cái đích, bịt mắt lại, rồi bảo bạn đi bộ tới đó.", "Nhẹ", .4, M+": người bịt mắt đi tới đích", "", "R1"),
("Kết quả đáng kinh ngạc: cả khi đích cách hai mươi mét, tính trung bình, người ta gần như không lệch.", "Nhẹ", .5, M, "tới 20 m", "R1"),
("Hai mươi mét. Còn khung thành của <en>James</en>, là hai mươi ba.", "Nhấn", .6, M, "20 m và 23 m", "R1 M1"),
("Tất nhiên, đi bộ khác với sút bóng. Chưa ai đo trí nhớ của <en>James</en> cả. Đây là suy luận của chúng tôi.", "Nhẹ", .5, V, "Suy luận của chúng tôi", ""),
("Mà bài toán của anh, còn khó hơn. Vì chính anh, đang di chuyển.", "Nhẹ", .5, V+": khung 78-120", "", "V1"),
("Từ lúc liếc tới lúc sút, anh trôi sang ngang, khoảng hai mét.", "Nhẹ", .5, M+": bản đồ", "2 m", "M1"),
("Hai mét, nghe có vẻ nhỏ. Nhưng nếu anh cứ sút theo đúng hướng cũ, thì ở khung thành, bóng cũng lệch đi hai mét.", "Nhẹ", .5, M, "Lệch 2 m", "M1"),
("Lệch hai mét, là vừa đúng sát cột dọc.", "Nhấn", .6, M+": đường bóng cũ tới cột", "SÁT CỘT", "M1"),
("Nên trong đầu anh, tấm ảnh ấy phải tự xoay theo từng bước chân. Không cần nhìn. Mà vẫn biết.", "Nhẹ", .5, M+": hướng xoay theo người", "", "R1"),
("Bạn thử xem. Nhìn cái công tắc đèn, nhắm mắt lại, bước sang ngang hai bước, rồi chỉ tay vào nó. À mà nhớ, dọn đồ chơi của con trước nhé.", "Nhẹ", .6, M+": người que", "", ""),
("Vậy là anh đã biết khung thành ở đâu. Nhưng bóng, thì vẫn đang ở trên trời.", "Nhẹ", .6, V, "", ""),
]),
("3d. Tấm ngực", "Vì sao đỡ bằng ngực, mà không cho bóng chết?", [
("Bóng rơi xuống. Và <en>James</en> ưỡn ngực ra.", "Nhẹ", .6, V+": khung 1198-1207", "", "V1"),
("Hầu hết chúng ta đỡ bóng bằng ngực, để làm gì? Để bóng chết. Rơi ngoan ngoãn xuống chân.", "Nhẹ", .5, V+": dừng khung 1207", "", ""),
("Anh thì không. Anh cho nó, nảy lên.", "Nhấn", .7, V+": khung 1207-1213", "NẢY LÊN", "V1"),
("Lên tới ngang đầu, chừng một mét sáu. Và quan trọng hơn: nảy sang ngang.", "Nhẹ", .5, V+": đường bóng 1207-1216", "chừng 1,6 m", "M1"),
("Đây không phải là đỡ bóng. Đây là một đường chuyền. <en>James</en>, chuyền cho <en>James</en>.", "Nhấn", .7, V, "JAMES CHUYỀN CHO JAMES", ""),
("Người nhận, là chính anh, của bảy phần mười giây sau.", "Nhẹ", .5, V+": bóng mờ khung 1227", "0,7 s", "M1"),
("Và đường chuyền nào, cũng phải giấu được hậu vệ. Đường chuyền này giấu rất khéo. Bằng chính cái lưng.", "Nhẹ", .5, V+": khung 1207", "", "V1"),
("Bạn thử làm hậu vệ xem. Trước mặt bạn là một cái lưng áo, đang cách khung thành hai mươi ba mét. Bạn có nghĩ, anh ta sắp sút không?", "Nhẹ", .6, V+": khung 1040-1058, góc sau khung thành", "BẠN CÓ NGHĨ ANH TA SẮP SÚT?", "V1"),
("Bảy phần mười giây, là một nhịp tim lúc bạn ngồi nghỉ, hơi vội một chút.", "Nhẹ", .5, V, "0,7 s = khoảng 85 nhịp/phút", ""),
("Vì sao phải sang ngang? Vì nếu bóng nằm trước bụng, anh phải dừng lại, xoay người, rồi mới sút được.", "Nhẹ", .4, M+": nhìn từ trên", "", ""),
("Còn khi bóng trôi sang bên, anh chỉ việc đuổi theo nó. Và chính cú đuổi theo ấy, xoay người anh lại.", "Nhẹ", .5, V+": khung 1213-1222", "", "V1"),
("Một cú chạm, làm được hai việc. Dọn chỗ cho chân trái. Và quay cái lưng đi.", "Nhấn", .7, V, "1 CHẠM = 2 VIỆC", ""),
("Nhưng đồng hồ của người khác, cũng đang chạy. Bốn mét trống quanh anh, đang co lại.", "Nhẹ", .4, V+": góc rộng 104-120", "", "M1"),
("Lúc bóng chạm ngực: bốn mét. Lúc chân chạm bóng: hai mét rưỡi. <en>Diego Godin</en>, đã ở ngay trước mặt.", "Dồn", .5, V+": góc rộng, vòng tròn co lại", "4 m, 2,5 m", "M1 V1"),
("Cho bóng nảy xuống cỏ một lần nữa? Thêm một nhịp thôi, là <en>Godin</en> kê chân vào rồi.", "Nhẹ", .5, V+": khung 1482-1488", "Godín", "V1"),
("Nên anh phải sút, khi bóng còn đang rơi. Mà bóng rơi, thì có đứng lại chờ ai đâu.", "Nhẹ", .6, V, "", ""),
]),
("3e. Ngoái lại", "Sao không nhìn lại lần nữa cho chắc?", [
("Khoan. Có bảy phần mười giây cơ mà. Sao anh không ngoái lại, nhìn thêm một lần, cho chắc?", "Nhẹ", .7, V+": khung 1213", "NGOÁI LẠI?", ""),
("Hãy thử tính cái giá. Giả sử ngoái đi, nhìn, rồi quay về, mất bốn phần mười giây.", "Nhẹ", .5, M+": thanh thời gian", "Giả sử 0,4 s", "M1"),
("Nghe rẻ nhỉ? Nhưng trong ngần ấy, một quả bóng đang rơi, xuống thêm gần tám mươi phân.", "Nhẹ", .5, M+": bóng rơi", "0,78 m", "M1"),
("Anh thì trôi đi, thêm hơn một mét. Còn <en>Godin</en>, sát lại, cũng hơn một mét.", "Nhẹ", .5, M+": bản đồ", "1,3 m; 1,2 m", "M1"),
("Kể cả ngoái ngay lập tức. Lúc quay mặt lại, anh chỉ còn, ba phần mười giây. Để tìm bóng, canh bóng, và vung chân.", "Nhấn", .8, M+": thanh thời gian", "0,3 s", "M1"),
("Mà riêng phản xạ của con người, đã ngốn gần hết, ba phần mười giây ấy rồi.", "Nhẹ", .5, M, "Phản xạ: chừng 0,25 s", "R3"),
("Vậy là anh phải chọn. Hoặc nhìn khung thành. Hoặc nhìn bóng. Không có cả hai.", "Nhấn", .6, V, "KHUNG THÀNH / BÓNG", ""),
("Mà hai thứ ấy, đâu có giống nhau. Khung thành, thì đứng yên. Quả bóng, thì đổi chỗ từng khoảnh khắc.", "Nhẹ", .5, V, "ĐỨNG YÊN / ĐỔI CHỖ", ""),
("Nên anh dùng trí nhớ, cho thứ đứng yên. Và để dành đôi mắt, cho thứ đang chạy.", "Nhấn", .8, V+": khung 1470-1482", "TRÍ NHỚ / ĐÔI MẮT", "V1"),
("Tôi nghĩ, đó mới là phần thiên tài nhất của bàn thắng này. Không phải nhìn thấy nhiều. Mà là biết, thứ gì không cần nhìn nữa.", "Nhẹ", .7, V, "", ""),
]),
("3f. Vô lê", "Sức mạnh của cú sút tới từ đâu?", [
("Lúc tới chân anh, bóng rơi ở khoảng mười bảy cây số một giờ. Chậm hơn, một chiếc xe đạp điện.", "Nhẹ", .5, V+": khung 1219-1226", "chừng 17 km/h", "M1"),
("Nhưng vùng sút đẹp, thì hẹp lắm. Giả sử nó cao hai gang tay, thì bóng đi qua, trong chưa tới một phần mười giây.", "Nhẹ", .5, M+": vùng sút", "40 cm: 0,08 s", "M1"),
("Vung chân sớm, thì đá vào không khí. Vung chân muộn, thì đá vào mặt cỏ.", "Dồn", .5, M, "SỚM / MUỘN", ""),
("Anh vung, đúng lúc này.", "Nhấn", .9, V+": khung 1222-1227, dừng", "", "V1"),
("Nhìn kỹ từng phần cơ thể nhé. Chân phải, cắm chặt xuống cỏ.", "Nhẹ", .4, V+": viền chân phải", "CHÂN TRỤ", "V1"),
("Thân người đổ sang một bên, nhường chỗ cho chân trái quét ngang.", "Nhẹ", .4, V+": viền thân", "THÂN ĐỔ", "V1"),
("Hai cánh tay dang rộng, giữ cho anh khỏi ngã.", "Nhẹ", .4, V+": viền toàn thân", "HAI TAY", "V1"),
("Còn đôi mắt? Nhìn bóng. Không phải nhìn khung thành.", "Nhấn", .8, V+": khung 1488", "MẮT NHÌN BÓNG", "V1"),
("Đúng khoảnh khắc quyết định, anh cũng không thèm ngẩng lên. Vì nhìn rồi còn đâu.", "Nhẹ", .6, V, "", ""),
("Bóng rời chân, ở khoảng gần một trăm cây số một giờ.", "Nhẹ", .5, V+": góc rộng 120-127", "khoảng 98 km/h", "M1"),
("Lạ ở chỗ này. Khi ai đó chuyền thật căng, bóng mang sẵn tốc độ, bạn chỉ cần bẻ lái. Còn quả bóng này, gần như chẳng mang theo gì.", "Nhẹ", .5, M+": hai thanh", "17 và 98 km/h", "M1"),
("Nên tất cả sức mạnh, phải do anh tự làm ra. Bao nhiêu? Cỡ năng lượng để nhấc một bao gạo mười sáu cân, lên cao một mét.", "Nhẹ", .5, M+": bao gạo", "khoảng 160 J", "M1"),
("Và nó tới từ cú xoay. Hông quay trước, đùi theo sau, rồi cẳng chân quất tới. Như một ngọn roi.", "Nhẹ", .5, V+": khung 1216-1231 quay chậm", "HÔNG, ĐÙI, CẲNG CHÂN", "V1"),
("Cái lưng quay về khung thành, tưởng là điểm yếu. Hóa ra, lại là đoạn lấy đà.", "Nhấn", 1.0, V, "ĐIỂM YẾU = ĐÀ XOAY", ""),
("Có sức rồi. Giờ, đưa bóng đi đâu?", "Nhẹ", .6, V, "", ""),
]),
("3g. Nửa độ", "Bóng phải đi qua khe hẹp nào?", [
("Hai mươi ba mét, trong đúng khoảng một giây.", "Nhấn", .6, V+": góc rộng 120-152 chạy, đồng hồ", "23 m; 1,0 s", "M1"),
("Bóng rời chân, chếch lên mười tám độ. Lên cao hơn ba mét. Cao hơn cả xà ngang.", "Nhẹ", .5, M+": nhìn ngang", "18°; 3,1 m; xà 2,44 m", "M1"),
("Nếu lúc ấy trọng lực nghỉ phép, thì bóng sẽ bay qua khung thành, ở độ cao của ngôi nhà ba tầng.", "Nhẹ", .5, M+": đường không trọng lực", "chừng 9 m", "M1"),
("Nhưng trọng lực thì không bao giờ nghỉ. Nó kéo bóng cúi xuống, đúng lúc cần.", "Nhẹ", .5, M, "", "M1"),
("Bóng phải qua được tay <en>Muslera</en> trước. Rồi chui xuống, ngay dưới xà.", "Nhẹ", .5, M+": hai mốc", "2,7 m rồi 2,4 m", "M1"),
("Chúng tôi cho máy tính sút lại, cùng tốc độ ấy, chỉ đổi góc. Mỗi một độ, ở khung thành, là gần bốn mươi phân.", "Nhẹ", .5, M+": quạt đường bay", "1° = 38 cm, mô hình", "M1"),
("Thấp hơn một độ: vừa tầm găng. Cao hơn một độ: lên khán đài.", "Dồn", .6, M, "THẤP 1° / CAO 1°", "M1"),
("Khe hở để vừa qua găng, vừa lọt xà, tính ra chỉ còn chừng, nửa độ.", "Nhấn", 1.1, M, "chừng 0,5°", "M1"),
("Nửa độ là bao nhiêu? Kim phút của đồng hồ, nhích năm giây.", "Nhẹ", .7, M+": mặt đồng hồ", "5 giây = 0,5°", ""),
("Nhưng khoan. Bạn nhớ bóng bay vào góc nào không?", "Nhẹ", .9, V, "GÓC NÀO?", ""),
("Nhiều người nhớ là góc cao. Có bài báo hôm ấy, cũng viết như vậy.", "Nhẹ", .5, V, "Góc cao?", "T5"),
("Chúng tôi đo lại. Bóng chạm xà, cách cột dọc gần nhất, tới hơn hai mét.", "Nhấn", .8, V+": góc 1516, thước dọc xà", "chừng 2,3 m", "M1 V1"),
("Tức là, gần giữa khung thành hơn là góc. Cái khó không nằm ở bên trái, hay bên phải. Nó nằm ở trên, hay dưới.", "Nhẹ", .5, M+": khung thành nhìn thẳng", "Lệch tâm chừng 1,4 m", "M1"),
("Và điều đó, lại khớp với cái liếc. Vì thủ môn đang đứng giữa, và dâng lên. Khoảng trống, ở ngay trên đầu anh ấy.", "Nhẹ", .6, V+": góc cao 548", "KHOẢNG TRỐNG", "M1"),
]),
("3h. Đầu ngón tay", "Muslera có lỗi không?", [
("Vậy <en>Muslera</en>, có lỗi không?", "Nhẹ", .5, V+": khung 584-600", "", "V1"),
("Thử đứng vào chỗ anh ấy xem. Bạn đang nhìn quả bóng. Mà giữa bạn và quả bóng, có ai?", "Nhẹ", .5, V+": góc sau khung thành 1058-1065", "", "V1"),
("<en>Godin</en>. Đồng đội của chính anh ấy. Lệch khỏi đường nhìn, chưa tới nửa mét.", "Nhấn", .5, M+": bản đồ, đường nhìn", "chưa tới 0,5 m", "M1"),
("Tức là <en>Muslera</en>, rất có thể đã thấy bóng muộn hơn chúng ta. Muộn bao nhiêu, thì chúng tôi không biết.", "Nhẹ", .5, V, "Suy đoán từ vị trí", "M1"),
("Kể cả thấy ngay từ đầu, thì sao?", "Nhẹ", .4, V, "", ""),
("Một giây, trừ đi thời gian phản xạ, chừng một phần tư. Anh ấy còn, ba phần tư giây.", "Nhẹ", .5, M+": thanh thời gian", "1,0 - 0,25 = 0,75 s", "M1 R3"),
("Trong ngần ấy, vừa lùi, vừa bật, vừa vươn. Và anh ấy tới nơi thật.", "Nhẹ", .5, V+": khung 1250-1256", "", "V1"),
("Nhìn đôi găng này.", "Nhấn", 1.0, V+": khung 1516 dừng", "Khoanh găng", "V1"),
("Sát bên quả bóng. Chúng tôi xem từ ba góc máy, mà vẫn không dám chắc, nó có sượt qua ngón tay hay không.", "Nhẹ", .6, V+": khung 810-813", "CHẠM HAY KHÔNG?", "V1"),
("Rồi bóng, đập vào xà ngang.", "Nhấn", .9, V+": khung 1516-1519 chậm", "", "V1 T1"),
("Xà ngang thì tròn. Trúng nửa trên, bóng nảy ra ngoài. Trúng nửa dưới, bóng bật xuống đất, và vào lưới.", "Nhẹ", .5, M+": mặt cắt xà", "TRÊN: RA / DƯỚI: VÀO", ""),
("Cả cây xà, chỉ dày tối đa mười hai phân. Nửa của nó, là sáu phân. Bằng bề ngang, ba ngón tay.", "Nhẹ", .5, M, "12 cm; 6 cm", "L1"),
("Bóng đập mép dưới, chúi xuống cỏ, nảy lên nóc lưới, rồi mới chịu nằm yên.", "Dồn", .6, V+": khung 1518-1524, 1262-1279", "", "V1"),
("Vậy không phải lỗi của <en>Muslera</en>. Anh ấy đã làm đúng gần hết mọi thứ. Chỉ thiếu, một đoạn ngắn hơn bàn tay.", "Nhẹ", .5, V+": khung 830-880", "", ""),
("Thế nếu anh ấy đứng sẵn trên vạch vôi? Bóng tới chỉ cách chừng hai mét, cao dưới xà. Một giây, có khi là đủ.", "Nhẹ", .5, M+": khung thành nhìn thẳng", "GIẢ SỬ", "M1"),
("Nhưng nếu anh ấy đứng ở đó, thì cái liếc của <en>James</en>, đã chụp được một tấm ảnh khác. Và có lẽ, là một cú sút khác.", "Nhẹ", .6, V, "TẤM ẢNH KHÁC", ""),
("Huấn luyện viên Uruguay, <en>Oscar Tabarez</en>, sau trận cũng nói vậy: đội ông không có lỗi, bàn thắng ấy, một trăm phần trăm là của <en>James</en>.", "Nhẹ", .6, V, "Thuật lời Óscar Tabárez", "T4"),
]),
("4. Kết", "Quay lưng về khung thành, sao anh biết phải sút vào đâu?", [
("Vậy, quay lưng về khung thành, làm sao anh biết, phải sút vào đâu?", "Nhẹ", 1.0, "Tấm ảnh ở hook", "SÚT VÀO ĐÂU?", ""),
("Vì anh đã nhìn rồi. Trước tất cả mọi người.", "Nhấn", 1.3, V+": khung 716", "ĐÃ NHÌN RỒI", "V1"),
("Ghép lại nhé. Một cái liếc. Bảy phần mười giây sau, bóng chạm ngực. Bảy phần mười giây nữa, chân chạm bóng. Một giây nữa, xà ngang rung lên.", "Dồn", .6, V+": bốn khung trên dải thời gian", "LIẾC, NGỰC, CHÂN, XÀ", "M1"),
("Tất cả, chưa đầy hai phẩy năm giây. Mà phần khó nhất, lại là phần đầu tiên. Phần không ai để ý.", "Nhẹ", .6, V, "2,4 s", "M1"),
("Cả thế giới nhớ tấm ngực, nhớ cái chân trái, nhớ tiếng xà ngang. Còn cái liếc, thì trôi qua, ngay trước mắt chúng ta.", "Nhẹ", .5, V+": khung 1207, 1227, 1518, 716", "", "V1"),
("Nói cho công bằng: khoảng cách, tốc độ và thời gian, là chúng tôi đo từ hình truyền hình, nên chỉ gần đúng. Khe hở nửa độ, là kết quả của mô hình.", "Nhẹ", .5, V, "Ghi chú sai số", "M1"),
("Xem lại nhé. Lần này, đừng nhìn quả bóng. Hãy nhìn, đôi mắt của số mười.", "Nhấn", .5, V, "", ""),
("...", "Lặng", 10.5, V+": khung 700-775 chậm, rồi 1198-1258", "Không lời", "V1"),
("Hiệp hai, anh ghi thêm một bàn nữa. Colombia thắng hai không, lần đầu tiên, vào tứ kết <en>World Cup</en>.", "Nhẹ", .5, V+": ăn mừng", "2 - 0", "T1"),
("Họ dừng bước ở đó, trước đội chủ nhà Brazil. Nhưng <en>James</en> rời giải, với sáu bàn thắng, và chiếc giày vàng.", "Nhẹ", .5, V, "6 bàn, Vua phá lưới", "T3 T6"),
("Còn cú sút này, được chọn là bàn thắng đẹp nhất năm, giải <en>Puskas</en> của <en>FIFA</en>.", "Nhẹ", .6, V, "Giải Puskás 2014", "T3"),
("Người ta trao giải cho cái chân trái. Nhưng có lẽ, nên trao cho cả cái liếc mắt.", "Nhấn", 1.1, V+": khung 716", "", ""),
]),
("5. Liên hệ", "Nguyên lý này còn ở đâu quanh ta?", [
("Bạn đã bao giờ, gặp hôm mất điện chưa?", "Nhẹ", .6, M+": căn phòng tắt đèn", "", ""),
("Cả nhà tối om. Vậy mà bạn vẫn đứng dậy, đi vòng qua cái bàn, mở đúng ngăn kéo, và lấy ra hộp diêm.", "Nhẹ", .5, M+": đường đi trong phòng tối", "", ""),
("Nghĩ lại mà xem. Tay bạn chìa ra trước cả khi chạm vào tủ. Chân bạn tự bước chậm lại, ngay trước bậc thềm.", "Nhẹ", .5, M, "", ""),
("Bạn có nhìn thấy gì đâu. Bạn chỉ đang dùng lại, những gì đã nhìn thấy, từ lúc còn sáng.", "Nhẹ", .7, M, "Nhìn lúc sáng, đi lúc tối", ""),
("Ngoài đời, cơ hội cũng hay tới kiểu ấy. Bất ngờ, từ sau lưng, và chẳng cho ta thời gian quay lại nhìn.", "Nhẹ", .6, V+": bóng rơi xuống ngực", "", ""),
("Lúc ấy, người ta chỉ có thể sút, bằng những gì đã kịp nhìn từ trước.", "Nhấn", 1.3, V+": khung 712-724 rồi 1219-1228 chậm", "Không chú thích", ""),
("Còn bạn, nếu bóng rơi xuống ngực bạn lúc ấy, bạn sẽ chuyền về, hay xoay người sút? Kể tôi nghe ở phần bình luận nhé.", "Nhẹ", .4, V, "", ""),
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
        text = re.sub(r"</?en>", "", speech.replace("Jayms", "James")); speech = speech.replace("<en>James</en>", "<en>Hah mess</en>").replace("<en>Jayms</en>", "<en>James</en>")  # người Colombia đọc là "Ha-mét"
        pre = NEW.get(part.split()[0]) or ("HK" if part.startswith("1.") else ""); n += not pre; i = f"{pre}{len(body)+1:02d}" if pre else f"SC{n:03d}"; silent = text == "..."
        syl = 0 if silent else len(re.findall(r"[^\W\d_]+", text))
        t += syl / (RATE * BASE * TEMPO[beat]) + pause
        lines.append(dict(id=i, part=part, narration="" if silent else text, speech="" if silent else speech, beat=beat, tempo=round(BASE*TEMPO[beat], 3), pauseAfter=pause, visual=vis, evidence=ev, source=src, syllables=syl))
        body.append(f"| {i} | {'*(không lời, tiếng sân)*' if silent else text} | {beat} | {vis} | {ev} | {src} |")
        if not silent: txt.append(speech)
    txt.append("")
    md.append(f"## {part} ({mmss(start)}-{mmss(t)})\n\n*Câu hỏi đang mở: {q}*\n\n| Mã | Lời đọc | Nhịp | Hình | Chú thích, bằng chứng | Nguồn |\n|---|---|---|---|---|---|\n" + "\n".join(body))
syl = sum(l["syllables"] for l in lines)
head = f"""# Kịch bản: Sao anh biết phải sút vào đâu?

Bàn thắng của James Rodríguez, Colombia 2-0 Uruguay, 28/06/2014. Giọng Trúc Ly, tốc độ chung {BASE}.

- **Thời lượng ước tính:** {mmss(t)} ({syl} âm tiết, {len(lines)} dòng). Đo lại sau khi có giọng đọc.
- **Câu hỏi:** Quay lưng về khung thành, sao anh biết phải sút vào đâu?
- **Trả lời:** Anh đã liếc khung thành khoảng 1,4 giây trước khi sút, lúc bóng còn trên trời; khung thành không chạy, nên tấm ảnh ấy còn dùng được.
- **Nhịp:** Nhẹ, Dồn, Nhấn, Lặng theo `docs/dinh-huong.md`.
- **Mã nguồn:** xem `research/source-ledger.csv`. File này được sinh từ `build-script.py`, hãy sửa ở đó.
"""
(D/"lines.json").write_text(json.dumps(lines, ensure_ascii=False, indent=1)+"\n", "utf8")
(D/"voiceover.md").write_text(head+"\n"+"\n\n".join(md)+"\n", "utf8")
(D/"voiceover.txt").write_text("\n".join(txt).strip()+"\n", "utf8")
print(mmss(t), syl, "âm tiết", len(lines), "dòng", {b: sum(l["beat"]==b for l in lines) for b in TEMPO})
