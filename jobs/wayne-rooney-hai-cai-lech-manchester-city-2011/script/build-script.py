"""Nguồn duy nhất của lời dẫn. Sinh lines.json (cho giọng đọc và dựng hình), voiceover.md, voiceover.txt.
Từ và tên nước ngoài trong lời đọc bọc <en>...</en> để VieNeu đọc theo âm tiếng Anh; chữ sạch nằm ở narration, bản có thẻ ở speech.
Chạy: python3 jobs/wayne-rooney-hai-cai-lech-manchester-city-2011/script/build-script.py"""
import json, re
from pathlib import Path
D = Path(__file__).resolve().parent
TEMPO = {"Nhẹ": 1.0, "Dồn": 1.05, "Nhấn": 0.92, "Lặng": 0.92}
BASE = 1.25
V, M = "Video thực", "Mô phỏng"
# (tên phần, câu hỏi đang mở, [(lời, nhịp, nghỉ sau, hình, chú thích/bằng chứng, nguồn)])
S = [
("1. Hook", "Hai cái lệch, sao cộng lại thành bàn thắng đẹp nhất?", [
("<en>Wayne Rooney</en>!!! Thật không thể tin nổi.", "Nhấn", .35, V+": khoảnh khắc chạm bóng, dừng hình", "Viền sáng, hai luồng lửa cuộn từ cỏ quanh người lên bóng rồi nổ", "V1"),
("Hãy nhìn pha bóng này, và cảm nhận.", "Nhẹ", .15, V+": trở về đầu pha bóng", "", "V1"),
("...", "Lặng", 8.7, V+": trọn bàn thắng tốc độ thật, bóng trong lưới, ăn mừng", "Không chú thích", "V1"),
("Khoan. Tua lại. Xa hơn nữa. Dừng ở đây.", "Lặng", .6, V+": tua ngược qua cú sút, về tận quả tạt", "Dừng ở khung 35", "V1"),
("Nhìn quả bóng mà xem. Nó vừa sượt qua một người áo xanh. Quả tạt này, lệch rồi.", "Nhẹ", .4, V+": cận quả bóng và Zabaleta", "Khoanh bóng, nhãn LỆCH 1", "V1 S3 S4"),
("Còn cú sút? Thủ môn đội bạn tới giờ vẫn cãi: bóng trúng ống chân, không phải bàn chân.", "Nhẹ", .4, V+": cận cú chạm", "Nhãn LỆCH 2?", "S3"),
("Vậy một quả tạt lệch, với một cú chạm có thể cũng lệch, sao cộng lại, thành bàn thắng được bầu là đẹp nhất Ngoại hạng Anh?", "Nhấn", .6, V+": hai khung hình cạnh nhau", "LỆCH + LỆCH = ?", "S1"),
("Không thể tin nổi ư? Nhưng vật lý thì tin. Nó còn đứng về phe, của những cái lệch.", "Nhấn", .4, V+": thả hình", "", ""),
("Hãy cùng Giải Phẫu Bàn Thắng, đưa siêu phẩm này lên bàn mổ nhé.", "Nhẹ", .5, "Khung hình thu thành tấm ảnh trên bàn giải phẫu", "Tên kênh", ""),
]),
("2. Lời dẫn", "Rooney đang chờ quả bóng nào?", [
("<en>Old Trafford</en>, tháng hai năm hai nghìn không trăm mười một. Trận <en>derby</en> thành <en>Manchester</en>. Quỷ đỏ, gặp nửa xanh của thành phố. Một đều, còn chừng mười hai phút.", "Nhẹ", .35, V+": toàn cảnh", "Nhãn ngày, tỉ số", "S1 S6"),
("Đồng đội gọi anh là <en>Shrek</en>. Gã chằn tinh to lớn, vụng về, nhưng cuối phim, lại luôn là người hùng.", "Nhẹ", .5, V+": Rooney ngước nhìn bóng", "GÃ SHREK", "N1"),
("Hôm ấy, Gã <en>Shrek</en> chơi tệ. Không phải chúng tôi nói đâu. Chính anh nói.", "Nhấn", .5, V, "Trích lời Rooney", "S2"),
("Bên cánh phải, <en>Nani</en> có bóng. Trong vòng cấm, Gã <en>Shrek</en> khuỵu gối, chờ một cú đánh đầu.", "Dồn", .35, V+": Nani cầm bóng, rồi Rooney hạ thấp người", "Viền sáng Rooney", "V1 S4"),
("Chỉ có điều, quả bóng đang bay tới, không phải quả bóng anh chờ.", "Nhấn", .7, V, "", "S4"),
]),
("3a. Cái lệch thứ nhất", "Quả tạt hỏng đã lấy đi thứ gì, và trả lại thứ gì?", [
("Xem lại cú chạm ấy nhé. Bóng sượt qua người <en>Zabaleta</en>. Nó chậm lại, bổng lên, rồi trôi ra sau lưng <en>Rooney</en>.", "Nhẹ", .35, V+": tua chậm khung 32-45", "Vệt bóng vàng", "V1 S1 S3 S4"),
("Chính <en>Nani</en> cũng nhận: quả tạt ấy không hoàn hảo. Anh nhắm vào đầu <en>Rooney</en> cơ.", "Nhẹ", .4, V+": Nani sau quả tạt", "Thuật ý Nani", "S5"),
("Với một người đang chờ đánh đầu, thế là hỏng.", "Nhấn", .5, V, "", ""),
("Nhưng hãy thử đếm. Từ lúc bóng đổi hướng, tới lúc nó gặp chân anh.", "Nhẹ", .3, V+": chạy khung 35-75", "Đồng hồ đếm", "V1"),
("Một phẩy sáu giây.", "Nhấn", 1.2, V+": dừng ở khung 75", "40 khung hình = 1,6 giây", "V1 M1"),
("Ít, hay nhiều? Thả một quả bóng từ nóc tòa nhà bốn tầng. Một phẩy sáu giây sau, nó đã chạm đất.", "Nhẹ", .5, M+": quả bóng rơi đúng thời gian thật", "1/2 g t² = 12,6 m", "M1"),
("Tia chớp <en>Usain Bolt</en>, trong cuộc chạy lập kỷ lục thế giới, ngần ấy thời gian, còn chưa qua nổi mười mét đầu tiên.", "Nhẹ", .5, M+": đường chạy 10 mét", "10 m: 1,89 s", "A1"),
("Còn Gã <en>Shrek</en>? Chỉ ngần ấy thôi, gã phải đọc lại đường bóng, đổi ý, xoay người, rồi bay lên. Vậy khoảng thời gian ấy, ở đâu ra?", "Dồn", .5, V+": khung 45-75", "Bốn việc trên một thanh 1,6 giây", "V1"),
("Quy tắc ở đây rất hiền: bóng lên càng cao, thì về càng muộn. Muốn nó ở trên trời lâu gấp đôi, phải lên cao gấp bốn.", "Nhẹ", .4, M+": hai quả bóng tung", "Thời gian gấp 2, độ cao gấp 4", "M1"),
("Theo mô hình của chúng tôi, một phẩy sáu giây ấy, bằng một cú bay lên thêm khoảng ba mét, rồi rơi xuống.", "Nhẹ", .4, M, "Khoảng 3 m, mô hình", "M1"),
("Chính <en>Rooney</en> cũng thừa nhận: cú chạm lệch ấy, thật ra đã giúp anh.", "Nhấn", .6, V, "Trích ý Rooney", "S3"),
("Vậy là có thời gian. Nhưng trong ngần ấy thời gian, quả bóng đã kéo mọi người đi đâu?", "Nhẹ", .6, V, "", ""),
]),
("3b. Hai mươi lăm mét", "Cái lệch đã kéo mọi người đi đâu?", [
("Muốn biết, thì phải đo. Mà sân bóng nào, cũng có sẵn thước.", "Nhẹ", 0.4, V+": khung 75, vạch sân sáng lên", "Vạch sân", "V1"),
("Khung thành rộng bảy phẩy ba hai mét. Vòng cấm sâu mười sáu phẩy năm mét. Luật quy định cả rồi. Từ những vạch ấy, chúng tôi tính ngược ra chỗ đặt máy quay, rồi chiếu mọi thứ trở lại mặt sân.", "Nhẹ", 0.5, V, "7,32 m; 16,5 m", "M2"),
("Đây là quả bóng, nhìn từ trên trời xuống. Từ người áo xanh, tới bàn chân Gã <en>Shrek</en>: khoảng hai mươi lăm mét.", "Nhẹ", 0.5, M+": bản đồ sân", "khoảng 25 m", "M2"),
("Hai mươi lăm mét, trong một phẩy sáu giây. Tức là hơn năm mươi cây số một giờ. Bằng một chiếc xe máy, đang chạy hơi vội trong phố.", "Nhẹ", 0.5, M, "25 : 1,6", "M2"),
("Còn nhìn từ bên cạnh? Lúc cao nhất, quả bóng ở gần năm mét. Gấp đôi xà ngang.", "Nhấn", 0.7, M+": nhìn ngang", "gần 5 m, xà 2,44 m", "M2"),
("Giờ nhìn xuống mặt đất. Lúc bóng đổi hướng, Gã <en>Shrek</en> đang chạy về phía khung thành. <en>Kompany</en> bám sát, cách anh chưa tới hai mét.", "Nhẹ", 0.4, V+": khung 33", "chưa tới 2 m", "M2"),
("Cả hai, cùng chạy tới chỗ mà quả bóng đáng lẽ sẽ tới.", "Nhấn", 0.7, M+": bản đồ", "Điểm hẹn, minh họa", ""),
("Nhưng quả bóng không tới đó. Nó bay vòng lên, rồi rơi ra phía sau.", "Nhấn", 0.6, V+": khung 35-60", "", "V1"),
("Gã <en>Shrek</en> chạy thêm hơn ba mét, thì phanh lại. Rồi gã dạt ngang, chừng hai mét, về phía cột xa. Mắt không rời quả bóng.", "Nhẹ", 0.4, V+": vết chân trên cỏ", "3 m, 2 m", "M2"),
("Còn <en>Kompany</en> thì lỡ đà. Theo lời <en>Nani</en>, anh trượt chân.", "Nhẹ", 0.4, V+": khung 60-75", "", "S5"),
("Nhìn khoảng cách giữa hai người mà xem. Từ chưa tới hai mét, thành hơn bốn mét.", "Nhấn", 0.8, V+": khung 71", "hơn 4 m", "M2"),
("Muốn khép lại bốn mét ấy, từ tư thế đứng yên, tia chớp <en>Bolt</en> cũng mất gần một giây. Mà lúc này, <en>Kompany</en> chỉ còn chưa tới nửa giây.", "Nhẹ", .6, M+": hai thanh", "0,95 s và 0,44 s", "M2 A2"),
("Vậy là cái lệch thứ nhất, không chỉ lừa người tạt, và người chờ. Nó lừa luôn cả người kèm.", "Nhấn", 0.6, V, "", ""),
("Thử tưởng tượng một quả tạt hoàn hảo. Bay thẳng, nhanh gấp rưỡi, chỉ chừng một giây là tới. Gã <en>Shrek</en> sẽ đánh đầu, với <en>Kompany</en> dính ngay bên cạnh.", "Nhẹ", 0.5, M+": bản đồ, giả định", "GIẢ SỬ", "M2"),
("Quả tạt đẹp, có khi chỉ cho anh một pha tranh chấp. Quả tạt hỏng, lại cho anh một căn phòng riêng.", "Nhấn", 0.7, V+": hai tấm ảnh", "", ""),
("Mà căn phòng ấy, cũng sắp có khách. <en>Micah Richards</en> đang lao tới, chỉ còn cách hơn một mét.", "Dồn", 0.4, V+": khung 68-75", "hơn 1 m", "M2"),
("Có thời gian. Có khoảng trống. Nhưng chỉ một lần chạm thôi. Dùng nó vào việc gì bây giờ?", "Nhấn", 0.6, V, "MỘT LẦN CHẠM", ""),
]),
("3c. Ba lựa chọn", "Sao không đánh đầu?", [
("<en>Rooney</en> kể, trong tích tắc đó, anh nghĩ tới ba cách.", "Nhẹ", .3, V+": Rooney ngước nhìn bóng", "Ba ô lựa chọn", "S2"),
("Cách một, đánh đầu. Nhưng bóng đang rơi ở phía sau đầu anh. Không với tới.", "Nhẹ", .35, V, "Khoảng hở từ đầu tới bóng", "S2 S4"),
("Cách hai, khống chế. Nhưng <en>Richards</en> đã ở sát đây, còn <en>Kompany</en> sẽ quay lại ngay. Bóng chưa kịp nằm yên, họ đã tới.", "Dồn", .4, V, "Hai hậu vệ bị đánh dấu", "S2"),
("Vậy còn cách thứ ba. Cái đầu không tới được quả bóng, thì cho cái chân lên thay.", "Nhấn", .5, V, "", "S2"),
("Như một chiếc bập bênh. Đầu này ngả xuống, đầu kia bật lên.", "Nhẹ", .4, M+": bập bênh chồng lên dáng người", "Vai xuống, chân lên", ""),
("Và Gã <en>Shrek</en> không hề vội. Hơn một giây đầu, gã chỉ dò bước theo quả bóng. Từ lúc bật dậy, tới lúc chạm bóng, vỏn vẹn không phẩy bốn giây.", "Nhẹ", .4, V+": khung 57-75", "Thanh thời gian 1,2 và 0,4 giây", "V1"),
("Cỡ một cái chớp mắt. Bạn mà chớp mắt đúng lúc ấy, là lỡ mất bàn thắng.", "Nhấn", .7, V+": mi mắt khép lại, mở ra thì bóng đã đi", "Chớp mắt: 0,1 tới 0,4 giây", "R2"),
("Nghe đơn giản nhỉ. Chỉ có điều, cái chân ấy, lúc này đang bận.", "Nhấn", .7, V, "", ""),
]),
("3d. Cái chân đang bận", "Chân nào sẽ sút?", [
("Nhìn chân phải của anh. Nó đang đứng. Cả người <en>Rooney</en> đang dồn lên nó.", "Nhẹ", .35, V+": khung 455", "Viền xanh chân phải", "V1"),
("Còn chân trái thì co gối, nhấc lên trước, để lấy đà.", "Nhẹ", .35, V, "Viền chân trái", "V1"),
("Giờ thử đoán xem. Chân nào sẽ sút?", "Nhấn", 1.1, V+": dừng khung 457", "TRÁI? PHẢI?", ""),
("Chính nó. Cái chân đang đứng.", "Nhấn", 1.0, V+": khung 457-461", "Viền chân phải bừng sáng", "V1"),
("Nó đẩy anh lên, rồi bỏ mặt đất mà đi. Từ thảm cỏ tới quả bóng: ba khung hình. Không phẩy mười hai giây.", "Dồn", .5, V+": từng khung 458-461", "Đếm 3 khung, 0,12 giây", "V1 M1"),
("Làm phép chia nhé. Bàn chân đi chừng một phẩy bốn mét, trong không phẩy mười hai giây. Ra khoảng bốn mươi cây số một giờ.", "Nhẹ", .5, V+": đường đi của bàn chân", "1,4 m : 0,12 s", "V1 M1"),
("Ngang ngửa tốc độ trung bình của tia chớp <en>Bolt</en>, ngày anh phá kỷ lục thế giới. Mà <en>Bolt</en> có cả trăm mét. Còn bàn chân này, chỉ có một phẩy bốn.", "Nhấn", .7, M+": hai làn chạy", "42 và 37,6 km/h", "M1 A1"),
("Bạn thử đứng một chân, rồi đá bằng đúng cái chân ấy xem. À mà thôi. Đừng thử.", "Nhẹ", .5, M+": người que", "", ""),
("Một bàn chân, hai công việc: tiễn cả cơ thể lên, rồi đuổi cho kịp quả bóng.", "Nhấn", .4, V, "1 đạp đất, 2 sút", "V1"),
("Đuổi kịp rồi. Nhưng như thế, đã đủ chưa?", "Nhẹ", .6, V, "", ""),
]),
("3e. Một khung hình", "Quả bóng đợi anh được bao lâu?", [
("Chưa đủ đâu. Vì quả bóng, chẳng đứng đợi ai bao giờ.", "Nhấn", 0.5, V+": khung 68-74", "", "V1"),
("Rơi từ độ cao gần năm mét, lúc xuống tới chân anh, nó đang lao xuống chừng bảy mét, mỗi giây.", "Nhẹ", 0.5, M+": nhìn ngang", "khoảng 7 m/s", "M2"),
("Quả bóng to hai mươi hai xăng-ti-mét. Vậy để rơi hết đúng một thân mình, nó cần bao lâu?", "Nhẹ", 1.0, M, "22 cm", "M2"),
("Không phẩy không ba giây.", "Nhấn", 1.1, M, "22 cm : 7 m/s = 0,03 s", "M2"),
("Mà bàn chân cũng đang bay. Trong đúng khoảng ấy, nó quét đi chừng ba mươi lăm xăng-ti-mét. Hai vật cùng lao tới, chỉ có bấy nhiêu thời gian để gặp nhau.", "Nhẹ", .6, M, "35 cm", "M2"),
("Máy quay hôm ấy chụp hai mươi lăm hình mỗi giây. Giữa hai lần chụp, là không phẩy không bốn giây. Nghĩa là cơ hội của Gã <en>Shrek</en>, còn ngắn hơn cả một khung hình.", "Nhẹ", 0.7, M+": dải khung hình", "0,04 s và 0,03 s", "V1 M2"),
("Thử cho gã sút muộn một khung xem. Quả bóng đã tụt xuống gần ba mươi xăng-ti-mét. Bàn chân quét qua, chỉ gặp không khí.", "Nhẹ", 0.5, M+": dáng người khung 461", "MUỘN 0,04 s", "M2"),
("Còn sớm một khung? Chân đã lên tới nơi, mà quả bóng, thì vẫn ở trên cao.", "Nhẹ", 0.5, M, "SỚM 0,04 s", "M2"),
("Và không có chuyện sửa vào phút chót. Từ lúc mắt thấy, tới lúc chân nghe lời, mất chừng không phẩy hai lăm giây. Mà cú vung chân, chỉ có không phẩy mười hai.", "Nhẹ", 0.6, M+": hai thanh", "0,25 s và 0,12 s", "R1 V1"),
("Tức là khi bàn chân rời thảm cỏ, mọi thứ đã quyết xong rồi. Gã <en>Shrek</en> không đá vào chỗ quả bóng đang ở. Gã đá vào chỗ, nó sắp tới.", "Nhấn", 0.9, V+": khung 458-461", "Chỗ hẹn", "V1"),
("Làm sao gã biết? Nhờ hơn một giây dò bước lúc nãy. Bóng bay càng lâu, mắt càng có nhiều dữ kiện để đoán. Lại là quà, của cái lệch thứ nhất.", "Nhẹ", 0.7, V+": khung 35-67", "Vệt bóng", "V1"),
("Mà đâu chỉ có cái chân. Từ lúc còn đứng thẳng, tới lúc nằm ngang trên không: bảy khung hình. Không phẩy hai tám giây.", "Nhẹ", 0.6, V+": khung 68-75", "0,28 s", "V1"),
("Nếu chỉ buông người cho ngã, như một cái cây đổ, sẽ mất cả giây. Gã không ngã. Gã tự ném mình đi.", "Nhấn", 0.7, M+": cây đổ và dáng người", "1 s và 0,28 s", "M2"),
("Và chỗ hẹn với quả bóng, ở cao chừng một mét rưỡi. Ngang ngực, của một người đang đứng thẳng.", "Nhẹ", .6, V+": khung 75", "khoảng 1,5 m", "M2"),
("Vội như thế, liệu có chạm trúng chỗ không?", "Nhẹ", 0.6, V, "", ""),
]),
("3f. Cái lệch thứ hai", "Trúng ống chân thì có phải là đá hỏng?", [
("Đây là chỗ mà hai người trong cuộc, vẫn chưa ai chịu ai.", "Nhẹ", .3, V+": cận cú chạm", "", "S3"),
("<en>Joe Hart</en>, thủ môn hôm ấy, một mực bảo: ống chân. <en>Rooney</en> đáp: ghi bàn bằng ống chân, còn khó hơn bằng bàn chân.", "Nhẹ", .5, V, "Hai ô đối đáp", "S3"),
("Vậy thì phóng to khung hình ấy lên. Và, nó mờ.", "Nhấn", .9, V+": phóng to khung 461", "", "V1"),
("Chỉ thấy được chừng này: bóng nằm đâu đó quanh cổ chân. Giày hay ống chân, hình không nói.", "Nhẹ", .5, V, "Vòng quanh cổ chân", "V1"),
("Nhưng giả sử <en>Hart</en> đúng. Trúng gần cổ chân, thì có phải là đá hỏng không?", "Nhấn", 1.0, V, "", ""),
("Hãy nghĩ tới một cánh cửa. Đẩy ở mép, cửa quay đi. Đẩy sát bản lề, nó gần như đứng im.", "Nhẹ", .4, M+": cánh cửa nhìn từ trên", "Mép, bản lề", ""),
("Bàn chân cũng là một cánh cửa, và cổ chân là bản lề. Trúng phía mũi giày, bàn chân bị bẻ đi, và cú đá hao mất một phần. Trúng gần cổ chân, gần như chẳng còn gì để bẻ.", "Nhẹ", .4, M+": bàn chân và quả bóng", "Mũi giày: gập. Cổ chân: vững", "B1 B2"),
("Người ta đã đo rồi. Có nhóm thấy, đá sát cổ chân, bóng chậm đi chừng mười lăm phần trăm. Có nhóm thấy, gần như không chậm đi chút nào.", "Nhẹ", .5, M+": hai cột tốc độ", "Hai nghiên cứu, cú đá thường", "B2 B3"),
("Vậy nên cái lệch thứ hai, nếu có, đã lệch về đúng phía khó bẻ nhất của bàn chân.", "Nhấn", 1.1, V, "", "B1"),
]),
("3g. Góc vuông", "Một cú chạm bẻ quả bóng đi được bao nhiêu?", [
("Khó bẻ, thì được gì? Được một việc rất lớn: bẻ lại đường đi của quả bóng.", "Nhấn", 0.5, V+": khung 461-463", "", ""),
("Nhìn từ trên xuống nhé. Quả bóng đang đi ngang vòng cấm. Còn khung thành, thì ở tận phía này.", "Nhẹ", 0.4, M+": bản đồ", "", "M2"),
("Đường vào, và đường ra. Giữa hai đường, gần như là một góc vuông.", "Nhấn", 0.9, M, "khoảng 90 độ", "M2"),
("Cứ nghĩ tới chiếc xe máy lúc nãy, hơn năm mươi cây số một giờ, phải rẽ vuông góc, trong một phần trăm giây. Rẽ xong, còn phải chạy nhanh hơn lúc đầu.", "Nhẹ", 0.6, M+": ngã rẽ", "0,01 s", "B4"),
("Nhanh hơn bao nhiêu? Từ chân anh tới khung thành, khoảng mười mét. Bóng đi chưa hết nửa giây. Tức là chừng tám mươi cây số một giờ.", "Nhẹ", 0.5, V+": khung 75-86", "10 m : 0,46 s", "M2"),
("Con số ấy là chúng tôi đo từ hình, có thể lệch chừng mười cây số. Nhưng đủ để tính tiếp.", "Nhẹ", 0.4, V, "lệch khoảng 10 km/h", "M2"),
("Muốn vừa chặn, vừa bẻ, vừa đẩy quả bóng đi như thế, bàn chân phải ép lên nó một lực, chừng một nghìn hai trăm <en>Newton</en>.", "Nhẹ", 0.6, M+": bàn chân và bóng", "khoảng 1 200 N", "M2 B4"),
("Tức là cỡ sức nặng, của một người một trăm hai mươi cân, đứng lên mu bàn chân. Chỉ có điều, đứng trong một phần trăm giây.", "Nhấn", 0.8, M, "120 kg", "M2"),
("Giờ thì bạn hiểu, vì sao bàn chân không được mềm. Cổ chân mà gập đi một chút, là sức ấy chạy vào khớp, chứ không chạy vào quả bóng.", "Nhẹ", 0.5, M+": hai bàn chân", "", "B1"),
("Và gã làm tất cả những việc đó, khi lưng quay về phía khung thành. Từ chỗ gã nhìn ra, nếu có nhìn, khe hở giữa hai cây cột chỉ rộng hơn ba mươi độ.", "Nhẹ", 0.5, M+": bản đồ, hình quạt", "khoảng 34 độ", "M2"),
("Kim phút đồng hồ, cứ năm phút, là quay được ba mươi độ. Cả khung thành của Gã <en>Shrek</en>, nằm gọn trong chừng ấy.", "Nhẹ", 0.6, M+": mặt đồng hồ", "5 phút = 30 độ", ""),
("Quả bóng chui vào đâu trong khe ấy? Ngay dưới xà ngang. Cách cột dọc, chừng một mét.", "Nhấn", 0.8, V+": khung 472-477", "Khoanh bóng", "V1"),
("Và đừng quên trọng lực. Trong chưa đầy nửa giây ấy, nó kéo quả bóng tụt xuống, chừng một mét.", "Nhẹ", .5, M+": cú sút nhìn ngang", "1/2 g t² = 1 m", "M2"),
("Không có nó, cú sút này đã bay vọt qua xà ngang. Vật lý, lại đứng về phe Gã <en>Shrek</en>, thêm một lần nữa.", "Nhấn", .8, M, "Đường không trọng lực", "M2"),
("Tám mươi cây số một giờ. Từ mười mét. Ai mà đỡ nổi?", "Nhấn", 0.6, V, "", ""),
]),
("3h. Nửa giây", "Sao Joe Hart đứng im?", [
("Còn một người nữa trong khung hình này. <en>Joe Hart</en>. Không bay người, không vươn tay. Gần như chỉ đứng nhìn.", "Nhẹ", .4, V+": khung 461-470", "Khung bám Hart", "V1 S2"),
("Anh ngủ quên à? Không đâu. Bạn thử trò này nhé.", "Nhấn", .4, V, "", ""),
("Nhờ ai đó cầm một tờ tiền, để hai ngón tay bạn chờ sẵn ở mép dưới. Họ thả, bạn bắt.", "Nhẹ", .35, M+": tờ tiền và hai ngón tay", "", ""),
("Rất dễ hụt. Tờ tiền rơi hết chiều dài, trong không phẩy mười tám giây. Còn từ mắt tới ngón tay, nhiều người cần khoảng không phẩy hai lăm giây.", "Nhẹ", .5, M, "0,18 s < 0,25 s", "M1 R1"),
("Giờ tới lượt <en>Hart</en>. Từ chân <en>Rooney</en> tới lưới: khoảng nửa giây.", "Dồn", .4, V+": khung 75-87", "12 khung = 0,48 giây", "V1 M1"),
("Trừ đi khoảng thời gian để mắt kịp báo cho đôi chân, anh chỉ còn chừng không phẩy hai mươi ba giây. Cho cả một cú bay người, lên tận góc cao.", "Nhấn", .9, M+": thanh thời gian", "Phản xạ 0,25, còn lại 0,23", "M1 R1"),
("Thử tính giúp anh xem. Quả bóng đi vào, cách chỗ <en>Hart</en> đứng chừng hai mét rưỡi. Anh cao gần hai mét, vươn hết tay ra, được khoảng một mét.", "Nhẹ", 0.4, M+": khung thành nhìn thẳng", "2,5 m; 1 m", "M2 H1"),
("Còn thiếu mét rưỡi. Phải bù bằng cú bay, từ tư thế đứng yên, trong không phẩy hai mươi ba giây.", "Nhẹ", 0.5, M, "1,5 m trong 0,23 s", "M2"),
("Muốn kịp, anh phải tăng tốc gấp sáu lần trọng lực. Còn tia chớp <en>Bolt</en>, lúc bật khỏi vạch xuất phát, chỉ được cỡ một lần.", "Nhẹ", 0.7, M+": hai cột", "6 g và 1 g", "M2 A2"),
("Không ai trên đời làm được. Nên đứng nhìn, không phải là <en>Hart</en> lười.", "Nhấn", 0.6, V+": khung 466", "", ""),
("Thật ra, anh đã làm đúng việc của mình. Trong lúc bóng còn lơ lửng, anh dạt theo nó, hơn hai mét. Chỉ là không ai dặn anh, rằng cú sút sẽ tới, từ một bàn chân ở trên trời.", "Nhẹ", 0.6, V+": khung 33-75", "hơn 2 m", "M2"),
("Quả bóng này đổi hướng hai lần, trong chưa đầy hai giây. Lần một, nó lừa <en>Kompany</en>. Lần hai, nó lừa anh.", "Nhấn", .7, V+": trọn đường bóng", "Hai lần đổi hướng", "V1"),
("Quả bóng tặng Gã <en>Shrek</en>, một phẩy sáu giây. Rồi Gã <en>Shrek</en> trả cho <en>Hart</en>, chỉ nửa giây.", "Nhấn", .8, M+": hai thanh thời gian", "1,6 s và 0,5 s", "M1"),
]),
("3i. Cái giá", "Còn người vừa sút thì rơi đi đâu?", [
("Khoan đã. Từ nãy tới giờ, ta bỏ quên một người. Gã <en>Shrek</en>, vẫn còn đang ở trên trời.", "Nhấn", 0.6, V+": khung 76", "", "V1"),
("Không chân nào chạm đất. Hông cách mặt cỏ chừng tám mươi xăng-ti-mét. Mà ở dưới, chẳng có tấm nệm nào cả.", "Nhẹ", 0.5, V+": khung 77", "khoảng 80 cm", "M2"),
("Rơi từ độ cao ấy, mất không phẩy bốn giây. Chạm đất, ở chừng mười lăm cây số một giờ. Như nằm ngửa trên mặt bàn, rồi có ai rút mất cái bàn.", "Nhẹ", 0.6, M+": mặt bàn", "0,4 s; 15 km/h", "M1"),
("Nhìn cánh tay anh. Bàn tay xuống trước, đón lấy mặt cỏ. Rồi tới vai. Rồi tới lưng.", "Nhẹ", 0.5, V+": khung 78-86", "", "V1"),
("Giờ đặt hai chiếc đồng hồ cạnh nhau. Quả bóng, gần nửa giây thì tới lưới. Gã <en>Shrek</en>, không phẩy bốn giây thì tới đất.", "Nhẹ", 0.5, M+": hai thanh chạy đua", "0,46 s và 0,4 s", "V1"),
("Để ý mà xem. Từ lúc bật dậy, tới lúc chạm bóng: không phẩy bốn giây. Từ lúc chạm bóng, tới lúc chạm đất: cũng không phẩy bốn giây. Cả cú xe đạp chổng ngược, chưa đầy một giây.", "Nhẹ", .6, V+": khung 65-85", "0,4 + 0,4", "V1"),
("Gần như cùng một lúc. Bóng vừa rung lưới, thì gã đã nằm dưới cỏ.", "Nhấn", 0.9, V+": khung 86", "", "V1"),
("Gã có kịp nhìn thấy bàn thắng đẹp nhất đời mình không? Hình không cho biết. Nhưng cả <en>Old Trafford</en>, thì thấy.", "Nhấn", 0.9, V+": ăn mừng", "", "V1"),
]),
("4. Kết", "Hai cái lệch, sao thành bàn thắng đẹp nhất?", [
("Vậy một quả tạt lệch, với một cú chạm có thể cũng lệch, sao cộng lại, thành bàn thắng đẹp nhất?", "Nhẹ", .9, "Tấm ảnh bằng chứng ở hook", "LỆCH + LỆCH = ?", ""),
("Vì cái lệch thứ nhất, cho anh thời gian, và một khoảng trống.", "Nhấn", .8, V, "CHO THỜI GIAN", ""),
("Thử bỏ cái lệch ấy đi mà xem. Không còn một phẩy sáu giây. Không còn khoảng trống. Không còn cú ngả người. Chỉ còn một pha đánh đầu, như trăm pha đánh đầu khác.", "Nhẹ", .7, V, "Gạch từng thứ", ""),
("Còn cái lệch thứ hai, có lẽ, chưa bao giờ là lệch.", "Nhấn", 1.4, V, "CHƯA HẲN LÀ LỆCH", ""),
("Bóng chậm lại, để anh kịp xoay. Chân đứng, hóa chân sút. Bàn chân, có lẽ gần như không gập. Còn <en>Hart</en>, thì hết giờ.", "Dồn", .4, V+": tua chậm từng bước", "Bốn điểm lần lượt", "V1 B1"),
("Nhìn lại lần nữa, thật chậm. <en>Kompany</en> chạy qua. Gã <en>Shrek</en> dạt ngang. Chân đang đứng, bỏ đất mà đi. Rồi quả bóng, rẽ một góc vuông.", "Nhẹ", .7, V+": tua chậm toàn cảnh khung 45-87", "", "V1"),
("Nói cho công bằng: thời gian, khoảng cách và tốc độ, là chúng tôi đo từ khung hình, nên chỉ gần đúng. Còn nghiên cứu về cổ chân, là đo trên những cú đá thường, không phải cú ngả người này.", "Nhẹ", .5, V, "Ghi chú nguồn và giả định", ""),
("Xem lại nhé. Lần này, đừng nhìn <en>Rooney</en> vội. Hãy nhìn quả bóng, lúc nó đi qua người áo xanh.", "Nhấn", .5, V, "Khoanh quả bóng", ""),
("...", "Lặng", 6.6, V+": trọn bàn thắng, tiếng sân", "Vệt bóng rồi biến mất", "V1"),
("Đến cả <en>Alex Ferguson</en>, ông thầy nổi tiếng với những trận máy sấy tóc, cũng phải nói: ông chưa từng thấy bàn thắng nào như thế.", "Nhẹ", .9, V+": ăn mừng", "", "S2"),
("Gã chằn tinh chơi tệ cả buổi chiều. Rồi cuối phim, gã thành người hùng.", "Nhấn", 1.0, V+": ăn mừng", "", "S2"),
]),
("5. Liên hệ", "Nguyên lý này còn ở đâu quanh ta?", [
("Bí mật ấy, những người tung hứng biết từ lâu.", "Nhẹ", .35, M+": người tung hứng", "", ""),
("Muốn giữ thêm một quả bóng trên không, việc đầu tiên không phải là nhanh tay hơn. Mà là, ném cao hơn.", "Nhẹ", .5, M, "Cao hơn = nhiều thời gian hơn", "M1"),
("Ngoài đời cũng có những đường bóng, chẳng đến như ta chờ. Lệch. Muộn. Ở tận phía sau lưng.", "Nhẹ", .6, V+": bóng rơi, Rooney ngước nhìn", "", ""),
("Nhưng đôi khi, chính vì nó đến muộn, mà ta kịp xoay người lại.", "Nhấn", 1.3, V+": cú ngả người tua chậm", "Không chú thích", ""),
("Còn bạn, bạn tin Gã <en>Shrek</en>, hay tin <en>Joe Hart</en>? Kể tôi nghe ở phần bình luận nhé.", "Nhẹ", .4, V, "", ""),
("Và nếu bạn có một bàn thắng muốn được giải mã, hãy gọi tên nó. Hẹn gặp lại.", "Nhẹ", 1.0, "Màn kết kênh", "", ""),
]),
]
RATE = 4.32  # âm tiết/giây ở tốc độ gốc, đo từ đoạn đọc thử Trúc Ly
lines, md, txt, t, n = [], [], [], 0.0, 0  # hook dùng mã HK, phần sau dùng SC: sửa hook không làm lệch các mã sau
mmss = lambda x: f"{int(x)//60}:{int(x)%60:02d}"
for part, q, rows in S:
    body, start = [], t
    for speech, beat, pause, vis, ev, src in rows:
        text = re.sub(r"</?en>", "", speech)
        hook = part.startswith("1."); n += not hook; i = f"HK{len(body)+1:02d}" if hook else f"SC{n:03d}"; silent = text == "..."
        syl = 0 if silent else len(re.findall(r"[^\W\d_]+", text))
        t += syl / (RATE * BASE * TEMPO[beat]) + pause
        lines.append(dict(id=i, part=part, narration="" if silent else text, speech="" if silent else speech, beat=beat, tempo=round(BASE*TEMPO[beat], 3), pauseAfter=pause, visual=vis, evidence=ev, source=src, syllables=syl))
        body.append(f"| {i} | {'*(không lời, tiếng sân)*' if silent else text} | {beat} | {vis} | {ev} | {src} |")
        if not silent: txt.append(speech)
    txt.append("")
    md.append(f"## {part} ({mmss(start)}-{mmss(t)})\n\n*Câu hỏi đang mở: {q}*\n\n| Mã | Lời đọc | Nhịp | Hình | Chú thích, bằng chứng | Nguồn |\n|---|---|---|---|---|---|\n" + "\n".join(body))
syl = sum(l["syllables"] for l in lines)
head = f"""# Kịch bản: Hai cái lệch

Bàn thắng của Wayne Rooney, Man United 2-1 Man City, 12/02/2011. Giọng Trúc Ly, tốc độ chung {BASE}.

- **Thời lượng ước tính:** {mmss(t)} ({syl} âm tiết, {len(lines)} dòng). Đo lại sau khi có giọng đọc.
- **Câu hỏi:** Một quả tạt lệch, một cú chạm có thể cũng lệch, sao cộng lại thành bàn thắng đẹp nhất?
- **Trả lời:** Cái lệch thứ nhất cho anh thời gian; cái lệch thứ hai có lẽ chưa bao giờ là lệch.
- **Nhịp:** Nhẹ, Dồn, Nhấn, Lặng theo `docs/dinh-huong.md`.
- **Mã nguồn:** xem `research/source-ledger.csv`. File này được sinh từ `build-script.py`, hãy sửa ở đó.
"""
(D/"lines.json").write_text(json.dumps(lines, ensure_ascii=False, indent=1)+"\n", "utf8")
(D/"voiceover.md").write_text(head+"\n"+"\n\n".join(md)+"\n", "utf8")
(D/"voiceover.txt").write_text("\n".join(txt).strip()+"\n", "utf8")
print(mmss(t), syl, "âm tiết", len(lines), "dòng", {b: sum(l["beat"]==b for l in lines) for b in TEMPO})
